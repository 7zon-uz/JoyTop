/* OpenStreetMap uchun yengil xarita (kutubxonasiz) */
class JTMap {
  constructor(el, { lat = 40.1, lng = 65.37, z = 12, onPick } = {}) {
    Object.assign(this, { el, lat, lng, z, onPick, marks: [], me: null }); el.classList.add('map');
    el.innerHTML = '<div class="lay tl"></div><div class="lay pl"></div><div class="mz"><button type="button" aria-label="+">+</button><button type="button" aria-label="−">−</button></div><div class="osm">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></div>';
    [this.tl, this.pl] = el.querySelectorAll('.lay'); const [a, b] = el.querySelectorAll('.mz button');
    a.onclick = e => { e.stopPropagation(); this.zoom(1); }; b.onclick = e => { e.stopPropagation(); this.zoom(-1); };
    let d = null;
    el.addEventListener('pointerdown', e => { if (e.target.closest('button,a')) return; d = { x: e.clientX, y: e.clientY, c: this.px(this.lat, this.lng), m: 0 }; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; d.m = Math.max(d.m, Math.hypot(dx, dy)); [this.lat, this.lng] = this.ll(d.c[0] - dx, d.c[1] - dy); this.draw(); });
    el.addEventListener('pointerup', e => { if (d && d.m < 5 && this.onPick) { const r = el.getBoundingClientRect(), c = this.px(this.lat, this.lng); this.onPick(...this.ll(c[0] + e.clientX - r.left - r.width / 2, c[1] + e.clientY - r.top - r.height / 2)); } d = null; });
    el.addEventListener('pointercancel', () => d = null);
    let w = 0; el.addEventListener('wheel', e => { e.preventDefault(); const n = Date.now(); if (n - w < 160) return; w = n; this.zoom(e.deltaY < 0 ? 1 : -1); }, { passive: false });
    new ResizeObserver(() => this.draw()).observe(el);
  }
  px(lat, lng) { const s = 256 * 2 ** this.z, r = lat * Math.PI / 180; return [(lng + 180) / 360 * s, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * s]; }
  ll(x, y) { const s = 256 * 2 ** this.z; return [Math.atan(Math.sinh(Math.PI * (1 - 2 * y / s))) * 180 / Math.PI, x / s * 360 - 180]; }
  zoom(d) { this.z = Math.max(6, Math.min(18, this.z + d)); this.draw(); }
  go(lat, lng, z = this.z) { Object.assign(this, { lat, lng, z }); this.draw(); }
  set(marks) { this.marks = marks; this.draw(); }
  fit(pts) { if (!pts.length) return; const la = pts.map(p => p.lat), ln = pts.map(p => p.lng); this.lat = (Math.min(...la) + Math.max(...la)) / 2; this.lng = (Math.min(...ln) + Math.max(...ln)) / 2; const W = this.el.clientWidth - 90, H = this.el.clientHeight - 110; for (this.z = 15; this.z > 6; this.z--) { const a = this.px(Math.max(...la), Math.min(...ln)), b = this.px(Math.min(...la), Math.max(...ln)); if (b[0] - a[0] < W && b[1] - a[1] < H) break; } this.draw(); }
  draw() {
    const W = this.el.clientWidth, H = this.el.clientHeight; if (!W) return; const [cx, cy] = this.px(this.lat, this.lng), x0 = cx - W / 2, y0 = cy - H / 2, want = new Set();
    this.T ||= new Map();
    for (let x = Math.floor(x0 / 256); x * 256 < x0 + W; x++) for (let y = Math.floor(y0 / 256); y * 256 < y0 + H; y++) {
      if (y < 0 || y >= 2 ** this.z) continue; const k = `${this.z}/${x}/${y}`; want.add(k);
      let i = this.T.get(k); if (!i) { i = new Image(); i.draggable = false; i.alt = ''; i.src = `https://tile.openstreetmap.org/${k}.png`; this.tl.append(i); this.T.set(k, i); }
      i.style.transform = `translate(${Math.round(x * 256 - x0)}px,${Math.round(y * 256 - y0)}px)`;
    }
    for (const [k, i] of this.T) if (!want.has(k)) { i.remove(); this.T.delete(k); }
    this.pl.replaceChildren(...this.marks.map(m => { const b = document.createElement('a'), [x, y] = this.px(m.lat, m.lng); b.className = 'pin' + (m.cls ? ' ' + m.cls : ''); b.textContent = m.text; if (m.href) b.href = m.href; b.style.left = x - x0 + 'px'; b.style.top = y - y0 + 'px'; b.style.textDecoration = 'none'; return b; }));
    if (this.me && this.acc) { const c = document.createElement('div'), [x, y] = this.px(...this.me), r = Math.min(4000, this.acc / (156543 * Math.cos(this.me[0] * Math.PI / 180) / 2 ** this.z)); c.className = 'acc'; c.style.cssText = `left:${x - x0 - r}px;top:${y - y0 - r}px;width:${r * 2}px;height:${r * 2}px`; this.pl.append(c); }
    if (this.me) { const d = document.createElement('div'), [x, y] = this.px(...this.me); d.className = 'me'; d.style.left = x - x0 + 'px'; d.style.top = y - y0 + 'px'; this.pl.append(d); }
  }
}
window.JTMap = JTMap;
window.kmBetween = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
