/* Calculadora laboral Colombia · interfaz.
   Usa window.Calculo (assets/calculo.js), window.Senales (assets/senales.js) y window.Resumen (assets/resumen.js). */
(function () {
  "use strict";
  const C = window.Calculo;
  const S = window.Senales;
  const R = window.Resumen;
  const $ = (id) => document.getElementById(id);

  // ---------- Formato colombiano ----------
  function miles(n) {
    const s = String(Math.round(Math.abs(n)));
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  const pesos = (n) => (n < 0 ? "−$" : "$") + miles(n);
  const pct = (x, dec = 1) => (x * 100).toFixed(dec).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "").replace(".", ",") + " %";
  const leer = (el) => {
    const d = String(el.value || "").replace(/[^\d]/g, "");
    return d ? parseInt(d, 10) : 0;
  };
  const escribir = (el, n) => { el.value = n ? miles(n) : ""; };

  // ---------- Estado ----------
  let mirada = "persona";
  let anio = C.ANIO_POR_DEFECTO;
  let P0 = C.parametrosDelAnio(anio);
  let ultimo = null; // la última cuenta completa, para el resumen

  // Valores del año: lo escrito en «Ajustes» o, si está vacío, lo publicado (null si aún no sale).
  function parametros() {
    return {
      anio: P0.anio,
      smmlv: leer($("p-smmlv")) || P0.smmlv,
      auxilioTransporte: leer($("p-aux")) || P0.auxilioTransporte,
      uvt: leer($("p-uvt")) || P0.uvt,
    };
  }
  const faltantes = (p) => C.CAMPOS_DEL_ANIO.filter((k) => p[k] == null);
  function opciones() {
    return {
      claseRiesgo: parseInt($("riesgo").value, 10),
      retencion: $("retencion").checked,
      exonerado: $("exonerado").checked,
    };
  }

  // ---------- Piezas de la vista ----------
  function fila(texto, valor, { sub = "", signo = "+", clase = "" } = {}) {
    const cl = clase || (signo === "−" ? "menos" : "");
    const v = signo === "−" && Math.round(valor) !== 0 ? "−" + pesos(valor) : pesos(valor);
    return `<tr class="${cl}"><td>${texto}${sub ? `<span class="sub">${sub}</span>` : ""}</td><td class="n">${v}</td></tr>`;
  }
  function extras(items) {
    return items.filter(Boolean).map(([tipo, t]) => `<li class="${tipo}">${t}</li>`).join("");
  }
  function barra(nombre, segmentos, max) {
    const partes = segmentos.map(([v, color, etq]) =>
      `<i style="width:${Math.max(0, (v / max) * 100).toFixed(2)}%;background:${color}" title="${etq}: ${pesos(v)}"></i>`).join("");
    return `<div class="barra"><span class="barra__nombre">${nombre}</span><div class="barra__pista">${partes}</div></div>`;
  }
  const COL = { oliva: "#73704f", cobre: "#c98f63", vino: "#603338" };
  function leyenda(items) {
    return `<div class="leyenda">${items.map(([c, t]) => `<span><b style="background:${c}"></b>${t}</span>`).join("")}</div>`;
  }

  // ---------- Render ----------
  function render() {
    const p = parametros();
    const op = opciones();
    const s = leer($("salario"));
    const h = leer($("honorario"));
    document.querySelectorAll("[data-anio]").forEach((e) => (e.textContent = p.anio));
    ponerEnlace(s, h);
    $("resumen-texto").hidden = true;
    $("estado-copia").textContent = "";

    const faltan = faltantes(p);
    if (faltan.length) {
      const nombres = { smmlv: "el salario mínimo", auxilioTransporte: "el auxilio de transporte", uvt: "la UVT" };
      const lista = faltan.map((k) => nombres[k]);
      const texto = lista.length > 1 ? lista.slice(0, -1).join(", ") + " y " + lista[lista.length - 1] : lista[0];
      limpiar(`Faltan los valores de ${p.anio}`, `Todavía no están publicados ${texto} de ${p.anio}. Escríbelos en «Ajustes y valores del año» cuando salgan, o usa las reglas de ${C.ANIO_POR_DEFECTO}.`);
      ponerBarra("Faltan valores", `Los de ${p.anio} aún no están publicados`, "Escribirlos");
      return;
    }
    if (!s || !h) {
      limpiar("…", "Escribe el salario y el honorario para hacer la cuenta.");
      ponerBarra("…", "Escribe los dos valores", "Ir a los valores");
      return;
    }
    const c = C.contratoLaboral(s, p, op);
    const ps = C.prestacionServicios(h, p, op);

    // Ayudas de los campos
    const aS = $("ayuda-salario");
    aS.classList.toggle("alerta", c.bajoMinimo);
    aS.textContent = c.bajoMinimo
      ? `Es menos que el salario mínimo (${pesos(p.smmlv)}). Un contrato laboral de tiempo completo no puede pagar menos.`
      : c.conAuxilio ? `Con auxilio de transporte de ${pesos(c.auxilio)} al mes.` : "Sin auxilio de transporte (más de dos mínimos).";
    $("ayuda-honorario").textContent = ps.ibcEnMinimo
      ? `Cotiza sobre un salario mínimo (${pesos(p.smmlv)}), porque el 40 % es menor.`
      : `Cotiza sobre ${pesos(ps.ibc)} al mes (el 40 %).`;

    const persona = mirada === "persona";
    if (persona) renderPersona(c, ps, s, h, p, op);
    else renderEmpresa(c, ps, s, h, p, op);

    const dif = persona ? ps.netoAnio - c.netoAnio : ps.costoAnio - c.costoAnio;
    ponerBarra(corto(dif), persona ? "al año con prestación de servicios" : "de costo al año con prestación de servicios");
    ultimo = {
      mirada, anio: p.anio, salario: s, honorario: h, claseRiesgo: op.claseRiesgo, retencion: op.retencion,
      contrato: c, prestacion: ps, equivalente: parseInt($("equivalente").dataset.valor || "0", 10),
      exonerado: op.exonerado,
      valoresAMano: C.CAMPOS_DEL_ANIO.some((k) => p[k] !== P0[k]) ? { smmlv: p.smmlv, auxilioTransporte: p.auxilioTransporte, uvt: p.uvt } : null,
    };
  }

  // Deja la vista sin cuenta (faltan valores) con un mensaje en el veredicto.
  function limpiar(cifra, texto) {
    ultimo = null;
    $("v-etq").textContent = mirada === "persona" ? "Diferencia al año en tu bolsillo" : "Diferencia de costo al año";
    ["ayuda-salario", "ayuda-honorario"].forEach((id) => { $(id).textContent = ""; $(id).classList.remove("alerta"); });
    $("v-cifra").textContent = cifra;
    $("v-per").textContent = "";
    $("v-texto").textContent = texto;
    ["barras", "c-tabla", "p-tabla", "c-extras", "p-extras", "equiv-texto", "c-mes", "p-mes", "c-total-etq", "p-total-etq"].forEach((id) => ($(id).innerHTML = ""));
    $("c-total").textContent = "…";
    $("p-total").textContent = "…";
    $("equivalente").dataset.valor = "";
  }

  // El enlace para compartir guarda la mirada, los dos valores y el año.
  // Si la página se abrió con un ancla a una sección (por ejemplo #senales), no se toca hasta que la persona use la calculadora.
  let respetarAncla = /^#[\w-]+$/.test(location.hash) && !/(mirada|salario|honorario|anio)=/.test(location.hash);
  function ponerEnlace(s, h) {
    if (respetarAncla) return;
    try { history.replaceState(null, "", `#mirada=${mirada}&salario=${s}&honorario=${h}&anio=${anio}`); } catch (e) { /* sin efecto */ }
  }
  ["input", "change", "click"].forEach((t) => document.querySelector("main").addEventListener(t, (ev) => {
    if (ev.target.closest("#valores, .mirada")) respetarAncla = false;
  }, true));
  document.querySelector(".mirada").addEventListener("click", () => { respetarAncla = false; }, true);

  // Cifra corta para la barra del celular: «−$10,7 millones».
  function corto(n) {
    const signo = n < 0 ? "−" : "+";
    const a = Math.abs(n);
    if (a < 1e6) return signo + pesos(a);
    return `${signo}$${(a / 1e6).toFixed(1).replace(".", ",").replace(/,0$/, "")} millones`;
  }

  function renderPersona(c, ps, s, h, p, op) {
    const dif = ps.netoAnio - c.netoAnio;
    const rel = c.netoAnio ? Math.abs(dif) / c.netoAnio : 0;
    $("v-etq").textContent = "Diferencia al año en tu bolsillo";
    $("v-cifra").textContent = (dif < 0 ? "−" : "+") + pesos(Math.abs(dif)).replace("−", "");
    $("v-per").textContent = `unos ${pesos(Math.abs(dif) / 12)} ${dif < 0 ? "menos" : "más"} al mes`;
    $("v-texto").innerHTML = Math.abs(dif) < 12000
      ? "Las dos opciones te dejan prácticamente lo mismo al año."
      : `Con prestación de servicios te quedan <strong>${pesos(Math.abs(dif))} ${dif < 0 ? "menos" : "más"}</strong> al año que con el contrato laboral${rel <= 1 ? ` (${pct(rel, 0)} ${dif < 0 ? "menos" : "más"})` : ""}.` + (ps.netoAnio <= 0 ? " Con este honorario, los aportes se comen todo el ingreso." : "");

    $("ayuda-comparacion").textContent = "Lo que recibes en el año y lo que se descuenta. Las cesantías cuentan como tuyas aunque van a un fondo; el ahorro para pensión se muestra aparte.";

    // Barras
    const max = Math.max(c.ingresosAnio, ps.ingresosAnio);
    const apC = 12 * c.trabajador.aportesMes, apP = 12 * ps.aportes.mes;
    $("barras").innerHTML =
      barra("Contrato laboral", [[c.netoAnio, COL.oliva, "Te queda"], [apC, COL.cobre, "Aportes"], [c.retencion, COL.vino, "Retención"]], max) +
      barra("Prestación de servicios", [[ps.netoAnio, COL.oliva, "Te queda"], [apP, COL.cobre, "Aportes"], [ps.retencion, COL.vino, "Retención"]], max) +
      leyenda([[COL.oliva, "Te queda"], [COL.cobre, "Aportes a salud, pensión y ARL"], [COL.vino, "Retención en la fuente"]]);

    // Contrato laboral
    $("c-total").textContent = pesos(c.netoAnio);
    $("c-total-etq").textContent = "te quedan al año";
    $("c-mes").textContent = `Unos ${pesos(c.netoAnio / 12)} al mes en promedio`;
    $("c-tabla").innerHTML =
      fila("Salario", 12 * s, { sub: `12 meses de ${pesos(s)}` }) +
      (c.auxilio ? fila("Auxilio de transporte", 12 * c.auxilio, { sub: `12 meses de ${pesos(c.auxilio)}` }) : "") +
      fila("Prima de servicios", c.prestaciones.prima, { sub: "Un mes al año, en junio y diciembre" }) +
      fila("Cesantías", c.prestaciones.cesantias, { sub: "Un mes al año; van a tu fondo de cesantías" }) +
      fila("Intereses sobre cesantías", c.prestaciones.intereses, { sub: "12 % al año, se pagan en enero" }) +
      fila("Salud", 12 * c.trabajador.salud, { sub: "4 % del salario", signo: "−" }) +
      fila("Pensión", 12 * c.trabajador.pension, { sub: "4 % del salario", signo: "−" }) +
      (c.trabajador.solidaridad ? fila("Fondo de Solidaridad Pensional", 12 * c.trabajador.solidaridad, { sub: pct(c.tasaSolidaridad), signo: "−" }) : "") +
      (op.retencion ? fila("Retención en la fuente", c.retencion, { sub: c.retencion ? "La descuenta el empleador" : "Con este salario no hay retención", signo: "−" }) : "") +
      fila("Te queda al año", c.netoAnio, { clase: "total" });
    $("c-extras").innerHTML = extras([
      ["bien", "15 días hábiles de vacaciones pagadas al año."],
      ["bien", `Quien te contrata paga tu salud, tu ARL y el 12 % de tu pensión. Tu ahorro para pensión es de ${pesos(c.ahorroPensionAnio)} al año.`],
      c.salarioIntegralPosible && ["ojo", "Con este salario se puede pactar salario integral, que no está en esta cuenta."],
    ]);

    // Prestación de servicios
    $("p-total").textContent = pesos(ps.netoAnio);
    $("p-total-etq").textContent = "te quedan al año";
    $("p-mes").textContent = `Unos ${pesos(ps.netoAnio / 12)} al mes en promedio`;
    $("p-tabla").innerHTML =
      fila("Honorarios", 12 * h, { sub: `12 meses de ${pesos(h)}` }) +
      fila("Salud", 12 * ps.aportes.salud, { sub: `12,5 % sobre ${pesos(ps.ibc)}`, signo: "−" }) +
      fila("Pensión", 12 * ps.aportes.pension, { sub: `16 % sobre ${pesos(ps.ibc)}`, signo: "−" }) +
      (ps.aportes.solidaridad ? fila("Fondo de Solidaridad Pensional", 12 * ps.aportes.solidaridad, { sub: pct(ps.tasaSolidaridad), signo: "−" }) : "") +
      (ps.aportes.arlPagaContratista ? fila("Riesgos laborales (ARL)", 12 * ps.aportes.arl, { sub: `Clase ${op.claseRiesgo}: ${pct(C.ARL[op.claseRiesgo], 3)}`, signo: "−" }) : "") +
      (op.retencion ? fila("Retención en la fuente", ps.retencion, { sub: ps.retencion ? "La descuenta quien te paga" : "Con este honorario no hay retención", signo: "−" }) : "") +
      fila("Te queda al año", ps.netoAnio, { clase: "total" });
    $("p-extras").innerHTML = extras([
      ["ojo", "Sin prima, cesantías ni vacaciones pagadas: si descansas, no facturas."],
      ["ojo", `Tú pagas toda la salud y la pensión en la planilla PILA, mes vencido. Tu ahorro para pensión es de ${pesos(ps.ahorroPensionAnio)} al año.`],
      !ps.aportes.arlPagaContratista && ["bien", "En riesgo IV o V, la ARL la paga quien contrata."],
    ]);

    // Equivalencia
    const heq = C.honorarioEquivalente(s, p, op);
    const seq = C.salarioEquivalente(h, p, op);
    $("equiv-texto").innerHTML =
      `Para que la prestación de servicios te deje lo mismo que un salario de ${pesos(s)}, el honorario debe ser de al menos <strong>${pesos(heq)} al mes</strong>, un ${pct(heq / s - 1, 0)} más. ` +
      (seq > 0 && !C.contratoLaboral(seq, p, op).bajoMinimo
        ? `Visto al revés, un honorario de ${pesos(h)} te deja lo mismo que un salario de <strong>${pesos(seq)}</strong>.`
        : `Visto al revés, un honorario de ${pesos(h)} deja menos que cualquier contrato laboral de tiempo completo con salario mínimo.`);
    $("equivalente").textContent = "Poner el honorario equivalente";
    $("equivalente").dataset.valor = heq;
  }

  function renderEmpresa(c, ps, s, h, p, op) {
    const dif = ps.costoAnio - c.costoAnio;
    const rel = c.costoAnio ? Math.abs(dif) / c.costoAnio : 0;
    $("v-etq").textContent = "Diferencia de costo al año";
    $("v-cifra").textContent = (dif < 0 ? "−" : "+") + pesos(Math.abs(dif)).replace("−", "");
    $("v-per").textContent = `unos ${pesos(Math.abs(dif) / 12)} ${dif < 0 ? "menos" : "más"} al mes`;
    $("v-texto").innerHTML = Math.abs(dif) < 12000
      ? "Las dos opciones cuestan prácticamente lo mismo al año."
      : `La prestación de servicios te cuesta <strong>${pesos(Math.abs(dif))} ${dif < 0 ? "menos" : "más"}</strong> al año que el contrato laboral (${pct(rel, 0)} ${dif < 0 ? "menos" : "más"}).`;

    $("ayuda-comparacion").textContent = "Lo que paga en el año quien contrata, con prestaciones, aportes y parafiscales.";

    const e = c.empleador;
    const directoC = 12 * (s + c.auxilio);
    const prestC = c.prestaciones.prima + c.prestaciones.cesantias + c.prestaciones.intereses;
    const aportesC = 12 * e.aportesMes;
    const max = Math.max(c.costoAnio, ps.costoAnio);
    $("barras").innerHTML =
      barra("Contrato laboral", [[directoC, COL.oliva, "Pago mensual"], [prestC, COL.cobre, "Prestaciones"], [aportesC, COL.vino, "Aportes"]], max) +
      barra("Prestación de servicios", [[12 * h, COL.oliva, "Pago mensual"], [ps.costoAnio - 12 * h, COL.vino, "Aportes"]], max) +
      leyenda([[COL.oliva, "Salario o honorarios"], [COL.cobre, "Prestaciones sociales"], [COL.vino, "Aportes y parafiscales"]]);

    $("c-total").textContent = pesos(c.costoAnio);
    $("c-total-etq").textContent = "cuesta al año";
    $("c-mes").textContent = `Unos ${pesos(c.costoAnio / 12)} al mes, ${pct(c.costoAnio / (12 * s) - 1, 0)} más que el salario`;
    $("c-tabla").innerHTML =
      fila("Salario", 12 * s, { sub: `12 meses de ${pesos(s)}` }) +
      (c.auxilio ? fila("Auxilio de transporte", 12 * c.auxilio) : "") +
      fila("Prima de servicios", c.prestaciones.prima) +
      fila("Cesantías", c.prestaciones.cesantias) +
      fila("Intereses sobre cesantías", c.prestaciones.intereses, { sub: "12 % al año" }) +
      fila("Salud", 12 * e.salud, { sub: e.exonerado ? "Exonerada (art. 114-1)" : "8,5 %" }) +
      fila("Pensión", 12 * e.pension, { sub: "12 %" }) +
      fila("Riesgos laborales (ARL)", 12 * e.arl, { sub: `Clase ${op.claseRiesgo}: ${pct(C.ARL[op.claseRiesgo], 3)}` }) +
      fila("Caja de compensación", 12 * e.caja, { sub: "4 %" }) +
      fila("ICBF y SENA", 12 * (e.icbf + e.sena), { sub: e.exonerado ? "Exonerados (art. 114-1)" : "3 % y 2 %" }) +
      fila("Cuesta al año", c.costoAnio, { clase: "total" });
    $("c-extras").innerHTML = extras([
      ["bien", "Los 12 salarios ya incluyen 15 días hábiles de vacaciones pagadas."],
      e.exonerado && ["bien", "Sin salud del empleador, ICBF ni SENA por la exoneración del art. 114-1."],
      c.bajoMinimo && ["ojo", "El salario es menor que el mínimo."],
    ]);

    $("p-total").textContent = pesos(ps.costoAnio);
    $("p-total-etq").textContent = "cuesta al año";
    $("p-mes").textContent = `Unos ${pesos(ps.costoAnio / 12)} al mes`;
    $("p-tabla").innerHTML =
      fila("Honorarios", 12 * h, { sub: `12 meses de ${pesos(h)}` }) +
      (!ps.aportes.arlPagaContratista ? fila("Riesgos laborales (ARL)", 12 * ps.aportes.arl, { sub: `Clase ${op.claseRiesgo}: la paga quien contrata` }) : "") +
      fila("Cuesta al año", ps.costoAnio, { clase: "total" });
    $("p-extras").innerHTML = extras([
      ["ojo", "Antes de cada pago debes verificar que el contratista pagó su salud, pensión y ARL."],
      ["ojo", "Si la relación tiene subordinación, horario y continuidad, la ley la trata como contrato laboral."],
    ]);

    const hc = C.honorarioMismoCosto(s, p, op);
    $("equiv-texto").innerHTML =
      `Lo que cuesta al año un contrato laboral con salario de ${pesos(s)} alcanza para un honorario de <strong>${pesos(hc)} al mes</strong>. ` +
      `Con ese honorario, el contratista recibiría lo mismo que con un salario de <strong>${pesos(C.salarioEquivalente(hc, p, op))}</strong>.`;
    $("equivalente").textContent = "Poner el honorario de igual costo";
    $("equivalente").dataset.valor = hc;
  }

  // ---------- Eventos ----------
  function ponerMirada(m) {
    mirada = m === "empresa" ? "empresa" : "persona";
    document.querySelectorAll(".mirada__op").forEach((b) => {
      const on = b.dataset.mirada === mirada;
      b.classList.toggle("activa", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    render();
    renderSenales();
  }
  document.querySelectorAll(".mirada__op").forEach((b) => b.addEventListener("click", () => ponerMirada(b.dataset.mirada)));
  document.querySelector(".mirada").addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowRight" || ev.key === "ArrowLeft" || ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      ponerMirada(mirada === "persona" ? "empresa" : "persona");
      document.querySelector(".mirada__op.activa").focus();
    }
  });

  const numericos = ["salario", "honorario", "p-smmlv", "p-aux", "p-uvt"];
  numericos.forEach((id) => {
    const el = $(id);
    el.addEventListener("input", () => {
      const pos = el.value.length - el.selectionStart;
      escribir(el, leer(el));
      const np = Math.max(0, el.value.length - pos);
      try { el.setSelectionRange(np, np); } catch (e) { /* sin efecto */ }
      render();
    });
  });
  ["riesgo", "retencion", "exonerado"].forEach((id) => $(id).addEventListener("change", render));

  $("igualar").addEventListener("click", () => { escribir($("honorario"), leer($("salario"))); render(); });
  $("equivalente").addEventListener("click", () => {
    const v = parseInt($("equivalente").dataset.valor || "0", 10);
    if (v) { escribir($("honorario"), v); render(); }
  });
  const CAMPOS = [["p-smmlv", "smmlv", "fuente-smmlv"], ["p-aux", "auxilioTransporte", "fuente-aux"], ["p-uvt", "uvt", "fuente-uvt"]];
  function restablecer() {
    CAMPOS.forEach(([id, k, f]) => {
      escribir($(id), P0[k] || 0);
      $(id).placeholder = P0[k] ? "" : "Pendiente";
      $(f).textContent = (P0.fuentes && P0.fuentes[k]) || (k === "uvt" ? "Pendiente de la resolución de la DIAN" : "Pendiente del decreto");
    });
    const pendiente = C.pendientes(P0).length > 0;
    $("nota-anio").textContent = P0.anio === 2026
      ? "Valores de 2026. El decreto del salario mínimo tiene demandas pendientes en el Consejo de Estado; si cambia, escribe aquí el valor nuevo."
      : pendiente
        ? `Los valores de ${P0.anio} aún no están publicados (revisado el 26 de noviembre de 2026): el salario mínimo y el auxilio de transporte se fijan por decreto, de costumbre a fin de diciembre, y la UVT por resolución de la DIAN. Cuando salgan, escríbelos aquí. La cuenta usa las reglas de hoy, sin la reforma pensional que rige desde el 1 de abril de 2027.`
        : `Valores de ${P0.anio}. Desde el 1 de abril de 2027 rige la reforma pensional (Ley 2381 de 2024), que esta cuenta todavía no incluye.`;
  }
  $("restablecer").addEventListener("click", () => { restablecer(); render(); });

  // ---------- Año de las reglas ----------
  function ponerAnio(a) {
    const nuevo = C.parametrosDelAnio(a) ? Number(a) : C.ANIO_POR_DEFECTO;
    anio = nuevo;
    P0 = C.parametrosDelAnio(anio);
    document.querySelectorAll(".anio__op").forEach((b) => {
      const on = Number(b.dataset.anioOp) === anio;
      b.classList.toggle("activa", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    restablecer();
    if (C.pendientes(P0).length) $("ajustes").open = true;
    render();
  }
  document.querySelectorAll(".anio__op").forEach((b) => b.addEventListener("click", () => {
    if (Number(b.dataset.anioOp) !== anio) ponerAnio(b.dataset.anioOp);
  }));
  document.querySelector(".anio").addEventListener("keydown", (ev) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(ev.key)) return;
    ev.preventDefault();
    const i = C.ANIOS.indexOf(anio);
    const paso = ev.key === "ArrowRight" || ev.key === "ArrowDown" ? 1 : -1;
    ponerAnio(C.ANIOS[(i + paso + C.ANIOS.length) % C.ANIOS.length]);
    document.querySelector(".anio__op.activa").focus();
  });

  // ---------- Barra del resultado en el celular ----------
  function ponerBarra(cifra, etq, ir = "Ver el detalle") {
    $("bf-cifra").textContent = cifra;
    $("bf-etq").textContent = etq;
    document.querySelector(".barra-fija__ir").textContent = ir;
    $("barra-fija-boton").setAttribute("aria-label", `${cifra} ${etq}. ${ir}`);
  }
  (function barraFija() {
    const barra = $("barra-fija");
    const angosta = window.matchMedia("(max-width: 640px)");
    if (!("IntersectionObserver" in window)) return;
    const visibles = new Set();
    const actualizar = () => {
      const mostrar = angosta.matches && !visibles.has("veredicto") && !visibles.has("pie") && !visibles.has("comparacion");
      barra.hidden = !mostrar;
      document.body.style.paddingBottom = mostrar ? `${barra.offsetHeight}px` : "";
    };
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => { if (e.isIntersecting) visibles.add(e.target.dataset.zona); else visibles.delete(e.target.dataset.zona); });
      actualizar();
    });
    const zonas = [[$("veredicto"), "veredicto"], [document.querySelector(".pie"), "pie"], [document.querySelector(".figura"), "comparacion"]];
    zonas.forEach(([el, z]) => { el.dataset.zona = z; obs.observe(el); });
    if (angosta.addEventListener) angosta.addEventListener("change", actualizar);
    $("barra-fija-boton").addEventListener("click", () => {
      const pendientes = faltantes(parametros()).length > 0;
      if (pendientes) $("ajustes").open = true;
      const destino = ultimo ? $("t-comparacion") : (pendientes ? $("ajustes") : $("valores"));
      destino.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      if (ultimo) destino.focus({ preventScroll: true });
    });
  })();

  // ---------- Llévate la cuenta ----------
  $("copiar-resumen").addEventListener("click", () => {
    const estado = $("estado-copia");
    const area = $("resumen-texto");
    if (!ultimo) { estado.textContent = "Primero completa los valores para tener una cuenta que copiar."; return; }
    const texto = R.textoResumen(ultimo);
    area.value = texto;
    const aMano = () => {
      area.hidden = false;
      area.focus();
      area.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      if (ok) { estado.textContent = "Resumen copiado. Pégalo en WhatsApp o en un correo."; return; }
      estado.textContent = "Tu navegador no dejó copiar solo: el resumen está seleccionado abajo, cópialo con el menú o con Ctrl+C.";
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(() => {
        area.hidden = false;
        estado.textContent = "Resumen copiado. Pégalo en WhatsApp o en un correo.";
      }, aMano);
    } else aMano();
  });
  $("imprimir").addEventListener("click", () => window.print());

  // ---------- ¿Es de verdad prestación de servicios? ----------
  const respuestas = {}; // solo en memoria: no se guarda ni se envía
  const OPCIONES = [["si", "Sí"], ["no", "No"], ["nose", "No sé"]];
  const enlaceFuente = (k) => `<a href="${S.FUENTES[k].url}" target="_blank" rel="noopener">${S.FUENTES[k].nombre}</a>`;

  function armarSenales() {
    $("senales-form").innerHTML = S.SENALES.map((s, i) => `
      <fieldset class="pregunta" data-id="${s.id}">
        <legend class="pregunta__texto"><span class="pregunta__num" aria-hidden="true">${i + 1}</span><span data-pregunta="${s.id}"></span></legend>
        <div class="pregunta__ops">${OPCIONES.map(([v, t]) =>
          `<label class="op"><input type="radio" name="s-${s.id}" value="${v}"><span>${t}</span></label>`).join("")}</div>
      </fieldset>`).join("");
    $("senales-fuentes").innerHTML = Object.keys(S.FUENTES).map((k) => `<li>${enlaceFuente(k)}</li>`).join("");
    $("senales-aviso").textContent = S.TEXTOS.aviso;
    $("senales-form").addEventListener("change", (ev) => {
      const m = /^s-(.+)$/.exec(ev.target.name || "");
      if (m) { respuestas[m[1]] = ev.target.value; renderSenales(); }
    });
    $("senales-form").addEventListener("submit", (ev) => ev.preventDefault());
    $("senales-borrar").addEventListener("click", () => {
      Object.keys(respuestas).forEach((k) => delete respuestas[k]);
      $("senales-form").reset();
      renderSenales();
    });
  }

  function renderSenales() {
    const m = mirada === "empresa" ? "empresa" : "persona";
    S.SENALES.forEach((s) => { document.querySelector(`[data-pregunta="${s.id}"]`).textContent = s[m]; });
    $("senales-intro").innerHTML = `${S.TEXTOS.intro[m]} <span class="fuente-corta">(${S.TEXTOS.intro.fuente})</span>`;
    const r = S.evaluar(respuestas);
    $("senales-nivel").textContent = S.textoNivel(r, m);
    $("senales-resultado").dataset.nivel = r.nivel;
    const pres = $("senales-presuncion");
    pres.hidden = !r.personal;
    pres.textContent = r.personal ? `${S.TEXTOS.presuncion.texto} (${S.TEXTOS.presuncion.fuente})` : "";
    $("senales-marcadas").innerHTML = r.si.map((id) => {
      const s = S.porId(id);
      return `<li><span class="marcada__senal">${s.senal}</span><span class="marcada__fuente">${s.fuente}</span></li>`;
    }).join("");
    $("senales-hacer").innerHTML = S.TEXTOS.queHacer[m].map((x) =>
      `<li>${x.texto}${x.fuente ? ` <span class="fuente-corta">(${x.fuente})</span>` : ""}</li>`).join("");
  }

  // ---------- Inicio (los valores pueden venir en el enlace) ----------
  function desdeEnlace() {
    const q = new URLSearchParams(location.hash.slice(1));
    if (q.get("salario")) escribir($("salario"), parseInt(q.get("salario"), 10) || 0);
    if (q.get("honorario")) escribir($("honorario"), parseInt(q.get("honorario"), 10) || 0);
    const a = parseInt(q.get("anio") || String(C.ANIO_POR_DEFECTO), 10);
    if (a !== anio || !iniciado) ponerAnio(a);
    iniciado = true;
    ponerMirada(q.get("mirada") || mirada);
  }
  let iniciado = false;
  armarSenales();
  restablecer();
  desdeEnlace();
  window.addEventListener("hashchange", desdeEnlace);
})();
