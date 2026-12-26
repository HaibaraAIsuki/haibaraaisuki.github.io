// Figure 7 models continuous field copper only. Use tenths of a nanometer
// for the edge to avoid rounding artifacts after subtracting 3.6 nm/s.
const lab = document.querySelector('#cmp-time');
const time = lab.querySelector('input');
const presets = lab.querySelectorAll('[data-t]');

function thickness(seconds) {
  return [Math.max(0, 240 - 4 * seconds), Math.max(0, 2520 - 36 * seconds) / 10];
}

function explain(t) {
  if (t === 0) return '还没下压，外圈的铜就比中心厚 12\u00a0nm。';
  if (t < 60) return '两处都有连续的场区铜膜。再磨 ' + (60 - t) + '\u00a0秒，中心会先露出阻挡层。';
  if (t === 60) return '中心场区刚好清铜，外圈还剩 36\u00a0nm。两根线都已经分开了吗？再看一眼图 1 的中图。';
  if (t < 70) return '中心场区已清铜 ' + (t - 60) + '\u00a0秒。外圈还需要 ' + (70 - t) + '\u00a0秒，中心槽里的铜损失了多少，现有数据算不出来。';
  return '两个测点的场区铜都清完了。还要查别处有没有残铜，再检查导电阻挡层是否去净。';
}

function update() {
  const t = time.valueAsNumber;
  const [center, edge] = thickness(t);
  lab.querySelector('#stamp').value = t + '\u00a0秒';
  time.setAttribute('aria-valuetext', t + ' 秒');
  lab.querySelector('#center').value = center + '\u00a0nm';
  lab.querySelector('#edge').value = edge + '\u00a0nm';
  lab.querySelector('#barC').style.width = (100 * center / 252) + '%';
  lab.querySelector('#barE').style.width = (100 * edge / 252) + '%';
  lab.querySelector('#hint').textContent = explain(t);
  presets.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.t === time.value)));
}

time.addEventListener('input', update);
presets.forEach(button => button.addEventListener('click', () => {
  time.value = button.dataset.t;
  update();
}));
update();
lab.hidden = false;

// Leave the original figure links usable without scripting or on modified clicks.
const viewer = document.createElement('dialog');
viewer.id = 'cmp-viewer';
viewer.setAttribute('aria-label', '放大插图');
viewer.setAttribute('aria-describedby', 'cmp-caption');
viewer.innerHTML = `
  <div class="cmp-controls">
    <button type="button" data-out aria-label="缩小">−</button>
    <button type="button" data-fit>适应窗口</button>
    <button type="button" data-in aria-label="放大">＋</button>
    <button type="button" data-close autofocus>关闭</button>
  </div>
  <div class="cmp-stage" tabindex="0" aria-label="插图，可横向滚动"><img alt=""></div>
  <div id="cmp-caption"></div>`;
const stage = viewer.querySelector('.cmp-stage');
const large = stage.querySelector('img');
let scale = 1;
let aspect = 1;
let limit = Infinity;

function zoom(value) {
  scale = Math.max(1, Math.min(5, value));
  const fit = Math.min(stage.clientWidth, innerHeight * .65 * aspect, limit);
  large.style.width = Math.round(scale * fit) + 'px';
  viewer.querySelector('[data-out]').disabled = scale === 1;
  viewer.querySelector('[data-in]').disabled = scale === 5;
}

function reset() {
  zoom(1);
  stage.scrollTo(0, 0);
}

if (typeof viewer.showModal === 'function') {
  document.body.append(viewer);
  document.querySelectorAll('.manuscript figure > a').forEach(link => {
    const img = link.querySelector('img');
    if (!img) return;
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.button || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      large.src = img.src;
      large.alt = img.alt;
      const caption = link.closest('figure').querySelector('figcaption').cloneNode(true);
      caption.querySelector('.source-credit')?.remove();
      viewer.querySelector('#cmp-caption').textContent = caption.textContent.split('　文中图片')[0];
      const width = Number(img.getAttribute('width'));
      aspect = width / Number(img.getAttribute('height'));
      limit = img.src.endsWith('.svg') ? Infinity : 1.55 * width;
      viewer.showModal();
      reset();
      if (innerWidth < 700) zoom(Math.min(3, Math.min(760, limit) / stage.clientWidth));
    });
  });
  viewer.querySelector('[data-out]').onclick = () => zoom(scale - .5);
  viewer.querySelector('[data-in]').onclick = () => zoom(scale + .5);
  viewer.querySelector('[data-fit]').onclick = reset;
  viewer.querySelector('[data-close]').onclick = () => viewer.close();
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
  window.addEventListener('resize', () => { if (viewer.open) zoom(scale); });
}
