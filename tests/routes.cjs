// NODE_PATH 指向已安装 playwright 的 node_modules。只启动本机临时服务器和 Chrome 测试配置。
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const { join } = require('node:path');

async function main() {
  const server = spawn('python3', ['-u', '-m', 'http.server', '0', '--bind', '127.0.0.1'],
    { cwd: join(__dirname, '..'), stdio: ['ignore', 'pipe', 'ignore'] });
  let chrome;
  try {
    const [line] = await once(server.stdout, 'data');
    const port = /port (\d+)/.exec(line.toString())[1];
    const origin = 'http://127.0.0.1:' + port;
    chrome = await chromium.launch({ channel: 'chrome' });
    for (const width of [1280, 390]) {
      const page = await chrome.newPage({ viewport: { width, height: 820 }, reducedMotion: 'reduce' });
      page.setDefaultTimeout(7000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', res => { if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`); });
      await page.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
      await page.addInitScript(block => {
        Object.defineProperty(navigator, 'clipboard', { value: undefined });
        if (block) Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('disabled', 'SecurityError'); } });
      }, width === 390);

      // 1. 首屏检查：默认展示《雪脊最后一束光》，且惰性加载不会拉取 env/ 或多张无关封面
      const coldAssets = [];
      const onReq = req => coldAssets.push(req.url());
      page.on('request', onReq);
      await page.goto(origin + '/', { waitUntil: 'networkidle' });
      page.off('request', onReq);
      assert.equal(coldAssets.some(u => u.includes('/env/')), false, 'must not fetch deleted env/ images');
      assert.equal(coldAssets.some(u => u.includes('DSCF3192.JPG')), true, 'load the Snowmelt photograph');
      assert.ok(!coldAssets.some(u => u.includes('-plate') || u.endsWith('.mp4')), 'defer product previews');
      const activeIdx = await page.locator('#list .item[aria-current="true"]').getAttribute('data-id');
      assert.equal(activeIdx, '4', 'home should open on Snowmelt');

      const captions = page.locator('#list .item-sub:visible');
      assert.equal(await captions.count(), 4);
      assert.deepEqual(await captions.allTextContents(), await page.evaluate(() =>
        window.YUGUANG_DATA.works.filter(w => w.kind === 'product').map(w => w.homeTag)));
      assert.ok(await captions.evaluateAll(list => list.every(e =>
        e.scrollWidth <= e.clientWidth + 1 && e.getBoundingClientRect().bottom <= innerHeight)));

      // 2. 全量路由与旧链接兼容回归
      for (const hash of ['#work-autoloop', '#work/autoloop', '#work-trading', '#work/trading', '#work/chainpulse', '#outlook', '#outlook/embodied', '#photo/last-light/1', '#about', '#craft', '#works/list']) {
        await page.goto(origin + '/' + hash, { waitUntil: 'domcontentloaded' });
        await page.locator('#detail[open]').waitFor();
        const canonical = new URL(page.url()).hash;
        if (hash.includes('autoloop')) assert.equal(canonical, '#work/threadline');
        if (hash.includes('trading')) assert.equal(canonical, '#work/chainpulse');
        if (hash.includes('last-light')) assert.match(canonical, /^#photo\/(?!last-light)/);
        await page.reload({ waitUntil: 'domcontentloaded' });
        await page.locator('#detail[open]').waitFor();
        assert.equal(new URL(page.url()).hash, canonical);

        if (hash.includes('autoloop')) {
          await page.locator('#copy-project-link').click();
          assert.match(await page.locator('#toast').textContent(), /#work\/threadline/);
        }
        if (hash === '#work/chainpulse') {
          await page.locator('#sandbox-mount .sandbox-wrap').waitFor();
          assert.equal(await page.locator('.cp-tree-node').count(), 11, 'embodied chain must show all 11 upstream nodes');
          await page.locator('#sb-cp-noise-btn').click();
          assert.match(await page.locator('#sb-cp-noise').textContent(), /N 级/);
          await page.locator('#sb-cp-feed').click();
          assert.match(await page.locator('#sb-cp-history').textContent(), /条件修正/);
          await page.locator('#sb-cp-anomaly').click();
          assert.match(await page.locator('#sb-cp-radar').textContent(), /氟酮/);
          await page.locator('[data-cp-chain="compute"]').click();
          assert.equal(await page.locator('.cp-tree-node').count(), 7, 'compute chain must show all 7 nodes');
          await page.locator('[data-cp-chain="power"]').click();
          assert.equal(await page.locator('.cp-tree-node').count(), 7, 'power chain must show all 7 nodes');
        }
        if (hash === '#outlook') {
          assert.equal(canonical, '#outlook');
          assert.equal(await page.locator('#outlook-tab-ai').getAttribute('aria-selected'), 'true');
        }
        if (hash === '#outlook/embodied') {
          assert.equal(canonical, '#outlook/embodied');
          assert.equal(await page.locator('#outlook-tab-embodied').getAttribute('aria-selected'), 'true');
          await page.locator('#outlook-ref-0').click();
          await page.waitForURL(/#work\/afr$/);
          await page.keyboard.press('Escape');
          await page.waitForURL(/#outlook\/embodied$/);
          assert.equal(await page.locator('#outlook-tab-embodied').getAttribute('aria-selected'), 'true');
        }
        if (hash === '#about') {
          const aboutText = await page.locator('#content').textContent();
          assert.equal(/(?:^|\D)1[3-9]\d{9}(?!\d)/.test(aboutText), false, 'phone number must not appear in public DOM');
        }
        if (hash.includes('last-light')) {
          await page.locator('#film-room.visible').waitFor();
        }
        if (hash.includes('autoloop') || hash.includes('trading') || hash === '#work/chainpulse' || hash.includes('last-light')) {
          await page.keyboard.press('Escape');
          await page.waitForURL(hash.includes('last-light') ? /#photos$/ : /#works$/);
        }
        await page.keyboard.press('Escape');
        await page.locator('#detail[open]').waitFor({ state: 'detached' });
      }

      // 3. 中英双语切换验证（含弹窗内切语言保持 #craft 分栏与 #works/list 视图模式）
      const langBtn = width >= 761 ? page.locator('#lang-toggle') : page.locator('#mobile-lang-toggle');
      await langBtn.click();
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'en');
      await page.goto(origin + '/#works/list', { waitUntil: 'domcontentloaded' });
      await page.locator('#detail[open]').waitFor();
      await page.locator('#detail-lang-toggle').click();
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'zh-CN');
      assert.equal(await page.locator('.hideaki-list').count(), 1, 'list mode must survive language toggle');
      await page.goto(origin + '/#craft-drag', { waitUntil: 'domcontentloaded' });
      await page.locator('#detail[open]').waitFor();
      await page.locator('#detail-lang-toggle').click();
      assert.equal(await page.locator('[data-demo="1"]').getAttribute('aria-selected'), 'true', 'craft active tab must survive language toggle');
      await page.goto(origin + '/#outlook/embodied', { waitUntil: 'domcontentloaded' });
      await page.locator('#detail[open]').waitFor();
      assert.equal(await page.locator('#outlook-tab-embodied').getAttribute('aria-selected'), 'true');
      await page.locator('#detail-lang-toggle').click();
      assert.equal(await page.locator('#outlook-tab-embodied').getAttribute('aria-selected'), 'true', 'outlook active tab must survive language toggle');
      assert.equal(await page.evaluate(() => document.documentElement.lang), 'zh-CN');

      assert.deepEqual(errors, []);
      await page.close();
      console.log('Chrome OK', width);
    }
  } finally {
    await chrome?.close();
    server.kill();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
