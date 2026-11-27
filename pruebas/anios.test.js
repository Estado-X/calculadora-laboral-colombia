// Pruebas de los valores por año. Correr con: node --test pruebas/
// Cuando se carguen los valores de un año nuevo, estas pruebas lo revisan solas.
const test = require("node:test");
const assert = require("node:assert/strict");
const C = require("../assets/calculo.js");

const OP = { claseRiesgo: 1, retencion: true, exonerado: true };

test("Hay un año por defecto con todos sus valores publicados", () => {
  const p = C.parametrosDelAnio(C.ANIO_POR_DEFECTO);
  assert.ok(p, "el año por defecto existe");
  assert.deepEqual(C.pendientes(p), []);
});

test("Cada año de la tabla tiene su número y una norma por cada valor cargado", () => {
  for (const anio of C.ANIOS) {
    const p = C.parametrosDelAnio(anio);
    assert.equal(p.anio, anio);
    for (const k of C.CAMPOS_DEL_ANIO) {
      if (p[k] !== null) {
        assert.ok(Number.isInteger(p[k]) && p[k] > 0, `${anio} ${k} es un entero positivo`);
        assert.ok(p.fuentes && typeof p.fuentes[k] === "string" && p.fuentes[k].length > 5, `${anio} ${k} lleva su norma`);
      } else {
        assert.equal(p.fuentes[k], null, `${anio} ${k}: sin valor no hay norma`);
      }
    }
  }
});

test("2027 queda pendiente mientras no salgan el decreto y la resolución", () => {
  const p = C.parametrosDelAnio(2027);
  assert.ok(p);
  // Si esta prueba falla porque ya se cargaron los valores de 2027, bórrala: cumplió su tarea.
  assert.deepEqual(C.pendientes(p), ["smmlv", "auxilioTransporte", "uvt"]);
});

test("Un año que no está en la tabla no existe y tiene todo pendiente", () => {
  assert.equal(C.parametrosDelAnio(1999), null);
  assert.deepEqual(C.pendientes(null), ["smmlv", "auxilioTransporte", "uvt"]);
});

test("Los valores suben o se mantienen de un año completo al siguiente", () => {
  const completos = C.ANIOS.map(C.parametrosDelAnio).filter((p) => C.pendientes(p).length === 0);
  for (let i = 1; i < completos.length; i++) {
    for (const k of C.CAMPOS_DEL_ANIO) {
      assert.ok(completos[i][k] >= completos[i - 1][k], `${k} de ${completos[i].anio} no baja`);
    }
  }
});

test("Las reglas de fondo se cumplen con los valores de cada año completo", () => {
  for (const anio of C.ANIOS) {
    const P = C.parametrosDelAnio(anio);
    if (C.pendientes(P).length) continue;
    // Con un salario mínimo hay auxilio y no hay retención
    const m = C.contratoLaboral(P.smmlv, P, OP);
    assert.equal(m.auxilio, P.auxilioTransporte, `${anio}: auxilio con un mínimo`);
    assert.equal(m.retencion, 0, `${anio}: sin retención con un mínimo`);
    // El independiente nunca cotiza por debajo de un mínimo ni por encima de 25
    assert.equal(C.prestacionServicios(P.smmlv, P, OP).ibc, P.smmlv);
    assert.equal(C.prestacionServicios(100 * P.smmlv, P, OP).ibc, 25 * P.smmlv);
    // La equivalencia iguala el neto (a mil pesos por mes)
    const s = 3 * P.smmlv;
    const h = C.honorarioEquivalente(s, P, OP);
    const a = C.contratoLaboral(s, P, OP).netoAnio;
    const b = C.prestacionServicios(h, P, OP).netoAnio;
    assert.ok(Math.abs(a - b) < 12 * 1000, `${anio}: ${a} vs ${b}`);
  }
});

test("El motor da lo mismo con valores escritos a mano que con la tabla", () => {
  // Así funciona 2027 mientras tanto: la persona escribe los valores en «Ajustes».
  const P = C.parametrosDelAnio(2026);
  const aMano = { anio: 2027, smmlv: P.smmlv, auxilioTransporte: P.auxilioTransporte, uvt: P.uvt };
  assert.equal(C.contratoLaboral(4000000, aMano, OP).netoAnio, C.contratoLaboral(4000000, P, OP).netoAnio);
  assert.equal(C.prestacionServicios(4000000, aMano, OP).netoAnio, C.prestacionServicios(4000000, P, OP).netoAnio);
});
