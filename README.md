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

Sigue la **guía visual**: https://claude.ai/artifact/VdDytJg5uU7eA78TYGtrJr (va paso a paso).
En resumen:

1. Pulsa **Use this template** → crea tu copia (privada).
2. Clónala con tu asistente de IA: **Claude Code, Codex, Antigravity** o el que uses.
3. Escríbele: `Lee INSTALAR.md y ayúdame a instalar mi Cuadro de Mando`.
   Te hará unas preguntas, pondrá tu marca y revisará cada conexión contigo.

Lo que solo tú puedes hacer (porque entras con tu contraseña): publicar en Vercel, conectar TikTok en Windsor.ai
y conectar Meta Ads en Claude. La actualización diaria de Meta Ads usa una tarea programada de Claude en la nube,
así que necesita una cuenta de Claude con plan de pago aunque programes con otro asistente.

### Texto para la tarea programada de Claude

Repositorio: el tuyo. Horario: todos los días a las 7:15 a. m. Conector: Meta Ads.
Completa las líneas de arriba con tus datos y pega todo:

```
Mi negocio se llama: (escribe aquí)
Vendo: (escribe aquí, por ejemplo: postres saludables por delivery en Lima)
Mi cuenta de Meta Ads: (escribe su nombre o número; si solo tienes una, déjalo así)
Moneda: S/
El mensaje diario es para: (tu nombre o el de tu cliente)

Cada mañana actualiza el espacio de Meta Ads de mi Cuadro de Mando: lee el archivo RUTINA-META.md
de este repositorio y sigue sus pasos al pie de la letra, usando los datos de arriba. En Meta solo
puedes leer: nunca crees, pauses, actives, dupliques, actualices ni borres nada.
```

## Qué hay dentro

```
public/
  config.js          ← opcional: otro nombre o tu foto/logo
  plataforma.css/js  ← menú lateral y selector de espacios (compartido)
  index.html         ← Vista general
  tiktok.html        ← espacio TikTok
  meta.html          ← espacio Meta Ads
  data.json          ← datos de TikTok (los escribe GitHub Actions)
  meta/              ← datos de Meta Ads (los escribe la tarea de Claude)
  img/               ← opcional: sube aquí tu foto o tu logo
scripts/
  actualizar.mjs     ← trae TikTok desde Windsor.ai
  meta-calcular.mjs  ← calcula Meta Ads y verifica 5 controles de calidad
meta-config.json     ← reglas de las alertas (no hace falta tocarlo)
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
