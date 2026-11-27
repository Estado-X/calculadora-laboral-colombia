// Pruebas del resumen para negociar. Correr con: node --test pruebas/
const test = require("node:test");
const assert = require("node:assert/strict");
const C = require("../assets/calculo.js");
const R = require("../assets/resumen.js");

const P = C.PARAMETROS_2026;
const OP = { claseRiesgo: 1, retencion: true, exonerado: true };

function datos(mirada, s, h, anio = 2026) {
  const contrato = C.contratoLaboral(s, P, OP);
  const prestacion = C.prestacionServicios(h, P, OP);
  const equivalente = mirada === "empresa" ? C.honorarioMismoCosto(s, P, OP) : C.honorarioEquivalente(s, P, OP);
  return { mirada, anio, salario: s, honorario: h, claseRiesgo: 1, retencion: true, contrato, prestacion, equivalente };
}

test("Mirada de quien recibe la oferta: valores, lo que queda y la diferencia", () => {
  const d = datos("persona", 4000000, 4000000);
  const t = R.textoResumen(d);
  assert.match(t, /reglas de 2026/);
  assert.match(t, /salario de \$4\.000\.000 al mes/);
  assert.match(t, /honorario de \$4\.000\.000 al mes sin IVA/);
  assert.ok(t.includes(R.pesos(d.contrato.netoAnio)), "neto del contrato");
  assert.ok(t.includes(R.pesos(d.prestacion.netoAnio)), "neto de la prestación");
  const dif = d.prestacion.netoAnio - d.contrato.netoAnio;
  assert.ok(dif < 0);
  assert.ok(t.includes("Diferencia: −$"), "diferencia negativa con el signo menos");
  assert.ok(t.includes(R.pesos(d.equivalente)), "honorario equivalente");
  assert.match(t, /no una liquidación oficial/);
});

test("Mirada de quien contrata: costos al año", () => {
  const d = datos("empresa", 4000000, 4000000);
  const t = R.textoResumen(d);
  assert.ok(t.includes(R.pesos(d.contrato.costoAnio)));
  assert.ok(t.includes(R.pesos(d.prestacion.costoAnio)));
  assert.match(t, /de costo al año con prestación de servicios/);
});

test("El enlace lleva la mirada y los valores, y el año solo si no es 2026", () => {
  assert.equal(R.enlace(datos("persona", 3000000, 4500000)),
    "https://estado-x.github.io/calculadora-laboral-colombia/#mirada=persona&salario=3000000&honorario=4500000");
  assert.match(R.enlace(datos("persona", 3000000, 4500000, 2027)), /&anio=2027$/);
});

test("El resumen es corto (cabe en un mensaje) y no lleva datos de la persona", () => {
  const t = R.textoResumen(datos("persona", 4000000, 4000000));
  assert.ok(t.length < 1200, `largo: ${t.length}`);
  assert.ok(!/@/.test(t), "sin correos");
});
