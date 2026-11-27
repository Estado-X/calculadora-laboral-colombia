# Cómo colaborar

Gracias por querer mejorar esta calculadora. Es abierta y gratis, y cualquiera puede ayudar: **no hace falta saber programar**.

## Formas de ayudar

| Si… | Haz esto |
|---|---|
| Un cálculo no te cuadra | Abre un aviso con la plantilla **«Un cálculo no me cuadra»**. Pon los valores que usaste, lo que esperabas y de dónde sale tu cifra. Lo volvemos una prueba para que no vuelva a pasar. |
| Cambió una norma o salió el valor de un año nuevo | Abre un aviso con la plantilla **«Cambió una norma»** y el enlace a la fuente oficial (Diario Oficial, Secretaría del Senado, DIAN, Ministerio del Trabajo, Corte Constitucional o Corte Suprema). |
| Tienes una idea | Abre un aviso con la plantilla **«Propón una mejora»**. |
| Sabes programar | Toma un aviso marcado **`good first issue`** y comenta que lo vas a hacer. |

Los avisos se abren en https://github.com/Estado-X/calculadora-laboral-colombia/issues/new/choose (necesitas una cuenta gratuita de GitHub).

**No escribas datos personales** en un aviso (nombres, cédulas, contratos, el nombre de tu empleador): todo lo que se escribe en GitHub es público. Para explicar un caso bastan los valores.

## Reglas de la casa

1. **Toda cifra o norma lleva su fuente oficial**, con número y fecha. Lo que no se pueda comprobar no entra.
2. **Nada sale del navegador.** La página no tiene servidor, no guarda respuestas y no usa rastreadores. Una mejora que envíe datos a un tercero no se acepta.
3. **Español claro.** Frases cortas, sin jerga. Los términos de la ley se explican la primera vez.
4. **Las pruebas pasan.** Antes de proponer un cambio al cálculo, corre `node --test pruebas/` (Node 18 o superior, sin instalar nada).

## Textos legales (`assets/senales.js`)

El bloque «¿Es de verdad prestación de servicios?» es tema legal. Por eso:

- Cada señal y cada consejo lleva la norma o la sentencia de donde sale, con enlace al texto oficial.
- El lenguaje es prudente: **señales, nunca veredictos**. Solo un juez puede declarar que hubo contrato de trabajo.
- Dice qué hacer y a quién acudir, sin dar asesoría legal.
- Un cambio de redacción en ese archivo se revisa con una persona abogada antes de unirse.

## Cargar los valores de un año nuevo

Cada enero cambian el salario mínimo, el auxilio de transporte y la UVT. Para cargarlos:

1. Espera a que estén **publicados**: el decreto del salario mínimo, el del auxilio de transporte y la resolución de la DIAN con la UVT. Un proyecto de resolución o una noticia no bastan.
2. En `assets/calculo.js`, escribe los tres valores en `PARAMETROS_<año>` y en `fuentes` el número y el año de cada norma.
3. Si el año es nuevo, agrégalo a `PARAMETROS_POR_ANIO`. Cuando el año ya esté completo, cambia `ANIO_POR_DEFECTO`.
4. Corre `node --test pruebas/`. La prueba «2027 queda pendiente…» fallará a propósito cuando cargues 2027: bórrala, porque ya cumplió su tarea.
5. Actualiza la tabla «Cómo se calcula» del README.

## Probar en tu computador

```
python -m http.server
```

y abre http://localhost:8000. Para las pruebas: `node --test pruebas/`.

## Cómo proponer un cambio de código

1. Haz un fork del repositorio y crea una rama.
2. Haz el cambio con commits chicos y un mensaje claro en español.
3. Corre las pruebas y revisa la página en el celular (unos 390 px de ancho) y en el computador.
4. Abre un pull request que diga qué cambia, por qué y con qué fuente.

## Licencia

Al colaborar aceptas que tu aporte quede con la licencia MIT del proyecto (ver `LICENSE`). La idea original es de [worth-calculator](https://github.com/Zippland/worth-calculator) de Zylan (MIT); esta versión se escribió desde cero para Colombia.
