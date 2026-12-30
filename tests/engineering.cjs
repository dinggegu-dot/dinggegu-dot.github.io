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
      await page.waitForSelector('#stack .hit');
      assert.equal(await page.locator('#stack .hit').count(), 6);
      const shelfFits = () => page.evaluate(() =>
        document.body.scrollWidth <= innerWidth && document.querySelector('header').scrollWidth <= document.querySelector('header').clientWidth + 1);
      assert(await shelfFits(), 'shelf overflow ' + width);
      await page.click('#language');
      assert.equal(await page.locator('html').getAttribute('lang'), 'en');
      assert(await shelfFits(), 'English shelf overflow ' + width);
      await page.click('#language');
      await page.click('nav [data-go="0:2"]');
      const idle = () => page.waitForFunction(() =>
        !document.querySelector('#transit').childElementCount && !document.querySelector('#leaf').childElementCount);
      await idle();
      const first = page.locator('#leaves .principle').first();
      await first.press('Enter');
      await idle();
      assert.match(await page.innerText('#label'), /project-goals/);
      await page.click('#leaves [data-quote]');
      const quote = await page.locator('#plain').evaluate(e=>e.value.slice(e.selectionStart,e.selectionEnd));
      assert.match(quote, /project-goals/);
      await page.keyboard.press('Escape');
      await page.click('#trail');
      await idle();
      assert(await first.evaluate(e=>e===document.activeElement), 'lost cross-book focus');
      await page.click('#close');
      await idle();
      await page.click('#study [data-compare]');
      assert.match(await page.locator('#answers p').last().innerText(), /恢复位置和焦点/);
      await page.locator('#round button').last().click();
      assert.match(await page.locator('#answers p').last().innerText(), /恢复位置和焦点/);
      await page.click('#exitView');
      if (!canCopy) await page.evaluate(() => { document.execCommand = () => false; });
      await page.click('#source');
      for (const tab of await page.locator('#libnav button').all()) {
        await tab.click();
        const source = await page.locator('#plain').inputValue();
        await page.click('#one');
        if (canCopy) assert.equal(await page.evaluate(()=>window.copied),source);
        else assert.equal(await page.locator('#plain').evaluate(e => e.selectionEnd-e.selectionStart),source.length);
      }
      const [zip] = await Promise.all([page.waitForEvent('download'), page.click('#download')]);
      const fs = require('node:fs');
      assert.deepEqual(fs.readFileSync(await zip.path()),fs.readFileSync(join(__dirname,'../engineering/field-notes-v5.zip')));
      await page.click('#exitLib');
      await page.click('#essays a[href$="#thinking"]');
      await page.waitForURL('**/album.html#thinking');
      await page.waitForSelector('.results img[src]');
      await page.click('.back-shelf');
      await page.waitForURL('**/engineering/');
      for (const id of ['quality','thinking']) {
        await page.goto(base + '/engineering/#' + id, {waitUntil:'commit'});
        await page.waitForURL('**/album.html#' + id);
        assert(await page.locator('#'+id).isVisible());
      }
      await page.goto(base + '/engineering/album.html');
      await page.waitForSelector('.results img[src]');
      if (process.env.SHOTS) await page.screenshot({path:join(process.env.SHOTS, width + '.png'),fullPage:false});
      const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
        document.querySelector('header').scrollWidth <= document.querySelector('header').clientWidth + 1);
      assert(await fits(), 'Chinese layout '+width);
      const pick = page.locator('#thinking button[aria-pressed]');
      const save = page.locator('#quality button[aria-pressed]');
      const covers = () => page.locator('.results img').evaluateAll(nodes => nodes.map(n => n.alt));
      await page.locator('.contents a').first().click();
      await page.waitForURL('**/album.html#thinking');
      await pick.last().press('Space');
      assert.match(await page.locator('#thinking .answer').innerText(), /并排小样/);
      if (process.env.SHOTS && width === 1280) {
        await page.locator('#thinking .lab').screenshot({path:join(process.env.SHOTS,'thinking.png')});
      }
      await page.locator('nav a').last().click();
      await page.waitForURL('**/album.html#quality');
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
