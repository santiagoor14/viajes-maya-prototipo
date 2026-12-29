/* =========================================================
   Viajes Maya — núcleo del sitio
   Layout compartido · idioma ES/EN · moneda USD/COP/EUR ·
   animaciones · WhatsApp · envío de formularios · diálogo de pago
   ========================================================= */
(() => {
  const M = window.MAYA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = { get: (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  /* ---------- icons (Lucide-style, 2px stroke) ---------- */
  const I = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICON = {
    wa: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.13c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z"/></svg>`,
    ig: I('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>'),
    fb: I('<path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h3l.5-4H12V7.8c0-.6.4-.8 1-.8h2Z"/>'),
    phone: I('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>'),
    quote: I('<path d="M4 4h16v12H8l-4 4Z"/><path d="M8 9h8M8 12h5"/>'),
    arrow: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    check: I('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>'),
    shield: I('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>'),
    award: I('<circle cx="12" cy="8" r="6"/><path d="M8.2 13.4 7 22l5-3 5 3-1.2-8.6"/>'),
    plane: I('<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2Z"/>'),
    card: I('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>'),
    clock: I('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    users: I('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
    pin: I('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
    cal: I('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    brief: I('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>'),
    ticket: I('<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4Z"/><path d="M13 5v2M13 17v2M13 11v2"/>'),
    van: I('<path d="M3 6h11l4 5h3v6h-2"/><path d="M3 6v11h2"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="17.5" r="2"/><path d="M9.5 17.5h5"/>'),
    bus: I('<path d="M8 6v6M15 6v6M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>'),
    heart: I('<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>'),
    globe: I('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>'),
    download: I('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>'),
    lock: I('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
    menu: I('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    star: I('<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>'),
    handshake: I('<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a2 2 0 0 0-2.8 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7 .9l.2.3 3.2-1.2M2 9l6.4-2.5a5.8 5.8 0 0 1 4.6.3"/><path d="m2 9 3 11h2l5-5"/>')
  };

  /* ---------- i18n (ES base en HTML, EN diccionario) ---------- */
  const EN = {
    "nav.home": "Home", "nav.world": "World trips", "nav.co": "Discover Colombia", "nav.groups": "Group departures", "nav.b2b": "Agencies", "nav.contact": "Contact", "nav.trans": "Transport", "nav.hot": "Hotels", "nav.us": "About us",
    "cta.wa": "WhatsApp", "cta.quote": "Get a quote", "cta.call": "Call", "cta.advisor": "Talk to an advisor",
    "wa.bubble": "Hi! Need help planning your trip?",
    "foot.about": "Travel agency and Colombia inbound tour operator. 22 years designing trips from Bogotá to the world, and showing Colombia to the world.",
    "foot.explore": "Explore", "foot.company": "Company", "foot.contact": "Contact", "foot.legal": "Viajes Maya SAS · National Tourism Registry (RNT) 10788. We comply with Law 679 of 2001 and Resolution 3860 of 2015 against the sexual exploitation of minors, and with Law 1581 of 2012 on personal data.",
    "foot.privacy": "Privacy policy", "foot.terms": "Terms and conditions", "foot.services": "Services", "foot.guide": "Before you travel", "foot.credits": "Photo credits", "foot.trans": "Transport and rates", "foot.hot": "Hotels and experiences",
    "from": "From", "pp": "per person", "days": "days", "nights": "nights", "hours": "hours", "quote": "On request",
    "type.grupal": "Group departure", "type.especial": "Special plan", "type.receptivo": "Colombia tour",
    "view": "View trip"
  };
  let lang = store.get("maya-lang", "es");
  const t = (k, es) => (lang === "en" && EN[k]) ? EN[k] : es;
  const pick = (o) => (o && typeof o === "object") ? (o[lang] || o.es) : o;

  /* Iconos por atributo: data-ic (dentro) y data-ic-before (al inicio) */
  const paintIcons = () => {
    $$("[data-ic]").forEach(el => { if (!el.firstChild) el.innerHTML = ICON[el.dataset.ic] || ""; });
    $$("[data-ic-before]").forEach(el => { if (!el.querySelector("svg")) el.insertAdjacentHTML("afterbegin", ICON[el.dataset.icBefore]); });
    $$("[data-wa-text]").forEach(a => { a.href = wa(lang === "en" && a.dataset.waEn ? a.dataset.waEn : a.dataset.waText); a.target = "_blank"; a.rel = "noopener"; });
  };

  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      const k = el.dataset.i18n;
      el.innerHTML = lang === "en" ? (EN[k] || window.PAGE_EN?.[k] || el.dataset.es) : el.dataset.es;
    });
    $$("[data-i18n-ph]").forEach(el => {
      if (el.dataset.esPh === undefined) el.dataset.esPh = el.placeholder;
      const k = el.dataset.i18nPh;
      el.placeholder = lang === "en" ? (window.PAGE_EN?.[k] || el.dataset.esPh) : el.dataset.esPh;
    });
    $$(".seg-lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === lang));
    paintIcons();
    document.dispatchEvent(new CustomEvent("maya:render"));
    observe();
  }

  /* ---------- currency ---------- */
  let cur = store.get("maya-cur", "USD");
  const nf = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
  function money(usd, c = cur) {
    if (usd == null) return "";
    let v = usd * M.rates[c];
    if (c === "COP") v = Math.round(v / 1000) * 1000;
    return `${c} ${nf.format(Math.round(v))}`;
  }
  function applyCur() {
    $$("[data-usd]").forEach(el => el.textContent = money(+el.dataset.usd));
    $$("[data-cop]").forEach(el => el.innerHTML = cop(+el.dataset.cop));
    $$(".seg-cur button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === cur));
    document.dispatchEvent(new CustomEvent("maya:cur"));
  }

  /* Tarifas que nacen en pesos: siempre muestran COP y, si el visitante eligió otra moneda, el equivalente aproximado */
  const cop = (v) => v == null ? "—" : `<span class="cop">$&nbsp;${nf.format(v)}</span>${cur === "COP" ? "" : `<small class="eq">≈ ${money(v / M.rates.COP)}</small>`}`;
  const place = (s) => lang === "en" ? Object.entries(M.placesEn).reduce((a, [k, v]) => a.replaceAll(k, v), s) : s;

  /* ---------- WhatsApp ---------- */
  const wa = (text) => `https://wa.me/${M.whatsapp}?text=${encodeURIComponent(text || (lang === "en" ? "Hi Viajes Maya! I'd like information about a trip." : "¡Hola Viajes Maya! Quiero información para un viaje."))}`;

  /* ---------- formularios ----------
     Con M.formEndpoint se envía directo. Sin él, la solicitud queda escrita
     y la persona la envía por WhatsApp o por su correo. */
  async function deliver(box, { subject, rows }) {
    const en = lang === "en", data = rows.filter(r => r[1]);
    const text = `${subject}\n\n${data.map(([k, v]) => `• ${k}: ${v}`).join("\n")}`;
    const say = (h, p, btns = "") => { box.innerHTML = `<div class="tick">${ICON.check}</div><h3>${h}</h3><p>${p}</p>${btns}`; box.classList.add("on"); };
    if (M.formEndpoint) {
      try {
        const res = await fetch(M.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ subject, ...Object.fromEntries(data) }) });
        if (!res.ok) throw new Error(res.status);
        return say(en ? "We got your request" : "Recibimos tu solicitud", en ? "An advisor will write to you soon." : "Un asesor te escribirá pronto.");
      } catch { /* si el servicio falla, se ofrece el envío manual */ }
    }
    say(en ? "Your request is ready" : "Tu solicitud está lista", en ? "Choose how to send it. The message is already written." : "Elige cómo enviarla. El mensaje ya está escrito.",
      `<div class="send"><a class="btn btn--wa" target="_blank" rel="noopener" href="${wa(text)}">${ICON.wa}${en ? "Send on WhatsApp" : "Enviar por WhatsApp"}</a>
       <a class="btn btn--ghost" href="mailto:${M.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}">${ICON.quote}${en ? "Send by email" : "Enviar por correo"}</a></div>`);
  }
  /* Validación común: marca los campos y devuelve true si se puede enviar */
  function valid(form) {
    const ok = (i) => { const v = i.type === "checkbox" ? i.checked : i.checkValidity() && i.value.trim() !== ""; i.closest(".field, .consent")?.classList.toggle("invalid", !v); return v; };
    if (!form.dataset.wired) { form.dataset.wired = 1; $$("[required]", form).forEach(i => i.addEventListener("change", () => ok(i))); }
    const bad = $$("[required]", form).filter(i => !ok(i)); bad[0]?.focus();
    return !bad.length;
  }

  /* ---------- pago: transferencia o link de pago, después de confirmar disponibilidad ---------- */
  const qr = (text) => { const c = qrcode(0, "M"); c.addData(text); c.make(); return c.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); };
  function pay({ title, detail, message }) {
    const en = lang === "en", link = M.payment.wompiLink, target = link || wa(message);
    let d = $("dialog[data-pay]");
    if (!d) { d = document.createElement("dialog"); d.className = "modal"; d.dataset.pay = ""; document.body.append(d); d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); }); }
    d.innerHTML = `<button class="modal-close" aria-label="${en ? "Close" : "Cerrar"}" data-close>×</button>
      <div class="modal-in"><h3>${en ? "Pay by transfer or payment link" : "Paga por transferencia o link de pago"}</h3>
        <p style="margin:0;color:var(--muted)"><b style="color:var(--ink)">${title}</b><br>${detail}</p>
        <div class="qr">${qr(target)}</div>
        <p style="margin:0">${link ? (en ? "Pay only after your advisor confirms availability." : "Paga solo cuando tu asesor te confirme la disponibilidad.") : (en ? "Scan the code or tap the button. We confirm availability and send you the bank details or the payment link." : "Escanea el código o toca el botón. Confirmamos la disponibilidad y te enviamos los datos de la cuenta o el link de pago.")}</p>
        <a class="btn btn--block ${link ? "" : "btn--wa"}" target="_blank" rel="noopener" href="${target}">${link ? ICON.lock : ICON.wa}${link ? (en ? "Go to payment" : "Ir al pago") : (en ? "Request payment details" : "Pedir datos de pago")}</a>
      </div>`;
    d.showModal();
  }

  /* ---------- layout ---------- */
  function header(active) {
    const a = (id, href, key, es, cls = "") => `<a href="${href}" class="${cls}" ${active === id ? 'aria-current="page"' : ""} data-i18n="${key}">${es}</a>`;
    return `
    <a class="skip" href="#main">${lang === "en" ? "Skip to content" : "Saltar al contenido"}</a>
    <header class="site-header" id="top">
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="Viajes Maya — inicio"><img src="assets/logo/viajes-maya-isotipo.svg" alt="Viajes Maya" width="128" height="104"></a>
        <nav class="nav" id="nav" aria-label="Principal">
          ${a("world", "planes.html", "nav.world", "Viajes por el mundo")}
          ${a("co", "colombia.html", "nav.co", "Descubre Colombia", "nav-co")}
          ${a("trans", "transporte.html", "nav.trans", "Transporte")}
          ${a("hot", "hoteles.html", "nav.hot", "Hoteles")}
          ${a("b2b", "agencias.html", "nav.b2b", "Agencias")}
          ${a("us", "nosotros.html", "nav.us", "Quiénes somos")}
        </nav>
        <div class="tools">
          <div class="seg seg-lang" role="group" aria-label="Idioma / Language"><button data-v="es" aria-pressed="true">ES</button><button data-v="en" aria-pressed="false">EN</button></div>
          <div class="seg seg-cur" role="group" aria-label="Moneda"><button data-v="USD">USD</button><button data-v="COP">COP</button><button data-v="EUR">EUR</button></div>
          <a class="btn btn--wa" href="${wa()}" target="_blank" rel="noopener" data-wa>${ICON.wa}<span data-i18n="cta.wa">WhatsApp</span></a>
          <button class="menu-btn" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
        </div>
      </div>
    </header>
`;
  }
  function footer() {
    return `
    <footer class="site-footer">
      <div class="wrap">
        <div class="foot-grid">
          <div>
            <div class="foot-logo"><img src="assets/logo/viajes-maya-logo-completo.svg" alt="Viajes Maya — Tour Operador Receptivo Colombia" width="356" height="64"></div>
            <p style="max-width:40ch;margin-top:18px" data-i18n="foot.about">Agencia de viajes y operador receptivo en Colombia. 22 años diseñando viajes desde Bogotá al mundo y mostrando Colombia al mundo.</p>
            <div class="socials">
              <a href="${M.social.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>
              <a href="${M.social.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICON.fb}</a>
              <a href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp" data-wa>${ICON.wa}</a>
            </div>
          </div>
          <div><h4 data-i18n="foot.explore">Explora</h4><ul>
            <li><a href="planes.html" data-i18n="nav.world">Viajes por el mundo</a></li>
            <li><a href="planes.html?tipo=grupal" data-i18n="nav.groups">Salidas grupales</a></li>
            <li><a href="colombia.html" data-i18n="nav.co">Descubre Colombia</a></li>
            <li><a href="transporte.html" data-i18n="foot.trans">Transporte y tarifas</a></li>
            <li><a href="hoteles.html" data-i18n="foot.hot">Hoteles y experiencias</a></li></ul></div>
          <div><h4 data-i18n="foot.company">Empresa</h4><ul>
            <li><a href="nosotros.html" data-i18n="nav.us">Quiénes somos</a></li>
            <li><a href="index.html#servicios" data-i18n="foot.services">Servicios</a></li>
            <li><a href="agencias.html" data-i18n="nav.b2b">Agencias</a></li>
            <li><a href="recomendaciones.html" data-i18n="foot.guide">Antes de viajar</a></li></ul></div>
          <div><h4 data-i18n="foot.contact">Contacto</h4><ul>
            <li><a href="tel:+573102018820">${M.phone}</a></li>
            <li><a href="mailto:${M.email}">${M.email}</a></li>
            <li>Bogotá D.C., Colombia</li></ul>
            <div class="pay-badges"><span>RNT ${M.rnt}</span></div>
          </div>
        </div>
        <div class="legal"><span data-i18n="foot.legal">Viajes Maya SAS · Registro Nacional de Turismo (RNT) 10788. Cumplimos la Ley 679 de 2001 y la Resolución 3860 de 2015 contra la explotación sexual de niños, niñas y adolescentes, y la Ley 1581 de 2012 de protección de datos.</span>
          <span><a href="privacidad.html" data-i18n="foot.privacy">Política de privacidad</a> · <a href="terminos.html" data-i18n="foot.terms">Términos y condiciones</a> · <a href="creditos.html" data-i18n="foot.credits">Créditos de fotos</a></span></div>
      </div>
    </footer>
    <a class="wa-float" href="${wa()}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp" data-wa>${ICON.wa}<span class="bubble" data-i18n="wa.bubble">¡Hola! ¿Te ayudamos a planear tu viaje?</span></a>
    <nav class="mbar" aria-label="Acciones rápidas">
      <a href="tel:+573102018820">${ICON.phone}<span data-i18n="cta.call">Llamar</span></a>
      <a href="#cotizar" data-quote>${ICON.quote}<span data-i18n="cta.quote">Cotizar</span></a>
      <a class="wa" href="${wa()}" target="_blank" rel="noopener" data-wa>${ICON.wa}<span>WhatsApp</span></a>
    </nav>`;
  }

  /* ---------- reveal ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .08 }) : null;
  const observe = (root = document) => $$(".rv:not(.in)", root).forEach(el => io ? io.observe(el) : el.classList.add("in"));

  /* ---------- split-flap ---------- */
  const FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ·-/";
  function flap(el, text, delay = 0) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.innerHTML = [...text].map(() => `<span class="ch">&nbsp;</span>`).join("");
    const chs = $$(".ch", el);
    [...text].forEach((target, i) => {
      if (reduce) { chs[i].textContent = target; return; }
      let n = 0; const steps = 6 + Math.floor(Math.random() * 8) + i;
      setTimeout(function tick() {
        chs[i].classList.remove("flip"); void chs[i].offsetWidth; chs[i].classList.add("flip");
        chs[i].textContent = n >= steps ? target : FLAP[Math.floor(Math.random() * FLAP.length)];
        if (n++ < steps) setTimeout(tick, 55);
      }, delay + i * 30);
    });
  }

  /* ---------- dates ---------- */
  const MES = { es: ["ENE","FEB","MAR","ABR","MAY","JUN","JUL","AGO","SEP","OCT","NOV","DIC"], en: ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"] };
  const dshort = (iso) => { const d = new Date(iso + "T12:00"); return `${String(d.getDate()).padStart(2, "0")} ${MES[lang][d.getMonth()]} ${String(d.getFullYear()).slice(2)}`; };

  /* ---------- boot ---------- */
  function boot() {
    const hs = $("[data-header]"); if (hs) hs.outerHTML = header(document.body.dataset.page);
    const fs = $("[data-footer]"); if (fs) fs.outerHTML = footer();

    const h = $(".site-header");
    const onScroll = () => h && h.classList.toggle("is-scrolled", scrollY > 10);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();

    const mb = $(".menu-btn"), nav = $("#nav");
    mb?.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });

    $$(".seg-lang button").forEach(b => b.addEventListener("click", () => { lang = b.dataset.v; store.set("maya-lang", lang); applyLang(); applyCur(); }));
    $$(".seg-cur button").forEach(b => b.addEventListener("click", () => { cur = b.dataset.v; store.set("maya-cur", cur); applyCur(); }));

    // floating WA hint after 6s, once per session
    const wf = $(".wa-float");
    if (wf && !sessionStorage.getItem("wa-hint")) setTimeout(() => { wf.classList.add("hint"); sessionStorage.setItem("wa-hint", 1); setTimeout(() => wf.classList.remove("hint"), 5000); }, 6000);

    // mobile "Cotizar" → page quote form, else WhatsApp
    $$("[data-quote]").forEach(a => a.addEventListener("click", (e) => { const f = $("#cotizar"); if (!f) { e.preventDefault(); location.href = wa(); } }));

    applyLang(); applyCur(); observe();
  }

  window.Maya = { $, $$, ICON, t, pick, money, wa, observe, flap, dshort, get lang() { return lang; }, get cur() { return cur; }, applyCur, applyLang, cop, place, deliver, valid, pay, qr };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", boot) : boot();
})();
