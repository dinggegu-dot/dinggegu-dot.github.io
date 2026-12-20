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
      page.on('response', res => { if (res.status() >= 400) errors.push(res.url()); });
      await page.route('**/*', route => route.request().url().startsWith(origin + '/') ? route.continue() : route.abort());
      await page.addInitScript(block => {
        Object.defineProperty(navigator, 'clipboard', { value: undefined });
        if (block) Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('disabled', 'SecurityError'); } });
      }, width === 390);
      for (const hash of ['#work-autoloop', '#work/autoloop', '#photo/last-light/1', '#about', '#craft', '#works/list']) {
        await page.goto(origin + '/' + hash, {waitUntil:'domcontentloaded'});
        await page.locator('#detail[open]').waitFor();
        const canonical = new URL(page.url()).hash;
        if (hash.includes('autoloop')) assert.equal(canonical, '#work/threadline');
        if (hash.includes('last-light')) assert.match(canonical, /^#photo\/(?!last-light)/);
        await page.reload({waitUntil:'domcontentloaded'});
        await page.locator('#detail[open]').waitFor();
        assert.equal(new URL(page.url()).hash, canonical);
        if (hash.includes('autoloop')) {
          await page.locator('#copy-project-link').click();
          assert.match(await page.locator('#toast').textContent(), /#work\/threadline/);
        }
        if (hash.includes('autoloop') || hash.includes('last-light')) {
          await page.keyboard.press('Escape');
          await page.waitForURL(hash.includes('autoloop') ? /#works$/ : /#photos$/);
        }
        await page.keyboard.press('Escape');
        await page.locator('#detail[open]').waitFor({state:'detached'});
      }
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
