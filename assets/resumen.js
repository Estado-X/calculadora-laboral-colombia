/* Calculadora laboral Colombia · resumen para negociar.
   Arma un texto corto, listo para WhatsApp o correo, con la cuenta que está en pantalla.
   No usa la red: el texto se copia en el portapapeles de quien lo pide. */
(function (raiz) {
  "use strict";

  const PAGINA = "https://estado-x.github.io/calculadora-laboral-colombia/";

  function miles(n) {
    return String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  const pesos = (n) => (n < 0 ? "−$" : "$") + miles(n);
  const conSigno = (n) => (n < 0 ? "−" : "+") + "$" + miles(n);
  const ROMANO = { 1: "I", 2: "II", 3: "III", 4: "IV", 5: "V" };

  /* datos: {
       mirada: "persona" | "empresa", anio, salario, honorario, claseRiesgo, retencion (bool),
       contrato: resultado de Calculo.contratoLaboral, prestacion: resultado de Calculo.prestacionServicios,
       equivalente: honorario que iguala (neto en "persona", costo en "empresa"),
       exonerado (bool), valoresAMano: { smmlv, auxilioTransporte, uvt } o null
     } */
  function enlace(d) {
    return `${PAGINA}#mirada=${d.mirada}&salario=${d.salario}&honorario=${d.honorario}&anio=${d.anio}`;
  }

  function textoResumen(d) {
    const c = d.contrato, p = d.prestacion;
    const persona = d.mirada !== "empresa";
    const l = [];
    l.push(`Contrato laboral o prestación de servicios · reglas de ${d.anio}`);
    l.push(persona ? "Mirada: me ofrecen un trabajo (cuánto me queda al año)" : "Mirada: voy a contratar a alguien (cuánto cuesta al año)");
    l.push("");
    if (persona) {
      l.push(`Contrato laboral, salario de ${pesos(d.salario)} al mes: me quedan ${pesos(c.netoAnio)} al año (unos ${pesos(c.netoAnio / 12)} al mes).`);
      l.push(`Prestación de servicios, honorario de ${pesos(d.honorario)} al mes sin IVA: me quedan ${pesos(p.netoAnio)} al año (unos ${pesos(p.netoAnio / 12)} al mes).`);
      const dif = p.netoAnio - c.netoAnio;
      l.push(`Diferencia: ${conSigno(dif)} al año con prestación de servicios.`);
      if (d.equivalente) l.push(`Para que la prestación de servicios me deje lo mismo que ese salario, el honorario debe ser de al menos ${pesos(d.equivalente)} al mes.`);
    } else {
      l.push(`Contrato laboral, salario de ${pesos(d.salario)} al mes: cuesta ${pesos(c.costoAnio)} al año.`);
      l.push(`Prestación de servicios, honorario de ${pesos(d.honorario)} al mes sin IVA: cuesta ${pesos(p.costoAnio)} al año.`);
      const dif = p.costoAnio - c.costoAnio;
      l.push(`Diferencia: ${conSigno(dif)} de costo al año con prestación de servicios.`);
      if (d.equivalente) l.push(`Lo que cuesta ese contrato laboral alcanza para un honorario de ${pesos(d.equivalente)} al mes.`);
    }
    l.push("");
    l.push(`Incluye prima, cesantías e intereses, vacaciones, aportes a salud y pensión, Fondo de Solidaridad Pensional` +
      (persona ? "" : d.exonerado ? ", caja de compensación (con la exoneración de salud, ICBF y SENA del art. 114-1 del Estatuto Tributario)" : ", caja de compensación, ICBF y SENA") +
      `, riesgo laboral clase ${ROMANO[d.claseRiesgo] || d.claseRiesgo}` +
      (d.retencion ? " y retención en la fuente (art. 383 del Estatuto Tributario)." : ", sin retención en la fuente."));
    if (d.valoresAMano) {
      const v = d.valoresAMano;
      l.push(`Valores del año escritos a mano (no son los publicados): salario mínimo ${pesos(v.smmlv)}, auxilio de transporte ${pesos(v.auxilioTransporte)} y UVT ${pesos(v.uvt)}.`);
    }
    l.push("Es una guía para comparar, no una liquidación oficial ni asesoría legal o tributaria.");
    l.push(`Hecho con la calculadora abierta y gratis de Estado X: ${enlace(d)}`);
    return l.join("\n");
  }

  const API = { textoResumen, enlace, pesos, PAGINA };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else raiz.Resumen = API;
})(typeof window !== "undefined" ? window : globalThis);
