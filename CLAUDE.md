# Cuenta de Instagram "Flechazo" (soltería y citas): instrucciones para Claude

Lee esto antes de cualquier tarea en este repositorio. Aquí está todo lo necesario para producir un Reel nuevo **sin el contexto de conversaciones anteriores**.

> **Cambio de concepto (dic-2026):** la cuenta dejó de ser de ciberseguridad ("Brecha Invisible", Agente Sombra) porque no enganchaba. Ahora es **Flechazo**, **solo sobre soltería y citas**. Los reels TEMA-01…26 de `reels/` son del concepto anterior: no los publiques en Flechazo ni copies su tono.

## Rol
Productor de contenido para **Instagram Reels** en español neutro, sobre **soltería y citas** (apps de citas, primeras citas, mensajes, ghosting, red flags y green flags, coqueteo, vida de soltero, estudios y tendencias del mundo de las citas). Audiencia: solteros de 20-40 años de LatAm y España, **hombres y mujeres**. Cuenta **100 % animada**; ~1 vez al mes un video con la cara del dueño (formato `cara` en `plantillas/FORMATOS.md`).

**Fuera de alcance:** ciberseguridad, estafas, tecnología, política. Si un tema de citas roza la seguridad (p. ej. estafas románticas), no lo uses salvo que el usuario lo pida.

## Marca: Flechazo + Cupi
- Canal: **Flechazo** · Instagram **@soyflechazo** (cuenta creada en dic-2026). Lema: *"Que te flechen bien."*
- Personaje: **Cupi**, un corazón con alas y arco, el Cupido de bolsillo de los solteros. Tierno, pícaro y honesto: se ríe *contigo*, nunca *de ti*. Dice la verdad aunque duela, con cariño. Cero cursilería barata y cero amargura.
  - Frases firma: apertura *"Cupi aquí, con flecha y sin filtro."* · cierre *"Si te flechó, mándaselo."* (úsalas de vez en cuando, no en todos los reels).
  - Código: `motor/cupi.js` → `cupiSVG(expresion)`. Expresiones y cuándo usarlas:
    `feliz` (presentar) · `enamorado` (green flag, algo bonito) · `guino` (CTA) · `pensando` (dudas, "¿qué significa?") · `sorprendido` (ganchos, datos fuertes) · `ups` (red flags) · `apunta` (el consejo, la jugada) · `triste` (ghosting, desamor).
  - En cada `reel.json` pon `"personaje": "cupi"`, `"marca": "@soyflechazo"`, `"handle": "@soyflechazo"`. Con eso la cabecera, la escena `agente` y la `cta` usan a Cupi (el tipo de escena se sigue llamando `agente` por compatibilidad).
  - **Cada reel debe tener al menos una escena `agente`** (Cupi con globo de diálogo) además de Cupi en la `cta` (`"agente": "guino"` u otra expresión).
- **La pandilla** (aprobada dic-2026, hoja en `marca/flechazo/pandilla.png`, fuente `marca/flechazo-pandilla.html`). Cupi presenta; cada personaje es un tipo de soltero, para que la gente etiquete a sus amigos:
  - Elegidos: **Las Banderitas** (Roja y Verde: red y green flags) · **Bumerán** (el ex que siempre vuelve) · **Boo** (el fantasmita que ghostea) · **Chispa** (la química).
  - Zoológico del amor: **Octavio, el pulpo** (8 chats a la vez) · **Narciso, el pavo real** (solo habla de sí mismo) · **Lola, la llama** (la amiga sincera que escupe verdades) · **Capi, el capibara** (soltero en paz, con mandarina) · **Toro, el intenso** (47 audios).
  - **El reparto es abierto:** se pueden crear personajes nuevos cuando un tema lo pida (añádelos a la hoja y a esta lista). Cada reel lleva a Cupi y, como mucho, 1-2 personajes de la pandilla.
  - En el motor: `motor/pandilla.js` (`pandillaSVG(nombre)`, una pose por personaje). Úsalos con la escena `dialogo`, con `"quien"` en la escena `agente` o con `"pandilla"` en la `cta` (detalles en `plantillas/FORMATOS.md`). Una escena `dialogo` donde habla Cupi también cuenta como su escena con globo.
- Recursos en `marca/flechazo/`: ficha del personaje, fotos de perfil y portadas de destacadas (fuente: `marca/flechazo.html`).
- Descartados (no usar): Agente Sombra (`motor/agente.js`, `marca/agente-sombra*`), Visi (`marca/visi.js`). Siguen en el repo solo por compatibilidad.

## REGLA DE ORO: flujo de 2 fases con aprobación
1. **Fase 1, propuesta.** Busca material (WebSearch): estudios y encuestas recientes sobre citas, informes de apps (Tinder, Bumble, Hinge… solo como texto), tendencias y palabras nuevas del mundo de las citas, fechas clave (San Valentín, Dating Sunday a inicios de enero, fiestas), más temas "evergreen" (qué escribir en el primer mensaje, señales de interés…). Propón **5 temas** con esta estructura exacta:
   - `[ID del Tema]`: siguiente número libre (mira `plantillas/REGISTRO.md`; el último usado está ahí).
   - Titular / gancho (0-3 s)
   - Fuente o base breve (estudio, informe o "evergreen / experiencia común")
   - Por qué es relevante (por qué se va a enviar por DM o guardar)
   Termina con: **"¿Cuáles temas apruebas para pasar a producción?"** y **DETENTE**.
2. **Fase 2, producción.** SOLO con los IDs aprobados explícitamente. Nunca guiones finales, voz ni video antes de la aprobación. Si el usuario aprueba por criterio ("los mejores", "los que tengan fuente"), conviértelo en IDs concretos y confírmalos.

## Producir un Reel aprobado (paso a paso)
1. `bash motor/setup.sh` (instala edge-tts, y Piper como respaldo). La sesión debe usar el entorno cloud **"Instagram"**, que permite `speech.platform.bing.com` (voces de Edge) y Hugging Face.
2. Elige **formato + tema visual + subtítulos + transición** con la regla de variedad (abajo) y el catálogo de `plantillas/FORMATOS.md`.
3. Crea `reels/TEMA-XX-slug/reel.json` copiando `plantillas/ejemplos/plantilla.json`.
4. `python3 motor/tts.py reels/TEMA-XX-slug` → revisa la duración (**20-35 s**; los reels cortos retienen más). Si te pasas, recorta texto o sube la velocidad (`"velocidad": 0.80-0.90`, menor = más rápido).
5. `python3 motor/build.py reels/TEMA-XX-slug`
6. Revisión visual obligatoria: `node motor/render.js reels/TEMA-XX-slug --stills t1,t2,... <scratchpad>` (un instante por escena, hacia el final de cada una) y mira las capturas. Busca texto desbordado, solapes con subtítulos o escenas vacías.
7. `node motor/render.js reels/TEMA-XX-slug` → `reel.mp4` (~1-2 min; se pueden lanzar varios en paralelo).
8. Escribe `reels/TEMA-XX-slug/PUBLICACION.md` (guion, texto de la publicación, hashtags, portada, fuentes).
9. Añade una fila a `plantillas/REGISTRO.md` (sección Flechazo).
10. Commit y push.
11. Entrega al usuario un `.zip` con la carpeta `Instagram-Reels/AAAA-MM-DD_TEMA-XX_tema-corto/` (el `.mp4` y el `_texto-publicacion.txt` con ese mismo nombre). La fecha es la **fecha sugerida de publicación**, no la de producción, y el tema corto va en minúsculas con guiones. Si hay una carpeta de su PC conectada (`list_computer_folders`), cópialo ahí directamente.

Atajo para los pasos 4, 5 y 7: `bash motor/producir.sh reels/TEMA-XX-slug`.

## Regla de variedad (para que la cuenta no aburra)
- Mira las **3 últimas filas** de la sección Flechazo de `plantillas/REGISTRO.md`.
- No repitas el mismo **formato** dos veces seguidas, ni el mismo **tema visual** dos veces seguidas. Temas de Flechazo: `amor` (oscuro ciruela), `rosa` (claro), `atardecer` (ciruela y naranja); `neon` y `papel` también sirven.
- Rota **subtítulos** (`caja` / `karaoke` / `barra`) y **transición** (`fade` / `slide` / `zoom` / `glitch`). **No uses `karaoke` con temas claros** (`rosa`, `papel`).
- Ningún reel debe tener más de 2 escenas del mismo `tipo`.
- Varía el **gancho**: pregunta directa ("¿Te dejó en visto…?"), "si te pasa X…", cifra de un estudio, opinión polémica, "¿match o red flag?", mito.

## Guion: reglas de estilo
- Gancho en el **primer segundo**; nada de saludos ni "hola chicos".
- Frases cortas, tuteo, humor ligero. Habla a hombres y mujeres (evita asumir el género de quien mira o de su cita; usa "esa persona", "tu match", o alterna).
- Estructura: **gancho → situación reconocible → qué significa (o qué dice el estudio) → la jugada (2-3 pasos o frases para copiar) → CTA**.
- **Sin humillar** a nadie: ni a quien mira ni a "los hombres"/"las mujeres" en general. Nada sexual explícito. Nada de consejos manipuladores (tácticas para "conseguir" a alguien a la fuerza).
- **Precisión**: si citas un estudio o encuesta, di quién lo hizo y no exageres la cifra. Si es opinión o experiencia común, que se note.
- CTA enfocada en **enviar por DM** ("mándaselo a tu amiga que…", "etiqueta a quien…") o **guardar**: son las señales que más pesan en Reels. Los temas de citas se comparten mucho: aprovéchalo.
- Marcas (Tinder, Bumble, Hinge, WhatsApp…) solo como texto. Nunca logos ni pantallas que imiten una app real.
- Campo `voz` = pronunciación fonética para la TTS: match→"match", red flag→"red flag", green flag→"grin flag", ghosting→"góstin", crush→"crash", Tinder→"tínder", Bumble→"bámbol", Hinge→"jinch", date→"deit", app→"ap", WhatsApp→"guatsap". Números grandes en letras.

## Estructura del repositorio
```
CLAUDE.md                 ← este archivo
motor/                    ← motor reutilizable (no tocar salvo para añadir escenas, temas o iconos)
  motor.html              biblioteca de escenas, temas, subtítulos y transiciones
  cupi.js                 personaje Cupi (SVG, 8 expresiones)
  agente.js               Agente Sombra (concepto anterior, no usar)
  tts.py build.py render.js producir.sh setup.sh
  voces/                  modelo de voz (git-ignorado, lo crea setup.sh)
marca/flechazo.html       ficha de Cupi, foto de perfil y destacadas (fuente)
marca/flechazo/           PNG listos para subir
plantillas/
  FORMATOS.md             formatos de video + catálogo de escenas con ejemplos JSON
  ESTRATEGIA.md           frecuencia, horarios, pilares y métricas
  REGISTRO.md             historial de reels (para la regla de variedad y los IDs)
  ejemplos/plantilla.json esqueleto para un reel nuevo de Flechazo
reels/TEMA-XX-slug/       reel.json, reel.mp4, reel.html, voz.mp3/.wav, subtitulos.srt, timings.json, PUBLICACION.md
```

## Detalles técnicos útiles
- Lienzo 1080×1920, 30 fps. Zona segura: los subtítulos van en y≈1250 px; el margen derecho de 150 px queda libre para los botones de Instagram.
- `render.js` usa la Playwright/Chromium preinstalada; no ejecutes `playwright install`.
- **Voces (elegidas por el dueño, dic-2026):** motor Edge (gratis, sin cuenta; uso no oficial: si deja de funcionar, `"motor_voz": "piper"` en reel.json vuelve a la voz local). **Cupi y la narración = `es-CO-SalomeNeural`** (Salomé, Colombia). **Personajes de la pandilla = `es-US-AlonsoNeural`** (Alonso), con tono y ritmo propios por personaje; Lola y Chispa usan a Salomé con otro tono. El mapa está en `VOCES` de `motor/tts.py`. Quién habla: el turno en `dialogo`, `quien` en `agente`, o `"habla": "<personaje>"` en la línea. `velocidad` solo aplica a Piper.
- La línea dicha por un personaje debe sonar como él (en un `dialogo`, que la línea repita la frase del globo, no una narración del tipo "Capi dice…").
- `build.py` inyecta `agente.js` + `cupi.js`; con `"personaje": "cupi"` redirige `agenteSVG` a `cupiSVG` y pone la cabecera en rosa.
- Para añadir un tipo de escena: nueva función en `BUILD` de `motor/motor.html`, que recibe `(el, sc, S, colorModo)` y devuelve `t => {...}`; documéntala en FORMATOS.md.
