/* =========================================================
   Viajes Maya — mapa de ruta ilustrado (SVG, sin dependencias)
   Proyecta las ciudades con sus coordenadas reales y las une con
   la línea verde de la marca. Lo usan la ficha del plan y el PDF.
   mode "route": une las ciudades en orden.
   mode "hub":   une cada destino con una ciudad base (Bogotá).
   ========================================================= */
window.routeMap = function ({ names, geo, mode = "route", hub, width = 640, height = 380, pad = 46, label = (n) => n, font = "Manrope, sans-serif" }) {
  const pts = [...new Set(names)].filter(n => geo[n]).map(n => ({ n, t: label(n), lat: geo[n][0], lon: geo[n][1] }));
  if (pts.length < 2) return "";
  const k = Math.cos((pts.reduce((a, p) => a + p.lat, 0) / pts.length) * Math.PI / 180);
  const raw = pts.map(p => ({ ...p, x: p.lon * k, y: -p.lat }));
  const minX = Math.min(...raw.map(p => p.x)), maxX = Math.max(...raw.map(p => p.x));
  const minY = Math.min(...raw.map(p => p.y)), maxY = Math.max(...raw.map(p => p.y));
  const s = Math.min((width - pad * 2) / Math.max(maxX - minX, 1e-6), (height - pad * 2) / Math.max(maxY - minY, 1e-6));
  const ox = (width - (maxX - minX) * s) / 2, oy = (height - (maxY - minY) * s) / 2;
  const P = raw.map(p => ({ ...p, x: ox + (p.x - minX) * s, y: oy + (p.y - minY) * s }));
  const f = (v) => v.toFixed(1);

  // line(s)
  let lines = "";
  if (mode === "hub") {
    const H = P.find(p => p.n === hub) || P[0];
    P.filter(p => p !== H).forEach(p => {
      const mx = (H.x + p.x) / 2, my = (H.y + p.y) / 2, dx = p.x - H.x, dy = p.y - H.y;
      const cx = mx - dy * .18, cy = my + dx * .18;
      lines += `<path d="M${f(H.x)} ${f(H.y)} Q${f(cx)} ${f(cy)} ${f(p.x)} ${f(p.y)}" class="rm-line"/>`;
    });
  } else {
    let d = `M${f(P[0].x)} ${f(P[0].y)}`;
    for (let i = 0; i < P.length - 1; i++) {           // Catmull-Rom → Bézier
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      d += ` C${f(p1.x + (p2.x - p0.x) / 6)} ${f(p1.y + (p2.y - p0.y) / 6)} ${f(p2.x - (p3.x - p1.x) / 6)} ${f(p2.y - (p3.y - p1.y) / 6)} ${f(p2.x)} ${f(p2.y)}`;
    }
    lines = `<path d="${d}" class="rm-line"/>`;
  }

  // labels with simple collision avoidance
  const boxes = P.map(p => ({ x: p.x - 7, y: p.y - 7, w: 14, h: 14 }));
  const hit = (b) => b.x < 4 || b.y < 4 || b.x + b.w > width - 4 || b.y + b.h > height - 4 || boxes.some(o => b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y);
  const labels = P.map((p, i) => {
    const w = p.t.length * 6.6 + 6, h = 15;
    const tries = [[10, -h / 2, "start"], [-10 - w, -h / 2, "end"], [-w / 2, -24, "middle"], [-w / 2, 9, "middle"], [10, -20, "start"], [-10 - w, -20, "end"], [10, 6, "start"], [-10 - w, 6, "end"]];
    let pick = tries[0];
    for (const t of tries) { const b = { x: p.x + t[0], y: p.y + t[1], w, h }; if (!hit(b)) { pick = t; break; } }
    const b = { x: p.x + pick[0], y: p.y + pick[1], w, h }; boxes.push(b);
    const tx = pick[2] === "start" ? b.x + 3 : pick[2] === "end" ? b.x + w - 3 : b.x + w / 2;
    const strong = mode === "hub" ? p.n === hub : (i === 0 || i === P.length - 1);
    return `<text x="${f(tx)}" y="${f(b.y + 11.5)}" text-anchor="${pick[2]}" class="rm-label${strong ? " rm-strong" : ""}">${p.t}</text>`;
  }).join("");

  const dots = P.map((p, i) => {
    const big = mode === "hub" ? p.n === hub : (i === 0 || i === P.length - 1);
    return `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${big ? 6.5 : 4.5}" class="${big ? "rm-dot rm-big" : "rm-dot"}"/>`;
  }).join("");

  return `<svg viewBox="0 0 ${width} ${height}" class="routemap" role="img" aria-label="Mapa de ruta: ${P.map(p => p.t).join(", ")}" xmlns="http://www.w3.org/2000/svg">
    <defs><pattern id="rm-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="#D5D8EE"/></pattern></defs>
    <style>
      .rm-line{fill:none;stroke:#1E9A27;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
      .rm-dot{fill:#fff;stroke:#344BC9;stroke-width:2.5}.rm-big{fill:#344BC9;stroke:#fff;stroke-width:3}
      .rm-label{font:600 11.5px ${font};fill:#150F33;paint-order:stroke;stroke:#F6F7FC;stroke-width:4px;stroke-linejoin:round}
      .rm-strong{font-weight:800}
    </style>
    <rect width="${width}" height="${height}" rx="18" fill="#F6F7FC"/><rect width="${width}" height="${height}" rx="18" fill="url(#rm-grid)"/>
    ${lines}${dots}${labels}
  </svg>`;
};
