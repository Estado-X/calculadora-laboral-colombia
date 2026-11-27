// Pruebas de las señales de relación laboral. Correr con: node --test pruebas/
const test = require("node:test");
const assert = require("node:assert/strict");
const S = require("../assets/senales.js");

const todas = (v) => Object.fromEntries(S.SENALES.map((s) => [s.id, v]));

test("Ocho preguntas, ids únicos y una sola de base (la prestación personal)", () => {
  assert.equal(S.SENALES.length, 8);
  assert.equal(new Set(S.SENALES.map((s) => s.id)).size, 8);
  assert.deepEqual(S.SENALES.filter((s) => s.base).map((s) => s.id), ["personal"]);
});

test("Cada señal lleva pregunta en las dos miradas, frase y fuente con enlace oficial", () => {
  for (const s of S.SENALES) {
    assert.ok(s.persona.startsWith("¿") && s.persona.endsWith("?"), `${s.id}: pregunta de persona`);
    assert.ok(s.empresa.startsWith("¿") && s.empresa.endsWith("?"), `${s.id}: pregunta de empresa`);
    assert.ok(s.senal.length > 10, `${s.id}: frase de la señal`);
    assert.ok(s.fuente.length > 5, `${s.id}: fuente`);
    assert.ok(s.refs.length > 0, `${s.id}: al menos una referencia`);
    for (const r of s.refs) assert.ok(S.FUENTES[r], `${s.id}: la referencia ${r} existe`);
  }
});

test("Todas las fuentes enlazan a una página oficial", () => {
  const oficiales = ["secretariasenado.gov.co", "cortesuprema.gov.co", "corteconstitucional.gov.co", "mintrabajo.gov.co"];
  for (const [k, f] of Object.entries(S.FUENTES)) {
    assert.ok(oficiales.some((d) => new URL(f.url).hostname.endsWith(d)), `${k}: ${f.url}`);
  }
  // Y todas las referencias de los textos existen
  const refs = [...S.TEXTOS.intro.refs, ...S.TEXTOS.presuncion.refs,
    ...S.TEXTOS.queHacer.persona.flatMap((x) => x.refs), ...S.TEXTOS.queHacer.empresa.flatMap((x) => x.refs)];
  for (const r of refs) assert.ok(S.FUENTES[r], `referencia ${r}`);
});

test("Sin respuestas no hay nivel; todo en no da «ninguna»", () => {
  assert.equal(S.evaluar({}).nivel, "sin-respuestas");
  assert.equal(S.evaluar(undefined).nivel, "sin-respuestas");
  const r = S.evaluar(todas("no"));
  assert.equal(r.nivel, "ninguna");
  assert.equal(r.contestadas, 8);
  assert.deepEqual(r.si, []);
});

test("Una o dos señales: «algunas»; tres o más: «varias»", () => {
  assert.equal(S.evaluar({ horario: "si" }).nivel, "algunas");
  assert.equal(S.evaluar({ horario: "si", ordenes: "si" }).nivel, "algunas");
  assert.equal(S.evaluar({ horario: "si", ordenes: "si", medios: "si" }).nivel, "varias");
  const r = S.evaluar(todas("si"));
  assert.equal(r.nivel, "varias");
  assert.equal(r.si.length, 7, "la prestación personal no suma");
  assert.equal(r.personal, true);
});

test("La prestación personal sola no da señales: pide contestar las demás", () => {
  const r = S.evaluar({ personal: "si" });
  assert.equal(r.nivel, "incompleto");
  assert.match(S.textoNivel(r, "persona"), /preguntas 2 a 8/);
  assert.equal(S.evaluar({ horario: "nose", ordenes: "nose" }).nivel, "incompleto");
  assert.equal(r.personal, true);
  assert.equal(r.contestadas, 1);
});

test("«No sé» cuenta como contestada pero no como señal; lo inválido se ignora", () => {
  const r = S.evaluar({ horario: "nose", ordenes: "tal vez", medios: 1, continuo: "si" });
  assert.deepEqual(r.nose, ["horario"]);
  assert.deepEqual(r.si, ["continuo"]);
  assert.equal(r.contestadas, 2);
  assert.equal(r.nivel, "algunas");
});

test("El texto del nivel nunca da un veredicto y dice el número de señales", () => {
  for (const mirada of ["persona", "empresa"]) {
    for (const n of [0, 1, 3, 7]) {
      const ids = S.SENALES.filter((s) => !s.base).slice(0, n).map((s) => s.id);
      const r = S.evaluar(Object.fromEntries(ids.map((id) => [id, "si"]).concat([["personal", "no"]])));
      const t = S.textoNivel(r, mirada);
      assert.ok(!/\{(n|total)\}/.test(t), "sin marcador suelto");
      assert.ok(!/(es|eres|tienes) un contrato (de trabajo|laboral)|es una relación laboral/i.test(t), `sin veredicto: ${t}`);
      if (n > 0) assert.ok(t.includes(`${n} de 7`), t);
    }
  }
});

test("Los textos legales avisan que no son asesoría y que nada se envía", () => {
  assert.match(S.TEXTOS.aviso, /no es asesoría legal/i);
  assert.match(S.TEXTOS.aviso, /no se guardan ni se envían/i);
  assert.match(S.TEXTOS.queHacer.persona.map((x) => x.texto).join(" "), /lo decide un juez/);
  assert.match(S.TEXTOS.presuncion.texto, /desvirtuarla/);
});

test("Cada frase legal de la página lleva su fuente corta", () => {
  assert.ok(S.TEXTOS.intro.fuente.length > 5);
  assert.ok(S.TEXTOS.presuncion.fuente.length > 5);
  for (const m of ["persona", "empresa"]) {
    for (const x of S.TEXTOS.queHacer[m]) {
      // Solo el consejo práctico de guardar pruebas va sin norma
      if (x.refs.length) assert.ok(x.fuente && x.fuente.length > 5, `${m}: ${x.texto.slice(0, 40)}`);
    }
  }
});
