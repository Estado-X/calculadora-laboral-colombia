# ¿Contrato laboral o prestación de servicios?

**[Español](#español) · [English](#english)**

![Calculadora laboral de Colombia](docs/captura.png)

## Español

Calculadora abierta y gratis para saber **cuánto te queda al año y cuánto le cuesta a quien contrata** un contrato laboral frente a uno de prestación de servicios en Colombia, con las reglas de 2026 y lista para 2027. Y para revisar si un contrato de prestación de servicios tiene **señales de una relación laboral**.

**Ábrela aquí:** https://estado-x.github.io/calculadora-laboral-colombia/

### Qué hace

- **Dos miradas, con un botón:** «Me ofrecen un trabajo» (cuánto te queda en el bolsillo) y «Voy a contratar a alguien» (cuánto cuesta cada forma).
- **La cuenta completa:** prima, cesantías e intereses, vacaciones, aportes a salud y pensión, Fondo de Solidaridad Pensional, riesgos laborales (ARL), caja de compensación, ICBF y SENA, y retención en la fuente.
- **Equivalencias:** qué honorario deja lo mismo que un salario, qué salario equivale a un honorario y qué honorario cabe en lo que cuesta un contrato laboral.
- **Ajustes:** clase de riesgo laboral, retención en la fuente sí o no, exoneración del art. 114-1 del Estatuto Tributario, y los valores del año (salario mínimo, auxilio de transporte y UVT).
- **Año de las reglas:** 2026 o 2027. Mientras no salgan el decreto del salario mínimo y la resolución de la UVT de 2027, la página los pide y se pueden escribir a mano.
- **El resultado siempre a la vista:** en el celular, una barra abajo muestra la diferencia al año mientras escribes.
- **Llévate la cuenta:** copia un resumen corto para WhatsApp o correo, o imprímelo y guárdalo en PDF.
- **¿Es de verdad prestación de servicios?** Ocho preguntas de sí o no que muestran señales de una relación laboral, cada una con su norma o sentencia, y qué hacer. No da veredictos.
- **Enlace para compartir:** la dirección guarda la mirada, los dos valores y el año (por ejemplo, `#mirada=persona&salario=4000000&honorario=4000000`).

### Cómo se calcula

| Regla | Valor | Fuente |
|---|---|---|
| Salario mínimo 2026 | $1.750.905 | Decreto 1469 de 2025 |
| Auxilio de transporte 2026 (salarios de hasta 2 mínimos) | $249.095 | Decreto 1470 de 2025 |
| UVT 2026 | $52.374 | Resolución DIAN 000238 de 2025 |
| Salario mínimo, auxilio de transporte y UVT 2027 | Pendientes (revisado el 26/11/2026) | Se cargan cuando salgan el decreto y la resolución de la DIAN (ver [CONTRIBUTING.md](CONTRIBUTING.md)) |
| Prima de servicios y cesantías | Un mes al año cada una, con el auxilio de transporte en la base | Código Sustantivo del Trabajo, arts. 249 y 306 |
| Intereses sobre cesantías | 12 % al año | Ley 52 de 1975 |
| Vacaciones | 15 días hábiles pagados al año | Código Sustantivo del Trabajo, art. 186 |
| Aportes del trabajador | Salud 4 % y pensión 4 % | Ley 100 de 1993 |
| Aportes del empleador | Pensión 12 %, ARL según riesgo, caja 4 %; salud 8,5 %, ICBF 3 % y SENA 2 % si no está exonerado. Caja, ICBF y SENA sobre el salario completo, sin el tope de 25 mínimos | Ley 100 de 1993; Ley 21 de 1982; Estatuto Tributario, art. 114-1 |
| Base de cotización del contratista | 40 % del honorario sin IVA, entre 1 y 25 salarios mínimos, sin restar costos | Ley 2277 de 2022, art. 89; [guía de la UGPP](https://www.ugpp.gov.co/wp-content/uploads/2026/01/ABC-Trabajador-Independiente-Contrato-Prestacion-Servicios.pdf) |
| Aportes del contratista | Salud 12,5 %, pensión 16 % y ARL (riesgos I a III; en IV y V la paga quien contrata) | Ley 100 de 1993; Decreto 723 de 2013 |
| Fondo de Solidaridad Pensional | 1 % desde 4 mínimos, sube por tramos desde 16 y llega a 2 % con más de 20 | Ley 797 de 2003; Decreto 510 de 2003 |
| Retención en la fuente | Ingreso del mes menos aportes obligatorios y renta exenta del 25 % (hasta 790 UVT al año), en la tabla del art. 383 | Estatuto Tributario, arts. 206 y 383 |

En el contrato laboral, la retención se calcula sobre los doce salarios y los dos pagos de la prima. El dinero que «te queda» incluye las cesantías, aunque van a un fondo; el ahorro para pensión se muestra aparte.

### ¿Es de verdad prestación de servicios? Las señales y sus fuentes

La ley no mira el nombre del contrato sino cómo funciona: si hay trabajo personal, subordinación continuada y salario, hay contrato de trabajo, aunque el papel diga otra cosa (Código Sustantivo del Trabajo, art. 23; Constitución, art. 53; Corte Constitucional, C-154 de 1997). La página pregunta por estas señales y muestra la fuente de cada una. **No es asesoría legal ni un veredicto:** solo un juez puede declarar que hubo contrato de trabajo.

| Señal | Fuente |
|---|---|
| El servicio se presta en persona (base: activa la presunción de contrato de trabajo, que admite prueba en contrario; con los empleados públicos las reglas son otras) | CST, art. 23, literal a, y arts. 24 y 4 |
| Hay un horario o una jornada que fija quien contrata | Corte Suprema, SL1439-2021; CST, art. 23, literal b |
| Hay órdenes sobre el modo, el tiempo o la cantidad de trabajo, y supervisión | CST, art. 23, literal b; Corte Suprema, SL1439-2021 y SL4479-2020 |
| Se imponen reglamentos o sanciones disciplinarias | CST, art. 23, literal b; Corte Suprema, SL1439-2021 |
| El trabajo se hace en el lugar y con los medios de quien contrata | Corte Suprema, SL1439-2021; CST, art. 34, por contraste |
| El trabajo es continuo, mes tras mes o con contratos que se renuevan | Corte Suprema, SL1439-2021 |
| Hay un solo beneficiario del trabajo, o se pide exclusividad | Corte Suprema, SL1439-2021 y SL4479-2020 |
| La persona tiene un cargo o hace parte de la organización como el personal de planta | Corte Suprema, SL1439-2021 y SL4479-2020 |

Con una o dos señales la página dice que por sí solas no prueban una relación laboral; con tres o más, que hay señales de que podría tratarse de una. Después explica qué hacer: guardar pruebas, pedir orientación gratis en el Ministerio del Trabajo o en un consultorio jurídico (Ley 2113 de 2021), que el inspector no declara derechos (CST, art. 486), los plazos de prescripción (CST, arts. 488 y 489) y las reglas propias de las entidades públicas (Decreto Ley 2400 de 1968, art. 2; Corte Constitucional, C-614 de 2009).

Textos oficiales, verificados el 26 de noviembre de 2026: [Código Sustantivo del Trabajo](http://www.secretariasenado.gov.co/senado/basedoc/codigo_sustantivo_trabajo.html) (con la Ley 2466 de 2025) · [Constitución, art. 53](http://www.secretariasenado.gov.co/senado/basedoc/constitucion_politica_1991_pr001.html) · [C-154 de 1997](https://www.corteconstitucional.gov.co/relatoria/1997/C-154-97.htm) · [C-614 de 2009](https://www.corteconstitucional.gov.co/relatoria/2009/C-614-09.htm) · [SL1439-2021](https://cortesuprema.gov.co/corte/wp-content/uploads/2021/05/SL1439-2021.pdf) · [SL4479-2020](https://cortesuprema.gov.co/corte/wp-content/uploads/relatorias/la/bfeb2021/SL4479-2020.pdf) · [Ley 2113 de 2021](http://www.secretariasenado.gov.co/senado/basedoc/ley_2113_2021.html) · [Ministerio del Trabajo, líneas de atención](https://www.mintrabajo.gov.co/atencion-al-ciudadano/transparencia/telefonos-fijos-y-moviles-lineas-gratuitas-y-fax).

### Cómo funciona

- Es una página estática (HTML, CSS y JavaScript) publicada con GitHub Pages. No tiene servidor ni base de datos, no necesita claves y **no envía a ningún lado** los valores que escribes.
- Todo el cálculo vive en `assets/calculo.js`, separado de la interfaz (`assets/app.js`). Las señales y sus textos legales están en `assets/senales.js` y el resumen para copiar en `assets/resumen.js`. Las pruebas están en `pruebas/` e incluyen el ejemplo de la guía de la UGPP.
- Las respuestas de las señales no se guardan ni se envían, y no van en el enlace para compartir.

### Úsala o adáptala

1. Haz un fork de este repositorio.
2. Activa GitHub Pages (Settings → Pages → rama `main`, carpeta raíz).
3. Para probarla en tu computador: `python -m http.server` y abre `http://localhost:8000`. Para correr las pruebas: `node --test pruebas/` (Node 18 o superior, sin instalar nada).

**Cada enero** cambian el salario mínimo, el auxilio de transporte y la UVT: los pasos para cargarlos están en [CONTRIBUTING.md](CONTRIBUTING.md#cargar-los-valores-de-un-año-nuevo). Mientras tanto, cualquiera puede escribir los valores nuevos en «Ajustes y valores del año».

### Límites

- Es una guía para comparar, **no una liquidación oficial** ni asesoría legal o tributaria.
- El decreto del salario mínimo 2026 tiene demandas de nulidad pendientes en el Consejo de Estado. Si cambia, el valor se puede ajustar en la página.
- La retención en la fuente es un anticipo del impuesto de renta, no el impuesto final. No incluye otras deducciones (dependientes, intereses de vivienda, medicina prepagada) ni el tope del 40 % con otras rentas exentas.
- Las cesantías y sus intereses se tratan como exentos. Para salarios promedio de más de 350 UVT, la ley solo exime una parte.
- No incluye salario integral, horas extra, recargos, dotación, indemnizaciones, IVA ni ICA del contratista, ni aportes voluntarios.
- La cuenta compara costos y no dice qué figura corresponde. Las señales ayudan a orientarse, pero tampoco son un veredicto.
- Las equivalencias son aproximadas en los saltos que trae la ley: al pasar de dos mínimos se pierde el auxilio de transporte, desde cuatro entra el Fondo de Solidaridad Pensional y la tabla de retención tiene escalones.
- La reforma pensional (Ley 2381 de 2024) empieza a regir el 1 de abril de 2027, según la Sentencia C-264 de 2026 de la Corte Constitucional, y cambiará parte de estas reglas. La cuenta de 2027 usa las reglas de hoy.

### Cómo colaborar

Es abierta y gratis, y no hace falta saber programar para ayudar:

- **¿Un cálculo no te cuadra?** Abre un aviso con los valores que usaste y lo que esperabas: lo volvemos una prueba.
- **¿Cambió una norma o salió el decreto de 2027?** Avísanos con el enlace a la fuente oficial.
- **¿Sabes programar?** Toma un aviso marcado `good first issue`: cargar los valores de 2027, horas extra y recargos, salario integral o la página en inglés.

Abre un aviso en [Issues](https://github.com/Estado-X/calculadora-laboral-colombia/issues/new/choose) y lee la [guía para colaborar](CONTRIBUTING.md). No escribas datos personales: GitHub es público.

### Crédito

Inspirada en **[worth-calculator](https://github.com/Zippland/worth-calculator)** de Zylan (licencia MIT) y su idea de calcular cuánto vale de verdad un trabajo más allá del salario. Esta es una versión nueva, escrita desde cero para las reglas de Colombia. No reutiliza código de worth-calculator.

Las normas y valores son de sus autores: Congreso de la República, Gobierno nacional, DIAN y UGPP.

Hecho por **[Estado X](https://estadox.com)** · Código con licencia MIT.

---

## English

A free, open calculator that shows **how much you keep each year, and how much it costs the employer**, under a Colombian employment contract compared with an independent services contract (*prestación de servicios*), using the 2026 rules and ready for 2027. It also checks whether a services contract shows **signs of an employment relationship**.

**Open it here:** https://estado-x.github.io/calculadora-laboral-colombia/

### What it does

- **Two views, one switch:** "I got a job offer" (what you keep) and "I'm hiring someone" (what each option costs).
- **The full math:** service bonus (*prima*), severance (*cesantías*) and its interest, paid vacation, health and pension contributions, the Pension Solidarity Fund, occupational risk insurance (ARL), family compensation fund, ICBF and SENA, and income tax withholding.
- **Equivalents:** the fee that leaves you the same as a salary, the salary that matches a fee, and the fee you could pay for what an employment contract costs.
- **Settings:** risk class, withholding on or off, the Tax Code art. 114-1 exemption, and the year's values (minimum wage, transport allowance and UVT tax unit).
- **Year of the rules:** 2026 or 2027. Until the 2027 minimum wage decree and UVT resolution are published, the page asks for those values.
- **Result always in view:** on phones, a bar at the bottom shows the yearly difference as you type.
- **Take it with you:** copy a short summary for WhatsApp or email, or print it and save it as PDF.
- **Is it really a services contract?** Eight yes/no questions that show signs of an employment relationship, each with its legal source, and what to do. It never gives a verdict.
- **Shareable link:** the URL keeps the view, both amounts and the year.

### How it is calculated

The rules, values and legal sources are listed in the Spanish table above. In short: 2026 minimum wage COP 1,750,905 and transport allowance COP 249,095 (Decrees 1469 and 1470 of 2025); UVT COP 52,374 (DIAN Resolution 000238 of 2025); contractors contribute on 40% of their fee (Law 2277 of 2022, art. 89), with no cost deductions; withholding follows the art. 383 table after subtracting mandatory contributions and the 25% exempt income (capped at 790 UVT a year).

### How it works

- A static page (HTML, CSS and JavaScript) published with GitHub Pages. No server, no database, no keys, and **nothing you type is sent anywhere**.
- The math lives in `assets/calculo.js`, apart from the interface (`assets/app.js`). Tests are in `pruebas/` and include the worked example from the UGPP guide.

### Use it or adapt it

1. Fork this repository.
2. Turn on GitHub Pages (Settings → Pages → `main` branch, root folder).
3. To try it locally: `python -m http.server` and open `http://localhost:8000`. To run the tests: `node --test pruebas/` (Node 18+, nothing to install).

**Every January** the minimum wage, transport allowance and UVT change: the steps to load them (`PARAMETROS_<year>` in `assets/calculo.js`) are in [CONTRIBUTING.md](CONTRIBUTING.md). Meanwhile, anyone can type the new values under "Ajustes y valores del año".

### Limits

- It is a comparison guide, **not an official payroll calculation** nor legal or tax advice.
- The 2026 minimum wage decree faces pending annulment claims before the Council of State. The value can be changed on the page.
- Withholding is an advance on income tax, not the final tax. Other deductions and the 40% cap with other exempt income are not included.
- Severance and its interest are treated as exempt; above an average salary of 350 UVT, the law only exempts part of it.
- Integral salary, overtime, surcharges, work clothing, severance pay for dismissal, the contractor's VAT or ICA, and voluntary contributions are not included.
- It compares costs; it does not say which contract applies. The signs help you get oriented, but they are not a verdict or legal advice.
- Equivalents are approximate around the law's steps: the transport allowance ends above two minimum wages, the Solidarity Fund starts at four, and the withholding table has jumps.
- The pension reform (Law 2381 of 2024) takes effect on April 1, 2027, per Constitutional Court ruling C-264 of 2026, and will change some of these rules.

### How to contribute

It is open and free, and you don't need to code to help: report a calculation that looks wrong (with the values you used), tell us about a new law or the 2027 decree (with the official link), or pick a `good first issue`. See [CONTRIBUTING.md](CONTRIBUTING.md) (in Spanish) and open an [issue](https://github.com/Estado-X/calculadora-laboral-colombia/issues/new/choose). Please don't post personal data: GitHub is public.

### Credit

Inspired by **[worth-calculator](https://github.com/Zippland/worth-calculator)** by Zylan (MIT license) and its idea of measuring what a job is really worth beyond the salary. This is a new version, written from scratch for Colombian rules. It does not reuse worth-calculator code.

Laws and values belong to their publishers: the Colombian Congress and Government, DIAN and UGPP.

Made by **[Estado X](https://estadox.com)** · Code under the MIT license.
