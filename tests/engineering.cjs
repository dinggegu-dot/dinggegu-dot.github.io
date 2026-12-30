// 使用本机 Chrome 和临时服务器。传入站点 URL 时只访问已发布页面。
const { chromium } = require('playwright');
const { once } = require('node:events');
const { spawn } = require('node:child_process');
const assert = require('node:assert/strict');
const { join } = require('node:path');

async function main() {
  let base = process.argv[2], chrome, server;
  try {
    if (!base) {
      server = spawn('python3', ['-u', '-m', 'http.server', '0', '--bind', '127.0.0.1'],
        { cwd: join(__dirname, '..'), stdio: ['ignore', 'pipe', 'ignore'] });
      const [line] = await once(server.stdout, 'data');
      base = 'http://127.0.0.1:' + /port (\d+)/.exec(line.toString())[1];
      console.log('server', server.pid, base);
    }
    chrome = await chromium.launch({channel:'chrome'});
    for (const width of [1280, 390, 768, 320]) {
      const page = await chrome.newPage({viewport:{width,height:850}, reducedMotion:width < 400 ? 'reduce' : 'no-preference'});
      page.setDefaultTimeout(9000);
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
      // 不写系统剪贴板。两档宽度使用替身，另两档验证无权限时的手动复制。
      const canCopy = width === 768 || width === 320;
      await page.addInitScript(allowed => Object.defineProperty(navigator, 'clipboard', {
        value: allowed ? {writeText: async value => { window.copied = value; }} : undefined
      }), canCopy);
      await page.goto(base + '/', {waitUntil:'domcontentloaded'});
      await page.waitForSelector('#list .item');
      for (let n=0; n<2; n++) {
        assert(await page.evaluate(() => {
          const nav = document.querySelector('.desktop-nav');
          const mark = document.querySelector('.wordmark');
          return !nav.offsetWidth || (nav.getBoundingClientRect().right <= innerWidth &&
            nav.getBoundingClientRect().left >= mark.getBoundingClientRect().right);
        }), 'header overflow at '+width+' language '+n);
        await page.locator('#lang-toggle:visible,#mobile-lang-toggle:visible').click();
      }
      if (await page.locator('#menu-toggle').isVisible()) await page.click('#menu-toggle');
      await page.locator('a[href="engineering/"]:visible').first().click();
      await page.waitForURL('**/engineering/');
      await page.waitForSelector('.results img[src]');
      if (process.env.SHOTS) await page.screenshot({path:join(process.env.SHOTS, width + '.png'),fullPage:false});
      const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
        document.querySelector('header').scrollWidth <= document.querySelector('header').clientWidth + 1);
      assert(await fits(), 'Chinese layout '+width);
      const pick = page.locator('#thinking button[aria-pressed]');
      const save = page.locator('#quality button[aria-pressed]');
      const covers = () => page.locator('.results img').evaluateAll(nodes => nodes.map(n => n.alt));
      await page.locator('.contents a').first().click();
      await page.waitForURL('**/#thinking');
      await pick.last().press('Space');
      assert.match(await page.locator('#thinking .answer').innerText(), /并排小样/);
      if (process.env.SHOTS && width === 1280) {
        await page.locator('#thinking .lab').screenshot({path:join(process.env.SHOTS,'thinking.png')});
      }
      await page.locator('nav a').last().click();
      await page.waitForURL('**/#quality');
      assert.deepEqual(await covers(),['雪山','雪山']);
      await save.last().press('Enter');
      assert.deepEqual(await covers(),['河谷','雪山']);
      await save.first().click();
      await save.last().click();
      assert.deepEqual(await covers(),['河谷','雪山']);
      if (process.env.SHOTS && width === 390) {
        await page.locator('#quality .lab').screenshot({path:join(process.env.SHOTS,'quality.png')});
      }
      await page.click('#language');
      assert.deepEqual(await covers(),['River','Mountain']);
      assert.match(await page.locator('#thinking .answer').innerText(),/contact sheet/);
      for (const lang of ['en','zh']) {
        for (const name of ['AGENTS.md','SKILL.md']) {
          const kit = page.locator('[data-file="'+name+'"]');
          const expected = await kit.locator('pre[lang="'+lang+'"]').textContent();
          if (name === 'SKILL.md') assert.match(expected,/^---\nname: code-quality/);
          const [download] = await Promise.all([page.waitForEvent('download'),kit.locator('a').click()]);
          assert.equal(download.suggestedFilename(),name);
          assert.equal(require('node:fs').readFileSync(await download.path(),'utf8'),expected+'\n');
          await kit.locator('button').click();
          if (canCopy) {
            assert.equal(await page.evaluate(() => window.copied),expected);
            await kit.locator('summary').click();
          } else {
            assert.equal(await page.evaluate(() => getSelection().toString()),expected);
          }
          assert(await fits(),lang+' layout '+width);
          await kit.locator('summary').click();
        }
        if (lang === 'en') await page.click('#language');
      }
      await save.first().click();
      assert.deepEqual(await covers(),['雪山','雪山']);
      await page.locator('footer a').first().click();
      await page.waitForURL(base + '/');
      assert.deepEqual(errors, []);
      console.log('Field notes OK',width);
      await page.close();
    }
  } finally {
    await chrome?.close();
    server?.kill();
  }
}
main().catch(e => {console.error(e);process.exitCode=1});
