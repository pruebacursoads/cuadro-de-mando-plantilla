/* Cuadro de Mando · marco común. Se carga al inicio del <body> de cada página:
   dibuja el menú lateral con el selector de espacios. Cada página llena #nav con sus secciones
   y usa PF.foot(...) para el estado de actualización. */
(function () {
  const C = window.CUADRO || {}, CT = C.tiktok || {}, CM = C.meta || {};
  const ESPACIOS = [
    { id: "general", href: "index.html", t: "Vista general", s: "Todos tus canales", icon: true },
    { id: "tiktok", href: "tiktok.html", t: CT.nombre || "Tu Marca", s: "TikTok · orgánico", img: CT.foto || "img/perfil.svg", src: "TT" },
    { id: "meta", href: "meta.html", t: CM.marca || "Tu Negocio", s: "Meta Ads · pagado", img: CM.logo || "img/logo.svg", mark: true, src: "META" },
  ];
  const cur = document.body.dataset.ws || "general";
  const actual = ESPACIOS.find((e) => e.id === cur) || ESPACIOS[0];
  const logo = '<span class="pf-logo" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/><circle cx="12" cy="18" r="1.4" fill="currentColor"/></svg></span>';
  const grid = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>';
  const ws = ESPACIOS.map((e) => `<a href="${e.href}" class="${e.id === cur ? "on" : ""}" ${e.id === cur ? 'aria-current="page"' : ""}><span class="av ${e.mark ? "mark" : ""}">${e.icon ? grid : `<img src="${e.img}" alt="">`}</span><span><b>${e.t}</b><small>${e.s}</small></span>${e.src ? `<span class="src">${e.src}</span>` : ""}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin", `
<header class="pf-mbar"><button type="button" id="pfOpen" aria-label="Abrir menú"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>${logo}<b>${C.plataforma || "Cuadro de Mando"}</b><small>${actual.t}</small></header>
<div class="pf-scrim" id="pfScrim"></div>
<nav class="pf-side" id="pfSide" aria-label="Menú principal">
  <a class="pf-brand" href="index.html">${logo}<span><b>${C.plataforma || "Cuadro de Mando"}</b><small>${C.lema || "MARKETING CON DATOS"}</small></span></a>
  <div class="pf-scroll">
    <p class="pf-label">Espacios</p>
    <div class="pf-ws">${ws}</div>
    <div class="pf-nav" id="nav"></div>
  </div>
  <div class="pf-foot"><div class="pf-live"><i></i><span><b id="pfFootT">Cargando datos…</b><span id="pfFootS">Se actualiza solo cada mañana</span></span></div></div>
</nav>`);
  const side = document.getElementById("pfSide"), scrim = document.getElementById("pfScrim");
  const close = () => { side.classList.remove("open"); scrim.classList.remove("open"); };
  document.getElementById("pfOpen").onclick = () => { side.classList.add("open"); scrim.classList.add("open"); };
  scrim.onclick = close;
  side.addEventListener("click", (e) => { if (e.target.closest("a,button")) setTimeout(close, 50); });
  window.PF = {
    close,
    foot(titulo, detalle) { document.getElementById("pfFootT").textContent = titulo; if (detalle != null) document.getElementById("pfFootS").textContent = detalle; },
  };
})();
