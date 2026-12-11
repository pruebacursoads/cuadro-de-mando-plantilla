# Cuadro de Mando · plantilla

Una plataforma de analítica para emprendedores que **se actualiza sola cada mañana**, sin que tu computadora esté encendida.
Junta tus canales en un solo lugar y te dice **qué hacer**, no solo qué pasó.

Creada por Hugo López, El Marketero del Pueblo, para sus alumnos.

| Espacio | Qué muestra | Quién lo actualiza |
|---|---|---|
| **Vista general** (`public/index.html`) | Tus canales juntos, alertas ordenadas por urgencia y embudos | Se arma sola con los datos de abajo |
| **TikTok orgánico** (`public/tiktok.html`) | Puntaje de la cuenta, horarios, videos, recomendaciones y audiencia | GitHub Actions + Windsor.ai, cada mañana |
| **Meta Ads** (`public/meta.html`) | Inversión, conversaciones, compras, creativos, audiencia, alertas y el análisis de Claude | Una tarea de Claude en la nube con el conector de Meta Ads, cada mañana |

Mientras no conectes tus cuentas verás **datos de ejemplo** con un aviso amarillo.

## Cómo instalarla

Sigue la **guía visual**: https://claude.ai/artifact/VdDytJg5uU7eA78TYGtrJr (va paso a paso y solo usas el navegador).
En resumen:

1. **Use this template** → crea tu repositorio (privado).
2. Edita `public/config.js` con tu nombre, tu marca y tus imágenes.
3. **TikTok:** conecta TikTok Organic en Windsor.ai y guarda el secreto `WINDSOR_API_KEY` en GitHub.
4. **Meta Ads:** pon el id de tu cuenta en `meta-config.json`, conecta el conector de Meta Ads en Claude, da acceso a la app de Claude a tu repositorio y crea la tarea programada con el texto de abajo.
5. Importa el repositorio en **Vercel** y abre tu enlace.

### Texto para la tarea programada de Claude

Repositorio: el tuyo. Horario: todos los días a las 7:15 a. m. Conector: Meta Ads. Herramientas: Bash, Read, Write, Edit, Glob, Grep.

```
Actualiza el espacio de Meta Ads del Cuadro de Mando. Lee el archivo RUTINA-META.md de este
repositorio y sigue sus 5 pasos al pie de la letra: lee meta-config.json, haz las seis consultas
de solo lectura a la cuenta de Meta Ads indicada en cuentaMeta con el conector de Meta Ads, escribe
public/meta/raw.json, corre node scripts/meta-calcular.mjs, escribe public/meta/analisis.json y haz
commit, git pull --rebase origin main y push a main. Solo modificas archivos dentro de public/meta/.
En Meta solo puedes leer: nunca crees, pauses, actives, dupliques, actualices ni borres nada.
Ninguna cifra que escribas puede salir de otro lugar que public/meta/datos.json.
```

## Qué hay dentro

```
public/
  config.js          ← lo único que editas para personalizar (nombres e imágenes)
  plataforma.css/js  ← menú lateral y selector de espacios (compartido)
  index.html         ← Vista general
  tiktok.html        ← espacio TikTok
  meta.html          ← espacio Meta Ads
  data.json          ← datos de TikTok (los escribe GitHub Actions)
  meta/              ← datos de Meta Ads (los escribe la tarea de Claude)
  img/               ← tu foto y tu logo
scripts/
  actualizar.mjs     ← trae TikTok desde Windsor.ai
  meta-calcular.mjs  ← calcula Meta Ads y verifica 5 controles de calidad
meta-config.json     ← id de tu cuenta de Meta, moneda, tu negocio y los umbrales de las alertas
RUTINA-META.md       ← las instrucciones que sigue Claude cada mañana
.github/workflows/   ← la automatización diaria de TikTok
api/actualizar.js    ← botón «Actualizar» del tablero (opcional, necesita GITHUB_TOKEN en Vercel)
```

## Reglas de seguridad

- Tus claves (Windsor, GitHub) **nunca** van en el código ni en un chat: viven en los *Secrets* de GitHub o en Vercel.
- La tarea de Claude **solo lee** tu cuenta de Meta. Las acciones que sugiere traen una orden lista para copiar, pero nunca se aplican solas.
- Las cifras salen de un script, no de la IA: si los datos no cuadran, no se publica nada y el tablero se queda con los de ayer.
- Tu enlace de Vercel es público: cualquiera que lo tenga puede ver tus cifras. Compártelo solo con quien quieras.

## Probar en tu computadora (opcional)

```bash
node scripts/meta-calcular.mjs
npx http-server public -p 4173
```
