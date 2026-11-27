/* Calculadora laboral Colombia · señales de una relación laboral.
   Preguntas de sí o no sobre cómo funciona un contrato de prestación de servicios en la práctica.
   Responde con señales y su fuente, nunca con un veredicto: solo un juez puede declarar que hubo
   contrato de trabajo. No es asesoría legal. Las respuestas no se guardan ni se envían.

   Fuentes verificadas en el texto oficial el 26 de noviembre de 2026 (enlaces en FUENTES).
   Antes de cambiar una frase de este archivo, lee CONTRIBUTING.md («Textos legales»). */
(function (raiz) {
  "use strict";

  // Cada señal: la pregunta en las dos miradas, la señal en una frase y su fuente.
  // `base: true` marca la prestación personal: no cuenta como señal de subordinación,
  // pero activa la presunción del art. 24 del CST.
  const SENALES = [
    {
      id: "personal",
      base: true,
      persona: "¿Haces el trabajo tú, en persona, sin poder mandar a otra persona en tu lugar?",
      empresa: "¿La persona hace el trabajo ella misma, sin poder mandar a otra en su lugar?",
      senal: "El servicio se presta en persona.",
      fuente: "CST, art. 23, literal a, y art. 24",
      refs: ["cst"],
    },
    {
      id: "horario",
      persona: "¿Te fijan un horario o una jornada que debes cumplir?",
      empresa: "¿Le fijas un horario o una jornada que debe cumplir?",
      senal: "Hay un horario o una jornada que fija quien contrata.",
      fuente: "Corte Suprema, SL1439-2021; CST, art. 23, literal b (órdenes en cuanto al tiempo)",
      refs: ["cst", "sl1439"],
    },
    {
      id: "ordenes",
      persona: "¿Te dicen cómo, cuándo o cuánto trabajar, y te supervisan como a un empleado?",
      empresa: "¿Le dices cómo, cuándo o cuánto trabajar, y la supervisas como a un empleado?",
      senal: "Hay órdenes sobre el modo, el tiempo o la cantidad de trabajo, y supervisión.",
      fuente: "CST, art. 23, literal b; Corte Suprema, SL1439-2021 y SL4479-2020",
      refs: ["cst", "sl1439", "sl4479"],
    },
    {
      id: "reglamentos",
      persona: "¿Te aplican reglamentos o sanciones, como llamados de atención, descuentos o procesos disciplinarios?",
      empresa: "¿Le aplicas reglamentos o sanciones, como llamados de atención, descuentos o procesos disciplinarios?",
      senal: "Se imponen reglamentos o sanciones disciplinarias.",
      fuente: "CST, art. 23, literal b; Corte Suprema, SL1439-2021",
      refs: ["cst", "sl1439"],
    },
    {
      id: "medios",
      persona: "¿Trabajas en el sitio que te indican, con sus equipos, herramientas, correo o uniforme?",
      empresa: "¿Trabaja en el sitio que le indicas, con tus equipos, herramientas, correo o uniforme?",
      senal: "El trabajo se hace en el lugar y con los medios de quien contrata.",
      fuente: "Corte Suprema, SL1439-2021; CST, art. 34, por contraste (el contratista trabaja con sus propios medios)",
      refs: ["sl1439", "cst"],
    },
    {
      id: "continuo",
      persona: "¿Es continuo: mes tras mes, o con contratos que se renuevan uno tras otro?",
      empresa: "¿Es continuo: mes tras mes, o con contratos que se renuevan uno tras otro?",
      senal: "El trabajo es continuo, mes tras mes o con contratos que se renuevan.",
      fuente: "Corte Suprema, SL1439-2021 (cierta continuidad del trabajo)",
      refs: ["sl1439"],
    },
    {
      id: "exclusivo",
      persona: "¿Trabajas solo para esa persona o empresa, o te piden exclusividad?",
      empresa: "¿Trabaja solo para ti, o le pides exclusividad?",
      senal: "Hay un solo beneficiario del trabajo, o se pide exclusividad.",
      fuente: "Corte Suprema, SL1439-2021 y SL4479-2020",
      refs: ["sl1439", "sl4479"],
    },
    {
      id: "organizacion",
      persona: "¿Tienes un cargo, un jefe o un equipo dentro de la organización, o haces lo mismo que su personal de planta?",
      empresa: "¿Tiene un cargo, un jefe o un equipo dentro de tu organización, o hace lo mismo que tu personal de planta?",
      senal: "La persona tiene un cargo o hace parte de la organización como el personal de planta.",
      fuente: "Corte Suprema, SL1439-2021 y SL4479-2020",
      refs: ["sl1439", "sl4479"],
    },
  ];

  // Normas y sentencias citadas, con el enlace al texto oficial.
  const FUENTES = {
    cp: { nombre: "Constitución Política, art. 53 (primacía de la realidad sobre las formalidades)", url: "http://www.secretariasenado.gov.co/senado/basedoc/constitucion_politica_1991_pr001.html" },
    cst: { nombre: "Código Sustantivo del Trabajo, arts. 4 (modificado por la Ley 2466 de 2025, art. 3), 23 (modificado por la Ley 2466 de 2025, art. 16), 24 y 34 (modificado por la Ley 2466 de 2025, art. 44)", url: "http://www.secretariasenado.gov.co/senado/basedoc/codigo_sustantivo_trabajo.html" },
    cstplazos: { nombre: "Código Sustantivo del Trabajo, arts. 486, 488 (modificado por la Ley 2466 de 2025, art. 62) y 489", url: "http://www.secretariasenado.gov.co/senado/basedoc/codigo_sustantivo_trabajo_pr016.html" },
    sl1439: { nombre: "Corte Suprema de Justicia, Sala de Casación Laboral, SL1439-2021, radicación 72624, 14 de abril de 2021", url: "https://cortesuprema.gov.co/corte/wp-content/uploads/2021/05/SL1439-2021.pdf" },
    sl4479: { nombre: "Corte Suprema de Justicia, Sala de Casación Laboral, SL4479-2020, radicación 81104, 4 de noviembre de 2020", url: "https://cortesuprema.gov.co/corte/wp-content/uploads/relatorias/la/bfeb2021/SL4479-2020.pdf" },
    c154: { nombre: "Corte Constitucional, Sentencia C-154 de 1997, 19 de marzo de 1997", url: "https://www.corteconstitucional.gov.co/relatoria/1997/C-154-97.htm" },
    c614: { nombre: "Corte Constitucional, Sentencia C-614 de 2009, 2 de septiembre de 2009 (sobre el Decreto Ley 2400 de 1968, art. 2)", url: "https://www.corteconstitucional.gov.co/relatoria/2009/C-614-09.htm" },
    l2113: { nombre: "Ley 2113 de 2021 (consultorios jurídicos), 29 de julio de 2021", url: "http://www.secretariasenado.gov.co/senado/basedoc/ley_2113_2021.html" },
    mintrabajo: { nombre: "Ministerio del Trabajo, líneas de atención", url: "https://www.mintrabajo.gov.co/atencion-al-ciudadano/transparencia/telefonos-fijos-y-moviles-lineas-gratuitas-y-fax" },
  };

  // Textos legales de la página. {n} se reemplaza por el número de señales marcadas.
  const TEXTOS = {
    intro: {
      persona: "La ley no mira el nombre del contrato sino cómo funciona. Si hay trabajo personal, subordinación continuada y salario, hay contrato de trabajo, aunque el papel diga otra cosa. Responde según lo que pasa en la práctica.",
      empresa: "La ley no mira el nombre del contrato sino cómo funciona. Si hay trabajo personal, subordinación continuada y salario, hay contrato de trabajo, aunque el papel diga otra cosa. Si vas a contratar por prestación de servicios, revisa que la relación no tenga estas señales.",
      fuente: "CST, art. 23; Constitución, art. 53; Corte Constitucional, C-154 de 1997",
      refs: ["cst", "cp", "c154"],
    },
    nivel: {
      persona: {
        "sin-respuestas": "Responde las preguntas para ver qué señales hay.",
        incompleto: "Contesta sí o no al menos una de las preguntas 2 a {total} para ver las señales.",
        ninguna: "No marcaste señales de una relación laboral. Lo que cuenta es cómo funciona en la práctica: si algo cambia, vuelve a revisar.",
        algunas: "Marcaste {n} de {total} señales de una relación laboral. Una o dos señales no la prueban por sí solas, pero conviene guardar pruebas y pedir orientación si tienes dudas.",
        varias: "Marcaste {n} de {total} señales de una relación laboral. Hay señales de que podría tratarse de una. Solo un juez puede declararlo: antes de decidir, pide orientación.",
      },
      empresa: {
        "sin-respuestas": "Responde las preguntas para ver qué señales hay.",
        incompleto: "Contesta sí o no al menos una de las preguntas 2 a {total} para ver las señales.",
        ninguna: "No marcaste señales de una relación laboral. Lo que cuenta es cómo funciona en la práctica: si la relación cambia, vuelve a revisar.",
        algunas: "Marcaste {n} de {total} señales de una relación laboral. Una o dos señales no la prueban por sí solas, pero conviene revisar cómo funciona el contrato.",
        varias: "Marcaste {n} de {total} señales de una relación laboral. Hay señales de que podría tratarse de una. Conviene revisarlo con un abogado laboralista antes de firmar o renovar.",
      },
    },
    presuncion: {
      texto: "Si el trabajo es personal, la ley presume que hay contrato de trabajo. Es una presunción: quien contrata puede desvirtuarla con pruebas. Con los empleados públicos las reglas son otras.",
      fuente: "CST, arts. 24 y 4",
      refs: ["cst"],
    },
    queHacer: {
      persona: [
        { texto: "Guarda pruebas: el contrato y sus prórrogas, las cuentas de cobro y los pagos, y los correos o mensajes con órdenes, horarios o llamados de atención.", fuente: "", refs: [] },
        { texto: "Pide orientación gratis: el Ministerio del Trabajo atiende en la línea nacional 018000 112518 y en el 120 desde el celular. Los consultorios jurídicos de las universidades dan asistencia gratuita a quienes cumplen sus condiciones.", fuente: "Ministerio del Trabajo; Ley 2113 de 2021", refs: ["mintrabajo", "l2113"] },
        { texto: "El inspector del trabajo puede citar a quien contrata y servir de conciliador, pero no declara derechos: eso lo decide un juez.", fuente: "CST, art. 486", refs: ["cstplazos"] },
        { texto: "Los plazos cuentan: por regla general, las acciones laborales prescriben en tres años desde que cada obligación se hace exigible. Un reclamo escrito sobre un derecho concreto, recibido por quien contrata, interrumpe ese plazo una sola vez y lo vuelve a contar desde el reclamo.", fuente: "CST, arts. 488 y 489", refs: ["cstplazos"] },
        { texto: "Si quien contrata es una entidad pública, hay reglas propias: la ley prohíbe contratar por prestación de servicios funciones permanentes, y la Corte Constitucional avaló esa prohibición. Pide orientación antes de actuar.", fuente: "Decreto Ley 2400 de 1968, art. 2; Corte Constitucional, C-614 de 2009", refs: ["c614"] },
      ],
      empresa: [
        { texto: "Revisa cómo funciona la relación en la práctica: el nombre del contrato no cambia lo que es.", fuente: "CST, art. 23, numeral 2; Constitución, art. 53", refs: ["cst", "cp"] },
        { texto: "Si hay señales, consulta a un abogado laboralista antes de firmar o renovar. El Ministerio del Trabajo también orienta en la línea nacional 018000 112518 y en el 120 desde el celular.", fuente: "Ministerio del Trabajo", refs: ["mintrabajo"] },
        { texto: "Si eres una entidad pública, la ley prohíbe contratar por prestación de servicios funciones permanentes, y la Corte Constitucional avaló esa prohibición.", fuente: "Decreto Ley 2400 de 1968, art. 2; Corte Constitucional, C-614 de 2009", refs: ["c614"] },
      ],
    },
    aviso: "Esto no es asesoría legal ni un concepto jurídico: son señales para orientarte, con su fuente. Cada caso depende de sus pruebas. Tus respuestas no se guardan ni se envían.",
  };

  const RESPUESTAS_VALIDAS = ["si", "no", "nose"];

  /* Cuenta las señales marcadas.
     respuestas: { [id]: "si" | "no" | "nose" }. Lo que no es válido se ignora.
     nivel: "sin-respuestas" (nada contestado), "incompleto" (ninguna de las preguntas 2 a 8 con sí o no),
     "ninguna", "algunas" (1 o 2) o "varias" (3 o más).
     La prestación personal (base) no suma al nivel: se informa aparte (presunción). */
  function evaluar(respuestas) {
    const r = respuestas || {};
    const si = [], no = [], nose = [];
    let contestadas = 0;
    for (const s of SENALES) {
      const v = r[s.id];
      if (!RESPUESTAS_VALIDAS.includes(v)) continue;
      contestadas++;
      if (s.base) continue;
      if (v === "si") si.push(s.id);
      else if (v === "no") no.push(s.id);
      else nose.push(s.id);
    }
    const personal = r.personal === "si";
    let nivel;
    if (contestadas === 0) nivel = "sin-respuestas";
    else if (si.length + no.length === 0) nivel = "incompleto";
    else if (si.length === 0) nivel = "ninguna";
    else if (si.length <= 2) nivel = "algunas";
    else nivel = "varias";
    return { si, no, nose, personal, contestadas, total: SENALES.length, nivel };
  }

  const porId = (id) => SENALES.find((s) => s.id === id) || null;

  // Texto del nivel para una mirada, con el número de señales.
  function textoNivel(resultado, mirada) {
    const m = mirada === "empresa" ? "empresa" : "persona";
    return TEXTOS.nivel[m][resultado.nivel]
      .replace("{n}", String(resultado.si.length))
      .replace("{total}", String(SENALES.filter((s) => !s.base).length + (resultado.nivel === "incompleto" ? 1 : 0)));
  }

  const API = { SENALES, FUENTES, TEXTOS, RESPUESTAS_VALIDAS, evaluar, porId, textoNivel };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else raiz.Senales = API;
})(typeof window !== "undefined" ? window : globalThis);
