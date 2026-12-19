# Formatos de video y catálogo de escenas

Un reel = `reel.json` = ajustes globales + lista de **escenas**. Cada escena tiene un `tipo` (cómo se ve) y `lineas` (lo que dice la voz y los subtítulos).

## 1. Ajustes globales de `reel.json`

| Campo | Valores | Nota |
|---|---|---|
| `id`, `titulo` | texto | `TEMA-XX` |
| `formato` | `cupi-habla`, `dialogo`, `match-o-redflag`, `top3`, `dato`, `mito-realidad`, `la-jugada`, `historia`, `cara` | solo informativo, va al REGISTRO |
| `tema` | Flechazo: `amor` (ciruela oscuro + rosa/dorado), `rosa` (claro, rosa pastel), `atardecer` (ciruela + naranja), `neon` (morado/rosa/cian), `papel` (claro, crema). `noche` y `terminal` son del concepto anterior | paleta y fondo |
| `subtitulos` | `caja` (cuadro redondeado), `karaoke` (MAYÚSCULAS grandes con contorno), `barra` (franja a todo el ancho con borde de color) | **No uses `karaoke` con `rosa` ni `papel`**: el texto blanco con contorno se lee mal sobre fondo claro |
| `transicion` | `fade`, `slide`, `zoom`, `glitch` | entrada y salida de escenas |
| `insignia` | texto | etiqueta superior por defecto (cada escena puede cambiarla) |
| `handle`, `fecha` | texto | el handle aparece en la escena `cta` |
| `marca` | texto (`@soyflechazo`) | handle + mini Cupi en la cabecera; `""` muestra `fecha` en su lugar |
| `personaje` | `cupi` | **obligatorio en Flechazo**: las escenas `agente` y `cta` y la cabecera usan a Cupi |
| `velocidad` | 0.80-0.95 | ritmo de la voz (menor = más rápido) |

Cada escena admite además `modo`: `peligro` (rojo: red flag, error) · `calma` (rosa o verde según el tema: green flag, solución) · `neutral` (violeta), que define el color de acento de la escena, y `insignia` opcional.

**Texto enriquecido:** `*palabra*` = resaltada con el color del modo · `[texto]` = enlace falso subrayado · `\n` = salto de línea.

**Líneas:** `{"texto": "lo que se lee", "voz": "cómo se pronuncia (opcional)"}`. En las escenas con elementos (chat, checklist, top, pills) **el elemento N aparece cuando empieza la línea N**: pon una línea por elemento.

## 2. Catálogo de escenas

| `tipo` | Para qué | Campos |
|---|---|---|
| `titular` | Gancho, frase clave, dato | `texto`, `sub?`, `icono?`, `pills?[]`, `tam?` (px, def. 100), `icono_tam?` |
| `contador` | Cifra impactante animada | `valor`, `prefijo?`, `sufijo?`, `etiqueta`, `texto?`, `icono?`, `puntos?` (red de puntos que se infectan), `tam?` |
| `chat` | Conversación de chat o de app de citas, con etiquetas (`alerta`: "Red flag", "Green flag", "Visto 3 días") | `remitente`, `detalle?`, `texto?`, `mensajes[]: {texto, de?:"yo", alerta?}` |
| `tarjeta` | Robo de tarjeta | `texto?`, `etiqueta?` (def. ROBADA), `sub?` |
| `telefono` | Teléfono infectado o escaneado | `texto?`, `pantalla?` (texto en pantalla), `insignia?`, `insignia_sub?`, `infectado?` (false = limpio) |
| `checklist` | La jugada: pasos o frases para copiar (se marcan ✓) | `texto?`, `pasos[]: {t, d?}` |
| `mito` | Mito contra realidad | `mito`, `realidad`, `texto?`, `etiqueta_mito?`, `etiqueta_realidad?` (2 líneas: mito, luego realidad) |
| `top` | Ranking o señales (cuenta atrás 3-2-1) | `texto?`, `items[]: {t, d?, icono?}`, `cuenta_atras?` (def. true) |
| `escudo` | Momento de calma / la verdad (icono de escudo; úsalo poco en Flechazo) | `texto`, `sub?` |
| `cta` | Cierre | `texto`, `sub?`, `iconos?` (de `guardar`, `compartir`, `seguir`), `tam?`, **`agente?`** (expresión de Cupi, normalmente `guino`) |
| `agente` | **Cupi** habla con un globo de diálogo (gancho, reacción, consejo) | `expresion` (`feliz`/`enamorado`/`guino`/`pensando`/`sorprendido`/`ups`/`apunta`/`triste`), `expresion2?` (cambia al empezar la 2.ª línea), `texto`, `sub?`, `tam?` (px, def. 64) |

| `dialogo` | **Dos personajes conversan** con globos (abajo, uno a cada lado; habla el del turno, el otro se atenúa) | `izq`, `der` (`cupi` o un nombre de la pandilla), `turnos[]: {quien:"izq"/"der", texto, expr?}` (expr solo para Cupi), `expr_izq?`/`expr_der?` (expresión inicial de Cupi), `tam?` (px, def. 54). **Una línea por turno.** |

**La pandilla en el motor** (`motor/pandilla.js` → `pandillaSVG(nombre)`): `banderitas`, `bumeran`, `boo`, `chispa`, `octavio`, `narciso`, `lola`, `capi`, `toro`. Por ahora una sola pose por personaje (sin expresiones). Se usan en: escena `agente` con `"quien": "<nombre>"` (el personaje habla en el globo en lugar de Cupi), escena `dialogo`, y escena `cta` con `"pandilla": "<nombre>"` (aparece junto a Cupi). Para crear un personaje nuevo: dibújalo en `marca/flechazo-pandilla.html` y añade su entrada en `P` de `motor/pandilla.js`.

**Iconos para Flechazo:** `corazon corazonroto flecha copa mensaje regalo ojo usuario telefono dinero alerta x check guardar compartir seguir` (también existen `candado anzuelo robot paquete wifi llave escudo tarjeta bomba`, del concepto anterior).

`tarjeta` y `telefono` (infectado) son del concepto anterior: no los uses en Flechazo.

## 3. Formatos de Flechazo (estructuras)

Duración objetivo: **20-35 s**, de 4 a 6 escenas. Todos llevan `"personaje": "cupi"` y al menos una escena `agente`.

### `cupi-habla`: Cupi reacciona a una situación
`agente(sorprendido→ups, gancho en el globo)` → `titular` (qué significa) → `mito` o `chat` → `checklist` (la jugada) → `cta(agente: guino)`

### `dialogo`: Cupi conversa con alguien de la pandilla (ej. TEMA-27, TEMA-32)
`dialogo` (el personaje dice la frase típica, Cupi reacciona) → `contador` (el dato) → `titular` o `chat` → `agente`/`dialogo` (la jugada) → `cta(agente: guino, pandilla: <personaje>)`

### `match-o-redflag`: interactivo, el público juzga
`titular("¿Match o red flag?")` → `chat` (2-3 mensajes con `alerta`: "Red flag" / "Green flag") → `agente(pensando→ups o enamorado, veredicto)` → `checklist` (qué hacer) → `cta("Comenta: ¿match o red flag?")`

### `top3`: 3 señales, errores o frases
`titular(gancho)` → `top` (3 items, 1 línea c/u) → `agente(apunta, la clave)` → `cta`

### `dato`: un estudio o informe de citas
`contador` (la cifra, con fuente en `etiqueta`) → `titular` (qué significa) → `agente(sorprendido o pensando)` → `checklist` → `cta`

### `mito-realidad`: desmontar creencias de citas
`titular(gancho)` → `mito` → `mito` → `agente(apunta)` → `cta`

### `la-jugada`: consejo práctico de un minuto (primer mensaje, plan de primera cita…)
`titular("Copia esto")` → `chat` (ejemplo malo con `alerta`) → `chat` (ejemplo bueno) → `agente(guino o apunta)` → `cta`

### `historia`: serie en partes (retiene y hace volver)
`agente(feliz, "Parte 1: …")` → `chat` (la conversación) → `titular` (giro) → `agente(sorprendido, "¿Qué harías tú?")` → `cta("Parte 2 mañana")`. Usa el mismo título con "Parte 1/2/3" en el REGISTRO.

### `cara`: video mensual con la cara del dueño
No se renderiza entero con el motor. Entregables:
1. Guion de teleprompter (20-45 s), con frases cortas marcadas por respiración.
2. Indicaciones de grabación: vertical, luz frontal, encuadre de pecho hacia arriba, primeras palabras = gancho.
3. **Inserts animados** hechos con el motor (2-4 reels cortos de 1-2 escenas: Cupi en `agente`, `chat`, `checklist`) para intercalarlos en CapCut.
4. Ideas: "Leo sus peores primeras citas", "Respondo sus preguntas", "Mi red flag favorita del mes".

## 4. Bancos de ideas para variar

**Ganchos:** "¿Te dejó en visto…?" · "Si en la primera cita pasa esto…" · "Nadie te dice que…" · "El X % de los solteros…" (con fuente) · "¿Match o red flag?" · "Deja de escribir esto en tu primer mensaje" · Mito: "Si no te escribe primero, no le gustas"
**CTA:** "Mándaselo a tu amiga que sigue esperando ese mensaje" · "Etiqueta a quien hace esto" · "Guárdalo para tu próxima cita" · "Comenta MATCH o RED FLAG" · "Síguenos y que te flechen bien"
