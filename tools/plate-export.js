/* 在手册浏览时共享同站 JPEG。仅在导出或查看完整页面时内联需要的原图。 */
const plateLoads = new Map();
function loadPlate(i) {
  if (plateLoads.has(i)) return plateLoads.get(i);
  const task = (async () => {
    const response = await fetch(asset.photos[i], {mode:'same-origin',cache:'force-cache'});
    if (!response.ok) throw Error('plate');
    const blob = await response.blob();
    const magic = new Uint8Array(await blob.slice(0,3).arrayBuffer());
    if (magic[0] !== 255 || magic[1] !== 216 || magic[2] !== 255) throw Error('image');
    return new Promise((resolve,reject) => {
      const file = new FileReader();
      file.onload = () => resolve(file.result);
      file.onerror = reject;
      file.readAsDataURL(blob.slice(0,blob.size,'image/jpeg'));
    });
  })();
  plateLoads.set(i, task);
  task.catch(() => plateLoads.delete(i));
  return task;
}

function embedPlates(wanted = [0,1,2,3]) {
  const missing = wanted.filter(i => !asset.photos[i].startsWith('data:image/jpeg;base64,'));
  if (!missing.length) return null;
  return Promise.all(missing.map(loadPlate)).then(data => {
    missing.forEach((i,n) => { asset.photos[i] = data[n]; });
    // 整站离线副本复用原来的序列化路径，脚本内的文本须保持转义。
    document.getElementById('resources').textContent = JSON.stringify(asset).replaceAll('<','\\u003c');
  });
}

async function preparePlates(button, write, wanted) {
  if (button.getAttribute('aria-busy') === 'true') return;
  const pending = embedPlates(wanted);
  if (!pending) return write();
  const at = location.href;
  const popup = button.closest('dialog');
  const current = () => button.isConnected && (!popup || popup.open) && location.href === at;
  const notify = text => {
    if (!current()) return;
    if (!popup) return message(text);
    let label = popup.querySelector('[data-plate-status]');
    if (!label) {
      label = document.createElement('p');
      label.className = 'hint';
      label.dataset.plateStatus = '';
      label.setAttribute('role','status');
      const end = button.closest('.modalEnd');
      if (end) end.before(label);
      else button.after(label);
    }
    label.textContent = text;
  };
  button.setAttribute('aria-busy','true');
  const notice = setTimeout(() => notify('正在准备离线图版…'), 450);
  try {
    await pending;
  } catch {
    notify('图版未能加载，请联网后重试。');
    return;
  } finally {
    clearTimeout(notice);
    button.removeAttribute('aria-busy');
  }
  if (!current()) return;
  popup?.querySelector('[data-plate-status]')?.remove();
  write();
}

// 每次切换代码类型都生成新标记，迟到的图版不能覆盖新标签或新弹窗。
const sourceRequests = new WeakMap();
async function fillSource(pre, buttons, generate, wanted) {
  const token = {};
  sourceRequests.set(pre, token);
  const pending = embedPlates(wanted);
  const active = () => sourceRequests.get(pre) === token && pre.isConnected && pre.closest('dialog')?.open;
  for (const b of buttons) b.disabled = !!pending;
  pre.removeAttribute('aria-busy');
  if (pending) {
    pre.setAttribute('aria-busy','true');
    pre.textContent = '正在将图版装入 HTML…';
    try {
      await pending;
    } catch {
      if (!active()) return;
      pre.removeAttribute('aria-busy');
      pre.textContent = '图版加载失败。\n';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = '重新加载图版';
      retry.style.cssText = 'color:inherit;text-decoration:underline;padding:12px 0';
      retry.onclick = () => fillSource(pre, buttons, generate, wanted);
      pre.append(retry);
      return;
    }
    if (!active()) return;
    pre.removeAttribute('aria-busy');
    for (const b of buttons) b.disabled = false;
  }
  pre.textContent = generate();
}
