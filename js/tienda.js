/* La Mesita · cesta, cajitas y pedido por WhatsApp + Bizum.
   No hace falta tocar este archivo: los datos están en js/productos.js */
{
  const D = window.LM;
  const A = D.ajustes;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const euros = (n) => (Math.round(n * 100) / 100).toLocaleString("es-ES", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + "€";
  const extraPorId = (id) => D.extras.find((e) => e.id === id);

  /* ---------- datos de contacto desde productos.js ---------- */
  $("#btnWa").href = "https://wa.me/" + A.whatsapp;
  $("#btnMapa").href = A.mapa;
  /* mapa de Google: en la web publicada se muestra el mapa real; en la vista previa, la tarjeta */
  const mapa = $("#mapa");
  if (mapa) {
    mapa.href = A.mapa;
    const h = location.hostname;
    const webReal = /lamesita\.es$|github\.io$|pages\.dev$|netlify\.app$|^localhost$|^127\./.test(h);
    if (webReal && A.mapaEmbed) {
      const caja = document.createElement("div");
      caja.className = "mapa mapa-vivo";
      caja.innerHTML = `<iframe title="Mapa del Mercado de Jesús" src="${A.mapaEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><a class="mapa-pie" href="${A.mapa}" target="_blank" rel="noopener">Cómo llegar ↗</a>`;
      mapa.replaceWith(caja);
    }
  }
  
  /* ---------- pintar cajitas (fichas) ---------- */
  const lista = $("#listaCajitas");
  lista.innerHTML = D.cajitas.map((c, i) => {
    const lleva = c.propia
      ? ["Una botella para el brindis", c.elegir + " productos a elegir"]
      : c.productos.map((p) => (p.brindis ? (c.incluye ? c.incluye.split(" ")[0] : "Vino, vermut o cava") : p.nombre).replace(/\s\d.*$/, "").replace(/\s\(.*$/, ""));
    return `<article class="ficha" style="--col:${esc(c.color)};--tin:${esc(c.tinta)};--n:${i}">
      <div class="ficha-texto">
        <h3>${esc(c.nombre)}</h3>
        <p class="ficha-desc">${esc(c.descripcion)}</p>
        <ul class="ficha-lleva">${lleva.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <div class="ficha-pie">
          <span class="ficha-precio">${euros(c.precio)}</span>
          <button class="btn" data-cajita="${esc(c.id)}">${c.propia ? "Montar la mía" : "Elegir esta"}</button>
        </div>
      </div>
      <div class="ficha-foto">
        <img src="${esc(c.textura)}" alt="" loading="lazy">
      </div>
      <span class="ficha-sombra" aria-hidden="true"></span>
    </article>`;
  }).join("");

  /* ---------- carrusel de reseñas y fotos ---------- */
  const car = $("#carrusel");
  if (car) {
    $("#btnResenas").href = D.resenasUrl;
    const res = (D.resenas && D.resenas.length) ? D.resenas : [null, null, null];
    const estrellas = '<span class="estrellas" aria-label="5 estrellas">★★★★★</span>';
    car.innerHTML = res.map((v) => v
      ? `<blockquote class="car-item car-resena">${estrellas}<p>${esc(v.texto)}</p><footer>${esc(v.nombre)}<small>Reseña en Google</small></footer></blockquote>`
      : `<blockquote class="car-item car-resena car-vacia">${estrellas}<p>Aquí va una reseña real de 5 estrellas de Google.</p><footer>Nombre<small>Reseña en Google</small></footer></blockquote>`
    ).join("");
    const paso = () => (car.querySelector(".car-item")?.offsetWidth || 300) + 20;
    $("#carAnt").addEventListener("click", () => car.scrollBy({ left: -paso(), behavior: "smooth" }));
    $("#carSig").addEventListener("click", () => car.scrollBy({ left: paso(), behavior: "smooth" }));
    car.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") car.scrollBy({ left: paso(), behavior: "smooth" });
      if (e.key === "ArrowLeft") car.scrollBy({ left: -paso(), behavior: "smooth" });
    });
  }

  /* ---------- menú móvil ---------- */
  const bMenu = $("#abrirMenu"), mMenu = $("#menuMovil");
  if (bMenu && mMenu) {
    const cerrarMenu = () => { mMenu.hidden = true; bMenu.setAttribute("aria-expanded", "false"); bMenu.classList.remove("abierto"); document.body.classList.remove("sin-scroll"); };
    bMenu.addEventListener("click", () => {
      const abrir = mMenu.hidden;
      if (!abrir) return cerrarMenu();
      mMenu.hidden = false; bMenu.setAttribute("aria-expanded", "true"); bMenu.classList.add("abierto"); document.body.classList.add("sin-scroll");
    });
    mMenu.addEventListener("click", (e) => { if (e.target.closest("a")) cerrarMenu(); });
    $("#menuCesta").addEventListener("click", () => { cerrarMenu(); abrirCesta(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarMenu(); });
    addEventListener("resize", () => { if (innerWidth > 1240) cerrarMenu(); });
  }

  /* ---------- la bolsita: arrastrar productos a la bolsa ---------- */
  const zona = $("#bolsaZona"), drop = $("#bolsaDrop");
  if (zona && drop) {
    let bolsa = [];
    try { bolsa = JSON.parse(localStorage.getItem("lamesita-bolsita") || "[]"); } catch (_) { bolsa = []; }
    const pintarBolsa = () => {
      try { localStorage.setItem("lamesita-bolsita", JSON.stringify(bolsa)); } catch (_) {}
      const n = bolsa.reduce((s, x) => s + x.cant, 0);
      const c = $("#bolsaCuenta"); c.textContent = n; c.hidden = n === 0;
      $("#bolsaLista").hidden = n === 0;
      const sinPrecio = bolsa.some((x) => !x.precio);
      const total = bolsa.reduce((s, x) => s + (x.precio || 0) * x.cant, 0) + (n ? 1 : 0);
      $("#bolsaTotal").innerHTML = n ? `Total aproximado: <b>${euros(total)}</b>${sinPrecio ? " + el producto al vacío" : ""} <small>(incluye 1€ de la bolsita)</small>` : "";
      $("#bolsaAviso").hidden = n <= 4;
      $("#bolsaItems").innerHTML = bolsa.map((x, i) => `<li><span>${esc(x.nombre)}${x.precio ? ` · ${euros(x.precio)}` : ""}</span>
        <span class="cant"><button type="button" data-bm="${i}" aria-label="Quitar uno">−</button><b>${x.cant}</b><button type="button" data-bp="${i}" aria-label="Añadir uno">+</button></span></li>`).join("");
      const txt = n
        ? "¡Hola, La Mesita! Quiero preparar una bolsita con:\n" + bolsa.map((x) => `• ${x.cant} × ${x.nombre}`).join("\n") + `\n\nTotal aproximado: ${euros(total)}${sinPrecio ? " + el producto al vacío" : ""} (con 1€ de la bolsita).\n¿Me ayudáis a montarla y me decís cuándo puedo recogerla? ¡Gracias!`
        : "¡Hola, La Mesita! Quiero preparar una bolsita. ¿Qué me recomendáis?";
      $("#bolsaPedir").href = "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(txt);
    };
    const meter = (nombre) => {
      const it = bolsa.find((x) => x.nombre === nombre);
      const precio = parseFloat((zona.querySelector(`[data-prod="${nombre}"]`) || {}).dataset?.precio) || 0;
      it ? it.cant++ : bolsa.push({ nombre, cant: 1, precio });
      pintarBolsa();
      drop.classList.remove("recibe"); void drop.offsetWidth; drop.classList.add("recibe");
    };
    $("#bolsaItems").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.bp) bolsa[+b.dataset.bp].cant++;
      if (b.dataset.bm) { const i = +b.dataset.bm; bolsa[i].cant > 1 ? bolsa[i].cant-- : bolsa.splice(i, 1); }
      pintarBolsa();
    });
    $("#bolsaVaciar").addEventListener("click", () => { bolsa = []; pintarBolsa(); });

    /* arrastrar con ratón o con el dedo; un toque también añade */
    const volar = (fantasma, ok) => {
      const r = drop.getBoundingClientRect();
      fantasma.style.transition = "transform .45s cubic-bezier(.5,0,.75,0), opacity .45s";
      if (ok) {
        const f = fantasma.getBoundingClientRect();
        fantasma.style.transform = `translate(${r.left + r.width / 2 - (f.left + f.width / 2)}px, ${r.top + r.height * 0.25 - (f.top + f.height / 2)}px) scale(.2) rotate(20deg)`;
      } else fantasma.style.transform = "scale(.6)";
      fantasma.style.opacity = "0";
      setTimeout(() => fantasma.remove(), 480);
    };
    zona.querySelectorAll(".prod").forEach((p) => {
      p.addEventListener("pointerdown", (e) => {
        if (e.button > 0) return;
        e.preventDefault();
        const r0 = p.getBoundingClientRect();
        const x0 = e.clientX, y0 = e.clientY;
        let fantasma = null, movido = false;
        const mover = (ev) => {
          const dx = ev.clientX - x0, dy = ev.clientY - y0;
          if (!movido && Math.hypot(dx, dy) < 6) return;
          if (!movido) {
            movido = true;
            fantasma = p.cloneNode(true);
            fantasma.className = p.className + " fantasma";
            Object.assign(fantasma.style, { left: r0.left + "px", top: r0.top + "px", width: r0.width + "px", height: r0.height + "px" });
            document.body.appendChild(fantasma);
            p.classList.add("cogido");
          }
          fantasma.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx / 30}deg) scale(1.05)`;
          const d = drop.getBoundingClientRect();
          drop.classList.toggle("encima", ev.clientX > d.left && ev.clientX < d.right && ev.clientY > d.top && ev.clientY < d.bottom);
        };
        const soltar = (ev) => {
          removeEventListener("pointermove", mover); removeEventListener("pointerup", soltar); removeEventListener("pointercancel", soltar);
          p.classList.remove("cogido");
          const encima = drop.classList.contains("encima"); drop.classList.remove("encima");
          if (!movido) {
            fantasma = p.cloneNode(true); fantasma.className = p.className + " fantasma";
            Object.assign(fantasma.style, { left: r0.left + "px", top: r0.top + "px", width: r0.width + "px", height: r0.height + "px" });
            document.body.appendChild(fantasma); void fantasma.offsetWidth;
            volar(fantasma, true); meter(p.dataset.prod); return;
          }
          volar(fantasma, encima && ev.type === "pointerup");
          if (encima && ev.type === "pointerup") meter(p.dataset.prod);
        };
        addEventListener("pointermove", mover); addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
      });
      p.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); meter(p.dataset.prod); } });
    });
    pintarBolsa();
  }

  /* ---------- el brindis ---------- */
  const lb = $("#listaBrindis");
  if (lb) {
    lb.innerHTML = (D.brindis || []).map((v) => {
      const datos = [["Uva", v.uva], ["Grado", v.grado], ["Botella", v.formato]].filter((d) => d[1]);
      return `<article class="botella">
      <div class="botella-foto">${v.foto ? `<img src="${esc(v.foto)}" alt="${esc(v.nombre + " " + v.detalle)}" loading="lazy">` : `<span class="botella-silueta" aria-hidden="true"></span>`}</div>
      <p class="botella-tipo">${esc(v.tipo)}</p>
      <h3>${esc(v.nombre)}<span>${esc(v.detalle)}</span></h3>
      ${datos.length ? `<dl class="botella-datos">${datos.map((d) => `<div><dt>${d[0]}</dt><dd>${esc(d[1])}</dd></div>`).join("")}</dl>` : ""}
      <div class="botella-pie">
        <span class="botella-precio">${v.precio == null ? "" : euros(v.precio)}</span>
      </div>
    </article>`;
    }).join("");
  }

  /* ---------- tu evento: WhatsApp con un guion para rellenar ---------- */
  const evBtn = $("#eventoPedir");
  if (evBtn) evBtn.href = "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(
    "¡Hola, La Mesita! Me gustaría organizar un evento con vosotros.\n\nTipo de evento: \nFecha: \nNúmero de invitados: \nPresupuesto aproximado: \nEstilo que me gustaría: ");


  /* ---------- galería del puesto: se desliza con el dedo (o con las flechas) ---------- */
  const tira = $("#tira");
  if (tira) {
    const fotos = (D.fotosPuesto || []).filter((v) => v.src);
    tira.innerHTML = fotos.map((v) =>
      `<figure class="tira-item" style="aspect-ratio:${esc(v.formato || "4/5")}"><img src="${esc(v.src)}" alt="${esc(v.alt || "")}" loading="lazy"></figure>`).join("");
    /* con ratón también se puede arrastrar */
    const caja = tira.parentElement;
    let x0 = null, s0 = 0, movido = false;
    caja.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      x0 = e.clientX; s0 = caja.scrollLeft; movido = false;
      caja.classList.add("arrastrando");
    });
    window.addEventListener("pointermove", (e) => {
      if (x0 === null) return;
      const d = e.clientX - x0; if (Math.abs(d) > 4) movido = true;
      caja.scrollLeft = s0 - d;
    });
    window.addEventListener("pointerup", () => { if (x0 === null) return; x0 = null; caja.classList.remove("arrastrando"); });
    caja.addEventListener("click", (e) => { if (movido) { e.preventDefault(); e.stopPropagation(); } }, true);
    caja.addEventListener("dragstart", (e) => e.preventDefault());
  }

  /* ---------- ventana de configuración ---------- */
  const ventana = $("#ventanaCajita");
  const vCont = $("#vContenido");
  let actual = null;

  const selectHTML = (nombre, opciones, extra = "") =>
    `<select name="${esc(nombre)}" ${extra} aria-label="${esc(nombre)}">${opciones.map((o) => `<option>${esc(o)}</option>`).join("")}</select>`;

  /* selector "Para el brindis": Luna Lunera incluido, el resto suma la diferencia */
  /* cada cajita incluye una botella (por defecto Luna Lunera; "incluye" la cambia).
     Si eligen otra, se ajusta la diferencia: suma si es más cara, resta si es más barata. */
  const botellaIncluida = (c) => {
    const i = c && c.incluye ? D.brindis.findIndex((v) => v.nombre === c.incluye && v.precio != null) : -1;
    return i >= 0 ? i : Math.max(0, D.brindis.findIndex((v) => v.precio === D.precioIncluido));
  };
  const baseDe = (c) => D.brindis[botellaIncluida(c)].precio;
  const difBrindis = (v, c) => (v.precio == null ? null : Math.round((v.precio - baseDe(c)) * 100) / 100);
  const selectBrindis = (c) => `<select data-brindis aria-label="Para el brindis">` +
    (D.brindis || []).map((v, i) => {
      const d = difBrindis(v, c);
      const etq = `${v.nombre} ${v.detalle}` + (d === null ? " (precio pendiente)" : d > 0 ? ` +${euros(d)}` : d < 0 ? ` −${euros(-d)}` : " (incluido)");
      return `<option value="${i}"${d === null ? " disabled" : ""}${i === botellaIncluida(c) ? " selected" : ""}>${esc(etq)}</option>`;
    }).join("") + `</select>`;
  const avisoBrindis = (c) => { const v = D.brindis[botellaIncluida(c)]; return `Incluye un ${v.nombre}. Si prefieres otra botella, se ajusta la diferencia.`; };
  const leerBrindis = () => {
    const s = $("select[data-brindis]", vCont); if (!s) return null;
    const v = D.brindis[+s.value]; return { txt: `${v.nombre} ${v.detalle}`, dif: difBrindis(v, actual) || 0 };
  };
  const txtDif = (d) => d > 0 ? ` (+${euros(d)})` : d < 0 ? ` (−${euros(-d)})` : "";

  function abrirCajita(id) {
    actual = D.cajitas.concat(D.tablitas || []).find((c) => c.id === id);
    if (!actual) return;
    const c = actual;
    $("#vCabeza").style.cssText = `--col:${c.color};--tin:${c.tinta}`;
    $("#vTitulo").textContent = c.nombre;
    let html = "";
    if (c.propia) {
      html += `<div class="bloque"><h4>1 · Para el brindis</h4>${selectBrindis(c)}<p class="aviso">${esc(avisoBrindis(c))}</p></div>`;
      html += `<div class="bloque"><h4>2 · Elige ${c.elegir} productos <span class="elige-cont" id="eligeCont">0/${c.elegir}</span></h4><div class="lleva" style="gap:8px">` +
        c.productos.map((p, i) => `<label class="opcion"><input type="checkbox" name="p${i}" data-prod="${i}"><span>${esc(p.nombre)}</span>${p.opciones ? selectHTML("op" + i, p.opciones, "data-op=\"" + i + "\"") : ""}</label>`).join("") +
        `</div></div>`;
    } else if (!c.productos.length) {
      html += `<div class="bloque"><h4>Lo que lleva</h4><p class="aviso" style="font-size:15px">${esc(c.descripcion)}</p></div>`;
    } else {
      html += `<div class="bloque"><h4>Lo que lleva</h4><ul class="lleva">` +
        c.productos.filter((p) => !p.brindis).map((p) => [p, c.productos.indexOf(p)]).map(([p, i]) => `<li class="${p.opciones ? "" : "sin-op"}"><span>${esc(p.nombre)}</span>${p.opciones ? selectHTML("op" + i, p.opciones, "data-op=\"" + i + "\"") : ""}</li>`).join("") +
        `</ul></div>` +
        (c.productos.some((p) => p.brindis) ? `<div class="bloque"><h4>Para el brindis</h4>${selectBrindis(c)}<p class="aviso">${esc(avisoBrindis(c))}</p></div>` : "");
    }
    if (c.extras && c.extras.length) {
      html += `<div class="bloque"><h4>Extra opcional</h4><div class="lleva" style="gap:8px">` +
        c.extras.map(extraPorId).filter(Boolean).map((e) => `<label class="opcion">${e.foto ? `<img class="extra-foto" src="${esc(e.foto)}" alt="">` : ""}<input type="checkbox" data-extra="${esc(e.id)}"><span>${esc(e.nombre)}${e.detalle ? `<small>${esc(e.detalle)}</small>` : ""}</span><b>+${euros(e.precio)}</b>${e.opciones ? selectHTML("ex-" + e.id, e.opciones, "data-extra-op=\"" + esc(e.id) + "\"") : ""}</label>${e.aviso ? `<p class="aviso">${esc(e.aviso)}</p>` : ""}`).join("") +
        `</div></div>`;
    }
    vCont.innerHTML = html;
    actualizarTotal();
    if (typeof ventana.showModal === "function") ventana.showModal(); else ventana.setAttribute("open", "");
  }

  function leerVentana() {
    const c = actual;
    const det = [];
    let total = c.precio;
    if (c.propia) {
      const br = leerBrindis(); if (br) { det.push("Para el brindis: " + br.txt + txtDif(br.dif)); total += br.dif; }
      vCont.querySelectorAll("input[data-prod]:checked").forEach((inp) => {
        const i = +inp.dataset.prod;
        const op = $(`select[data-op="${i}"]`, vCont);
        det.push(c.productos[i].nombre + (op ? " (" + op.value + ")" : ""));
      });
    } else {
      c.productos.forEach((p, i) => {
        const op = $(`select[data-op="${i}"]`, vCont);
        if (op) det.push(p.nombre + ": " + op.value);
      });
      const br = leerBrindis(); if (br) { det.push("Para el brindis: " + br.txt + txtDif(br.dif)); total += br.dif; }
    }
    const extras = [];
    vCont.querySelectorAll("input[data-extra]:checked").forEach((inp) => {
      const e = extraPorId(inp.dataset.extra);
      const op = $(`select[data-extra-op="${e.id}"]`, vCont);
      total += e.precio;
      extras.push(`${e.nombre.replace(/\*$/, "")}${op ? " (" + op.value + (e.aviso ? ", según disponibilidad" : "") + ")" : ""} +${euros(e.precio)}`);
    });
    return { det, extras, total };
  }

  function contarElegidos() {
    return vCont.querySelectorAll("input[data-prod]:checked").length;
  }

  function actualizarTotal() {
    if (!actual) return;
    $("#vTotal").textContent = euros(leerVentana().total);
    if (actual.propia) {
      const n = contarElegidos();
      $("#eligeCont").textContent = `${n}/${actual.elegir}`;
      vCont.querySelectorAll("input[data-prod]").forEach((inp) => { inp.disabled = !inp.checked && n >= actual.elegir; });
      $("#vAnadir").textContent = n < actual.elegir ? `Elige ${actual.elegir - n} más` : "Añadir a la cestita";
    } else {
      $("#vAnadir").textContent = "Añadir a la cestita";
    }
  }

  vCont.addEventListener("change", actualizarTotal);
  ventana.addEventListener("click", (e) => {
    if (e.target === ventana || e.target.closest("[data-cerrar]")) ventana.close();
  });
  $("#formCajita").addEventListener("submit", (e) => {
    e.preventDefault();
    if (actual.propia && contarElegidos() < actual.elegir) { actualizarTotal(); return; }
    const { det, extras, total } = leerVentana();
    cesta.push({ id: actual.id, nombre: actual.nombre, color: actual.color, tinta: actual.tinta, det, extras, precio: total, cant: 1 });
    guardar(); pintarCesta();
    ventana.close();
    const b = $("#abrirCesta"); b.classList.remove("salta"); void b.offsetWidth; b.classList.add("salta");
    abrirCesta();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cajita]");
    if (b) abrirCajita(b.dataset.cajita);
  });

  /* ---------- cesta ---------- */
  let cesta = [];
  try { cesta = JSON.parse(localStorage.getItem("lamesita-cesta") || "[]"); } catch (_) { cesta = []; }
  const guardar = () => { try { localStorage.setItem("lamesita-cesta", JSON.stringify(cesta)); } catch (_) {} };
  const totalCesta = () => cesta.reduce((s, it) => s + it.precio * it.cant, 0);

  const panel = $("#cesta"), velo = $("#velo");
  /* ---------- tablitas: elegir cuál, paté opcional y cantidad ---------- */
  const tPate = $("#tPate");
  if (tPate && D.tablitas && D.tablitas.length) {
    const pate = extraPorId("pate");
    let tSel = Math.max(0, D.tablitas.findIndex((x) => x.disponible));
    let tN = 1, tTam = null;
    const tElegidos = new Set();
    const tab = () => D.tablitas[tSel];
    const tUnidad = () => (tab().precio || 0) + (tPate.checked ? pate.precio : 0);
    $("#tElige").innerHTML = D.tablitas.map((x, i) =>
      `<button type="button" role="tab" data-tab="${i}">${esc(x.nombre)}${x.disponible ? "" : "<small>Próximamente</small>"}</button>`).join("");
    const tPintarPrecio = () => {
      const t0 = tab();
      $("#tCant").textContent = tN;
      $("#tMenos").disabled = tN <= 1;
      if (t0.propia) { $("#tPrecio").textContent = "A medida"; $("#tPrecioNota").textContent = "te confirmamos el precio"; return; }
      if (!t0.disponible || t0.precio == null) { $("#tPrecio").textContent = "—"; $("#tPrecioNota").textContent = t0.disponible ? "precio pendiente" : "próximamente"; return; }
      $("#tPrecio").textContent = euros(tUnidad() * tN);
      $("#tPrecioNota").textContent = tN > 1 ? `${tN} tablitas · ${euros(tUnidad())} c/u` : (tPate.checked ? "con paté de pato" : "lista para servir");
    };
    const tPintar = () => {
      const t0 = tab();
      $("#tElige").querySelectorAll("button").forEach((b, i) => { b.setAttribute("aria-selected", i === tSel); b.classList.toggle("activa", i === tSel); });
      $("#tPlato").innerHTML = t0.foto
        ? `<img src="${esc(t0.foto)}" alt="${esc(t0.nombre)}">` + (t0.anotaciones || []).map((a) =>
            `<span class="anota ${a.lado}" style="--x:${a.x};--y:${a.y}"><i>${esc(a.t)}</i></span>`).join("")
        : t0.propia ? "" : `<div class="t2-proximamente"><b>Próximamente</b><span>${esc(t0.nombre)}</span></div>`;
      $("#tEntradilla").textContent = t0.entradilla || "";
      $("#tLleva").innerHTML = (t0.lleva || []).map((x) => `<li>${esc(x)}</li>`).join("");
      $("#tPeso").textContent = t0.peso || "—";
      const propia = !!t0.propia;
      $("#tablitas").classList.toggle("t2-modo-propia", propia);
      $("#tPropia").hidden = !propia;
      const sec = $("#tablitas"); sec.classList.toggle("t2-off", !t0.disponible);
      const pedible = t0.disponible && t0.precio != null;
      tPate.disabled = !pedible;
      $("#tAnadir").disabled = !pedible;
      $("#tAnadir").textContent = t0.disponible ? "Añadir a la cestita" : "Muy pronto";
      tPintarPrecio();
    };
    $("#tElige").addEventListener("click", (e) => {
      const b = e.target.closest("[data-tab]"); if (!b) return;
      tSel = +b.dataset.tab; tN = 1; tPate.checked = false; tPintar();
    });
    $("#tPropiaPedir").href = "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(
      "¡Hola, La Mesita! Me gustaría pedir mi propia tablita.\n\nTamaño (pequeña o grande): \nProductos que me gustaría: \nDía de recogida: ");
    tPate.addEventListener("change", tPintarPrecio);
    $("#tMas").addEventListener("click", () => { tN = Math.min(20, tN + 1); tPintarPrecio(); });
    $("#tMenos").addEventListener("click", () => { tN = Math.max(1, tN - 1); tPintarPrecio(); });
    $("#tAnadir").addEventListener("click", () => {
      const t0 = tab();
      if (!t0.disponible || t0.precio == null) return;
      cesta.push({ id: t0.id, nombre: t0.nombre, color: t0.color, tinta: t0.tinta, det: [],
        extras: tPate.checked ? [`${pate.nombre} +${euros(pate.precio)}`] : [], precio: tUnidad(), cant: tN });
      guardar(); pintarCesta();
      const b = $("#abrirCesta"); b.classList.remove("salta"); void b.offsetWidth; b.classList.add("salta");
      abrirGildas();
      tN = 1; tPate.checked = false; tPintarPrecio();
    });
    tPintar();
  }

  function abrirCesta() { panel.classList.add("abierta"); panel.setAttribute("aria-hidden", "false"); velo.hidden = false; $("#cerrarCesta").focus(); }
  function cerrarCesta() { panel.classList.remove("abierta"); panel.setAttribute("aria-hidden", "true"); velo.hidden = true; }
  $("#abrirCesta").addEventListener("click", abrirCesta);
  $("#cerrarCesta").addEventListener("click", cerrarCesta);
  velo.addEventListener("click", cerrarCesta);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarCesta(); });
  panel.addEventListener("click", (e) => { if (e.target.closest("[data-cerrar-cesta]")) cerrarCesta(); });

  function pintarCesta() {
    const n = cesta.reduce((s, it) => s + it.cant, 0);
    $("#contador").textContent = n;
    const bur = $("#burbuja"); if (bur) { bur.textContent = n; bur.hidden = n === 0; }
    const cm = $("#contadorMovil"); if (cm) cm.textContent = n;
    const vacia = cesta.length === 0;
    $("#cestaVacia").hidden = !vacia;
    $("#cestaForm").hidden = vacia;
    $("#cestaPie").hidden = vacia;
    $("#cestaLista").innerHTML = cesta.map((it, i) => `<li class="item" style="--col:${esc(it.color)};--tin:${esc(it.tinta)}">
      <div class="item-cab"><h3>${esc(it.nombre)}</h3><b>${it.aConsultar ? "A consultar" : euros(it.precio * it.cant)}</b></div>
      ${it.det.length || it.extras.length ? `<p class="item-det">${[...it.det, ...it.extras].map(esc).join(" · ")}</p>` : ""}
      <div class="item-acc">
        <div class="cant"><button data-menos="${i}" aria-label="Quitar una">−</button><span>${it.cant}</span><button data-mas="${i}" aria-label="Añadir una">+</button></div>
        <button class="quitar" data-quitar="${i}">Quitar</button>
      </div></li>`).join("");
    const med = cesta.some((x) => x.aConsultar), tt = totalCesta();
    $("#cTotal").textContent = med ? (tt ? `${euros(tt)} + a medida` : "A confirmar") : euros(tt);
  }
  /* gildas: ventana que sale al añadir una tablita, antes de ir a la cestita */
  const gSel = {};
  function pintarGildas() {
    $("#gildasLista").innerHTML = (D.gildas || []).map((g) => {
      const n = gSel[g.id] || 0;
      return `<div class="gilda"><img src="${esc(g.foto)}" alt="" loading="lazy"><div class="gilda-txt"><b>${esc(g.nombre)}</b><span>${euros(g.precio)} la unidad</span></div>
        <div class="cant"><button type="button" data-gmenos="${esc(g.id)}" aria-label="Una gilda menos"${n ? "" : " disabled"}>−</button><span>${n}</span><button type="button" data-gmas="${esc(g.id)}" aria-label="Una gilda más">+</button></div></div>`;
    }).join("");
    const tot = (D.gildas || []).reduce((s, g) => s + (gSel[g.id] || 0) * g.precio, 0);
    $("#gpopSi").textContent = tot ? `Añadir ${euros(tot)} y ver mi cestita` : "Ver mi cestita";
  }
  function abrirGildas() {
    if (!D.gildas || !D.gildas.length) return abrirCesta();
    D.gildas.forEach((g) => (gSel[g.id] = 0));
    pintarGildas(); $("#gpop").hidden = false; document.body.classList.add("sin-scroll");
  }
  function cerrarGildas(anadir) {
    if (anadir) D.gildas.forEach((g) => {
      const n = gSel[g.id] || 0; if (!n) return;
      const i = cesta.findIndex((x) => x.id === g.id);
      if (i >= 0) cesta[i].cant += n;
      else cesta.push({ id: g.id, nombre: g.nombre, color: "#6E6C26", tinta: "#F9F2DE", det: [], extras: [], precio: g.precio, cant: n });
    });
    $("#gpop").hidden = true; document.body.classList.remove("sin-scroll");
    guardar(); pintarCesta(); abrirCesta();
  }
  $("#gpop").addEventListener("click", (e) => {
    const b = e.target.closest("[data-gmas],[data-gmenos]");
    if (b) { const id = b.dataset.gmas || b.dataset.gmenos; gSel[id] = Math.max(0, (gSel[id] || 0) + (b.dataset.gmas ? 1 : -1)); pintarGildas(); return; }
    if (e.target.closest("[data-gpop-no]") || e.target === e.currentTarget) cerrarGildas(false);
  });
  $("#gpopSi").addEventListener("click", () => cerrarGildas(true));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#gpop").hidden) cerrarGildas(false); });
  $("#cestaLista").addEventListener("click", (e) => {
    const t = e.target;
    if (t.dataset.mas) cesta[+t.dataset.mas].cant++;
    else if (t.dataset.menos) { const it = cesta[+t.dataset.menos]; it.cant > 1 ? it.cant-- : cesta.splice(+t.dataset.menos, 1); }
    else if (t.dataset.quitar) cesta.splice(+t.dataset.quitar, 1);
    else return;
    guardar(); pintarCesta();
  });

  /* fecha mínima de recogida: mañana; domingos no */
  const cDia = $("#cDia");
  const manana = new Date(); manana.setDate(manana.getDate() + 1);
  if (manana.getDay() === 0) manana.setDate(manana.getDate() + 1);
  cDia.min = `${manana.getFullYear()}-${String(manana.getMonth() + 1).padStart(2, "0")}-${String(manana.getDate()).padStart(2, "0")}`;

  /* ---------- enviar pedido ---------- */

  function fechaBonita(v) {
    const [y, m, d] = v.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
  }

  $("#enviarPedido").addEventListener("click", () => {
    const err = $("#cError");
    const nombre = $("#cNombre").value.trim();
    const dia = cDia.value;
    err.textContent = "";
    if (!nombre) { err.textContent = "Necesitamos tu nombre para preparar el pedido."; $("#cNombre").focus(); return; }
    if (!dia) { err.textContent = "Elige el día de recogida."; cDia.focus(); return; }
    if (dia < cDia.min) { err.textContent = "Las cajitas se recogen como pronto mañana: necesitamos un día para prepararla."; cDia.focus(); return; }
    const [y, m, d] = dia.split("-").map(Number);
    if (new Date(y, m - 1, d).getDay() === 0) { err.textContent = "Los domingos el mercado está cerrado. Elige de lunes a sábado."; cDia.focus(); return; }
    if (!$("#cAcepto").checked) { err.textContent = "Tienes que aceptar las condiciones de venta."; return; }

    const total = euros(totalCesta());
    const bloques = cesta.map((it) => {
      let t = `*${it.cant > 1 ? it.cant + " × " : ""}${it.nombre.toUpperCase()}* (${it.aConsultar ? "precio a confirmar" : euros(it.precio * it.cant)})`;
      if (it.det.length) t += `\n` + it.det.map((x) => `- ${x}`).join("\n");
      if (it.extras.length) t += `\nExtras:\n` + it.extras.map((x) => `- ${x.replace(/ \+([\d,]+€)$/, it.cant > 1 ? " (+$1 c/u)" : " (+$1)")}`).join("\n");
      return t;
    }).join("\n\n");
    const para = $("#cPara").value.trim();
    const concepto = `${nombre} ${d}/${m}`;  /* nombre + día de recogida, fácil de reconocer en el Bizum */
    const msg = `¡Hola! Soy ${nombre}, he hecho este pedido en La Mesita:\n\n${bloques}\n\n` +
      `*Total: ${cesta.some((x) => x.aConsultar) ? (totalCesta() ? `${total} + tablita a medida (precio a confirmar)` : "a confirmar") : total}*\n` +
      `Recogida: ${fechaBonita(dia)}, en el puesto (Mercado de Jesús)` +
      (para ? `\nEs para: ${para}` : "") +
      `

¡Muchas gracias!`;
    const url = "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(msg);

    $("#okTotal").textContent = total;
    $("#okBizum").textContent = A.bizum;
    $("#okConcepto").textContent = concepto;
    $("#okEnlace").href = url;
    $(".cesta-scroll", panel).hidden = true;
    $("#cestaPie").hidden = true;
    $("#cestaOk").hidden = false;
    cesta = []; guardar();
    $("#contador").textContent = "0";
    if ($("#burbuja")) $("#burbuja").hidden = true;
    const w = window.open(url, "_blank", "noopener");
    if (!w) { /* si el navegador bloquea la ventana, queda el enlace "pulsa aquí" */ }
  });

  $("#copiarBizum").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(A.bizum.replace(/\s/g, "")); e.target.textContent = "¡Copiado!"; }
    catch (_) { e.target.textContent = A.bizum; }
  });
  $("#nuevoPedido").addEventListener("click", () => {
    $("#cestaOk").hidden = true;
    $(".cesta-scroll", panel).hidden = false;
    $("#cestaForm").reset();
    pintarCesta();
    cerrarCesta();
  });

  pintarCesta();
}


/* ---------- movimiento ---------- */
{
  document.documentElement.classList.remove("sin-js");
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

  /* el fondo toma el color de la sección del centro de la pantalla */
  const obsTema = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) document.body.dataset.tema = e.target.dataset.tema; });
  }, { rootMargin: "-50% 0px -50% 0px" });
  document.querySelectorAll("section[data-tema], footer[data-tema]").forEach((s) => obsTema.observe(s));

  const obsVer = new IntersectionObserver((ents) => {
    ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); obsVer.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".aparece").forEach((el) => quieto ? el.classList.add("visto") : obsVer.observe(el));

  const moviles = [...document.querySelectorAll("[data-vel]")];
  const tabla = document.querySelector(".tabla");
  const lineas = [...document.querySelectorAll(".ln")];
  const mosaico = document.querySelector(".mosaico");
  const teselas = [...document.querySelectorAll(".tesela")];
  const cartel = document.getElementById("cartel");
  const cortina = document.getElementById("cortina");
  const filas = [...document.querySelectorAll(".fila")];
  const fichas = [...document.querySelectorAll(".ficha")];
  const b4 = document.querySelector(".b4-pista");
  const b4p = [...document.querySelectorAll(".b4-prod")];
  const b4b = document.getElementById("b4Bolsa");
  const b4f = document.getElementById("b4Frase");
  const b4t = document.querySelector(".b4-tit");
  const amp = [-1, 1, -0.75, 0.85, -1, 0.9];

  let pendiente = false;
  function pintar() {
    pendiente = false;
    if (quieto) return;
    const vh = innerHeight, movil = innerWidth < 640;

    moviles.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) return;
      const d = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.vel) * (movil ? 0.6 : 1);
      el.style.translate = `0 ${d.toFixed(1)}px`;
    });
    /* portada: la tabla gira, el anillo va al revés y las líneas se abren */
    if (scrollY < vh * 1.5) {
      const h = scrollY / vh;
      if (tabla) tabla.style.rotate = (h * 70).toFixed(2) + "deg";
      lineas.forEach((l) => { l.style.translate = `${(parseFloat(l.dataset.lado) * h * (movil ? 18 : 14)).toFixed(2)}vw 0`; });
    }

    /* mosaico: las texturas llegan, sube el cartel y al final el azul sube como un telón */
    if (mosaico) {
      const r = mosaico.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      /* entrada suave: cada foto aparece con un fundido, una detrás de otra */
      const orden = [0, 4, 2, 5, 1, 3];
      const movil = innerWidth <= 900;
      teselas.forEach((t, i) => {
        if (movil) { t.style.opacity = "1"; t.style.transform = "none"; return; }
        const pr = -r.top / (r.height - vh);
        const k = clamp((pr + 0.62 - orden[i] * 0.05) / 0.2);
        const e = k * k * (3 - 2 * k);
        t.style.opacity = e.toFixed(3);
        t.style.transform = `scale(${(1.06 - e * 0.06).toFixed(3)})`;
      });
      const q = clamp((p - 0.26) / 0.24);
      const eq = 1 - Math.pow(1 - q, 3);
      const sale = clamp((p - 0.62) / 0.2);
      const es = sale * sale * (3 - 2 * sale);
      cartel.style.transform = `translateY(${((1 - eq) * 110).toFixed(1)}vh)`;
      cartel.style.opacity = "1";
    }

    /* fichas: la que queda debajo se encoge y oscurece un poco */
    for (let i = 0; i < fichas.length - 1; i++) {
      const f = fichas[i], sig = fichas[i + 1];
      const topF = parseFloat(getComputedStyle(f).top) || 0;
      const d = sig.getBoundingClientRect().top - topF;
      const k = clamp(1 - d / (f.offsetHeight || vh));
      f.style.transform = `scale(${(1 - k * 0.06).toFixed(4)})`;
      const s = f.querySelector(".ficha-sombra"); if (s) s.style.opacity = (k * 0.35).toFixed(3);
    }

    /* la bolsita: los productos caen dentro de la bolsa al bajar */
    if (b4) {
      const r = b4.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      const esc = b4.querySelector(".b4-escena").getBoundingClientRect();
      const bb = b4b.getBoundingClientRect();
      const bx = bb.left + bb.width / 2 - esc.left, by = bb.top + bb.height * 0.18 - esc.top;
      let dentro = 0;
      b4p.forEach((el, i) => {
        const k = clamp((p - 0.06 - i * 0.085) / 0.16);
        const e = k * k * (3 - 2 * k);
        const sx = esc.width * parseFloat(el.dataset.x) / 100 + el.offsetWidth / 2;
        const sy = esc.height * parseFloat(el.dataset.y) / 100 + el.offsetHeight / 2;
        const dx = (bx - sx) * e, dy = (by - sy) * e - Math.sin(Math.PI * e) * esc.height * 0.12;
        el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(${(1 - e * 0.75).toFixed(3)}) rotate(${(e * 40).toFixed(1)}deg)`;
        el.style.opacity = e > 0.9 ? ((1 - e) * 10).toFixed(2) : "1";
        el.style.zIndex = e > 0.55 ? "1" : "4";
        if (k >= 1) dentro++;
      });
      const salto = b4p.some((el, i) => { const k = (p - 0.06 - i * 0.085) / 0.16; return k > 0.85 && k < 1.15; });
      b4b.style.transform = salto ? "scale(1.04) rotate(-2deg)" : "";
      const f = clamp((p - 0.78) / 0.12);
      b4f.style.opacity = f.toFixed(2);
      b4f.style.transform = `translateY(${((1 - f) * 20).toFixed(1)}px) rotate(-4deg)`;
      b4t.style.transform = `translateY(${(-p * 6).toFixed(2)}vh)`;
    }

    /* palabras gigantes que se deslizan */
    filas.forEach((f) => {
      const r = f.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2) / vh - 0.5;
      f.style.transform = `translateX(calc(-50% + ${(p * parseFloat(f.dataset.dir) * (movil ? 60 : 40)).toFixed(2)}vw))`;
    });
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(pintar); } };
  addEventListener("scroll", pedir, { passive: true });
  addEventListener("resize", pedir);
  pintar();
}
