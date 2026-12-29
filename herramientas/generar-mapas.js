/* Genera assets/js/mapas.js: siluetas de países para el mapa «Tu ruta».
   Datos: Natural Earth 1:10m (dominio público), carpeta geojson de
   https://github.com/nvkelso/natural-earth-vector
   Uso: node herramientas/generar-mapas.js <carpeta con c.json (admin_0_countries), l.json (lakes) y a.json (admin_1)>
   Ejecutar de nuevo solo si se agrega un programa o cambian sus ciudades. */
const fs = require("fs"), path = require("path"), dir = process.argv[2], R = path.join(__dirname, "../assets/js/");
global.window = global; require(R + "data.js");
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f))).features;
const C = read("c.json"), L = read("l.json"), A = read("a.json").filter(f => f.properties.adm0_a3 === "COL");
const SIZES = [[760, 330, 50], [360, 380, 48], [700, 285, 46]];           // mismos tamaños que plan.html y brochure.html
const polys = (g) => !g ? [] : g.type === "Polygon" ? [g.coordinates] : g.coordinates;
function clip(ring, [x0, y0, x1, y1]) {
  const E = [[p => p[0] >= x0, 0, x0], [p => p[0] <= x1, 0, x1], [p => p[1] >= y0, 1, y0], [p => p[1] <= y1, 1, y1]];
  let out = ring;
  for (const [ins, ax, v] of E) {
    const inp = out; out = [];
    inp.forEach((b, i) => { const a = inp[(i + inp.length - 1) % inp.length], ia = ins(a), ib = ins(b);
      if (ia !== ib) { const t = (v - a[ax]) / (b[ax] - a[ax]); const q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; q[ax] = v; out.push(q); }
      if (ib) out.push(b); });
    if (!out.length) return out;
  }
  return out;
}
function dp(pts, tol, k) {
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1; const st = [[0, pts.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let m = 0, mi = -1; const [ax, ay] = pts[a], dx = (pts[b][0] - ax) * k, dy = pts[b][1] - ay, len = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) { const px = (pts[i][0] - ax) * k, py = pts[i][1] - ay, t = len ? Math.max(0, Math.min(1, (px * dx + py * dy) / len)) : 0, d = Math.hypot(px - t * dx, py - t * dy); if (d > m) { m = d; mi = i; } }
    if (m > tol) { keep[mi] = 1; st.push([a, mi], [mi, b]); } }
  return pts.filter((_, i) => keep[i]);
}
const area = (r, k) => Math.abs(r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2 * k);
const inside = (p, rs) => { let c = false; for (const r of rs) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const out = {};
const jobs = MAYA.plans.filter(p => !p.nomap).flatMap(p => p.mapGroups ? p.mapGroups.map((cities, i) => ({ ...p, id: `${p.id}-${i + 1}`, cities, split: 1 })) : [p]);
for (const p of jobs) {
  const G = [...new Set(p.cities)].map(n => MAYA.geo[n]).filter(Boolean), la = G.map(g => g[0]), lo = G.map(g => g[1]);
  const k = Math.cos(la.reduce((a, b) => a + b, 0) / la.length * Math.PI / 180), n0 = Math.min(...lo), n1 = Math.max(...lo), a0 = Math.min(...la), a1 = Math.max(...la);
  let box = [1e9, 1e9, -1e9, -1e9], smax = 0;
  for (const [w, h, pad] of p.split ? [[374, 330, 50], [360, 300, 48], [344, 285, 46]] : SIZES) { const s = Math.min((w - pad * 2) / ((n1 - n0) * k), (h - pad * 2) / (a1 - a0)); smax = Math.max(smax, s);
    const cx = (n0 + n1) / 2, cy = (a0 + a1) / 2, dx = (w / 2 + 12) / s / k, dy = (h / 2 + 12) / s; box = [Math.min(box[0], cx - dx), Math.min(box[1], cy - dy), Math.max(box[2], cx + dx), Math.max(box[3], cy + dy)]; }
  const tol = .3 / smax, I = (v) => Math.round(v * 1000);
  const shape = (f) => { const rs = []; for (const poly of polys(f.geometry)) for (const r of poly) { let c = clip(r.slice(0, -1), box); if (c.length < 3) continue; c = dp([...c, c[0]], tol, k).slice(0, -1); if (c.length > 2 && area(c, k) * smax * smax > 5) rs.push(c); } return rs; };
  const d = (rs) => rs.map(r => { let x = 0, y = 0; return r.map((q, i) => { const X = I(q[0]), Y = -I(q[1]), s = `${i ? (i === 1 ? "l" : " ") : "M"}${i ? X - x : X} ${i ? Y - y : Y}`; x = X; y = Y; return s; }).join("") + "z"; }).join("");
  const dept = p.id.startsWith("medellin"), z = [];
  for (const f of dept ? A : C) {
    const rs = shape(f); if (!rs.length) continue;
    const q = f.properties, fix = { "People's Republic of China": "China", "República Popular China": "China", Bogota: "Bogotá" }, nm = (v) => fix[v] || v, es = nm(dept ? q.name : q.NAME_ES), en = nm(dept ? q.name : q.NAME_EN);
    const on = dept ? G.some(g => polys(f.geometry).some(po => inside([g[1], g[0]], po))) : p.countries.es.includes(es);
    const pts = []; const N = 64; for (let i = 1; i < N; i++) for (let j = 1; j < N; j++) { const t = [box[0] + (box[2] - box[0]) * i / N, box[1] + (box[3] - box[1]) * j / N]; if (!inside(t, rs)) continue; let m = 1e9; for (const r of rs) for (const v of r) m = Math.min(m, Math.hypot((v[0] - t[0]) * k, v[1] - t[1])); pts.push([...t, m]); }
    pts.sort((a, b) => b[2] - a[2]); const pick = [], gap = 20 / smax; for (const t of pts) if (t[2] * smax > 7 && pick.every(u => Math.hypot((u[0] - t[0]) * k, u[1] - t[1]) > gap)) { pick.push(t); if (pick.length > 39) break; }
    z.push({ es, en, ...(on ? { on: 1 } : {}), d: d(rs), p: pick.map(t => { let r = 0; const st = 2 / smax / k; while (r < 60 && [-1, 1].every(e => inside([t[0] + e * (r + st), t[1]], rs))) r += st; return [+t[0].toFixed(2), +t[1].toFixed(2), +r.toFixed(2)]; }) });
  }
  const lakes = L.flatMap(shape);
  out[p.id] = { z, ...(lakes.length ? { l: d(lakes) } : {}) };
  console.log(p.id, z.filter(x => x.on).map(x => x.es).join(","), "|", z.length, Math.round(JSON.stringify(out[p.id]).length / 1024) + " KB");
}
fs.writeFileSync(R + "mapas.js", "/* Siluetas de países para «Tu ruta». Archivo generado por herramientas/generar-mapas.js con datos de Natural Earth (dominio público). */\nwindow.MAYA_MAPAS = " + JSON.stringify(out) + ";\n");
