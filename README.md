# 32 días para Elli

Regalo digital interactivo. React + TypeScript + Vite + Tailwind + Framer Motion.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`. La contraseña es la que está en `src/content/settings.json`.

## Desplegar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. Importa el repo en https://vercel.com/new — Vercel detecta Vite automáticamente.
3. Deploy. `vercel.json` ya está configurado para que las rutas de React Router funcionen.

## Editar contenido (sin tocar código)

Todo vive en `src/content/*.json`:

- `settings.json` — contraseña, nombres, fechas clave, textos del landing.
- `days.json` — los 32 capítulos: título, tipo de experiencia, frase de cierre, música, fondo.
- `letters.json` — cuerpo de cada carta (clave = número de día).
- `quotes.json`, `reasons.json`, `timeline.json`, `playlist.json`, `gallery.json`, `futureDreams.json`, `secrets.json`, `achievements.json`.

## Estado del proyecto

**Sin dependencias de fotos, audio de canciones ni video.** Los días que antes requerían archivos reales (galería, álbum, playlist navegable, video, lugares con fotos, quiz, línea de tiempo) fueron reemplazados o eliminados. Todo lo que queda es 100% texto, JSON editable, y funciona sin subir nada.

**Últimos ajustes de contenido:**
- **Día 10 — Una carta inesperada** (antes quiz).
- **Día 12 — Una carta más** (antes línea del tiempo).
- **Día 13 — Lo que me enamora de ti**: carta dedicada a eso.
- **Día 15 — Las palabras que te describen**: ahora son cualidades que inspiran (fortaleza, nobleza, disciplina, sensibilidad...), no palabras de recuerdos compartidos.
- **Día 19 — Lo que quiero que sepas**: carta larga y extensa sobre sus valores y la importancia de su vida, independiente de la relación.
- **Día 20 — Alguien tiene algo que decirte** (antes trivia): mismo formato que el día 29, pídele que te escriba para recibir un mensaje "de alguien más".
- **Día 25 — Tus valores, tu vida**: carta emocional sobre lo importante que es su vida tal como es.
- **Día 32 (finale)**: el cierre final ahora dice "Te mereces todo lo bonito del mundo, y eso te voy a dar. Espero que te guste la sorpresa." en vez de "Ve a la sala...".

**Los 32 días tienen un componente de experiencia real conectado, y los 20 secretos funcionan de verdad** (se pueden encontrar y quedan guardados en tu progreso).

**Contenido personal ya escrito por Edgar:** 20 razones, 50 cosas que amo, 100 razones del frasco, 150 frases, 100 sueños, 10 cartas (incluidas la del futuro y las nuevas de los días 10, 12, 13, 19, 25).

**Contenido en borrador — edítalo en el JSON correspondiente antes de publicar:**
- `poems.json` (días 4, 24, 28)
- `acrostics.json` (días 11, 23)
- `coupon.json` (día 7)
- `topMemories.json` (día 14)
- `timeCapsule.json` (día 18)
- `birthdayWishes.json` (día 5)
- `prideList.json` (día 21)
- `specialMessage.json` (días 20 y 29) — el texto exacto que la invita a escribirte, con contenido distinto en cada uno
- `wordcloud.json` (día 15)

**Sonidos opcionales que puedes agregar** (el código ya los reproduce si existen, y no pasa nada si no los subes): `public/sounds/open-letter.mp3`, `open-envelope.mp3`, `unlock.mp3`, `page-turn.mp3`, `secret.mp3`, `button.mp3`, y las pistas de `playlist.json` para la música ambiental por capítulo.


## Cambios recientes por día

- **Día 10** — antes quiz, ahora carta ("Una carta inesperada").
- **Día 12** — antes línea del tiempo, ahora carta.
- **Día 13** — sobre con una carta sobre qué te enamora de ella.
- **Día 15** — la nube de palabras ahora muestra cualidades que te inspiran de ella como persona (fortaleza, nobleza, disciplina...), no palabras de recuerdos.
- **Día 19** — carta larga y extensa sobre sus valores y la importancia de su vida, independiente de la relación.
- **Día 20** — antes trivia, ahora un mensaje de "alguien especial tiene algo que decirte" (igual que el día 29, pero con texto propio).
- **Día 25** — sobre con una carta emocional sobre sus valores y lo importante que es su vida.
- **Día 32 (finale)** — el cierre ya no dice "Ve a la sala...", ahora termina con "Te mereces todo lo bonito del mundo, y eso te voy a dar. Espero que te guste la sorpresa."

Como parte de esta limpieza, también quité el quiz/trivia y la línea del tiempo, que ya no se usan en ningún día — sus dos secretos (`primer-mensaje` y `clic-aniversario`) los reubiqué en "Tu vida en números" (día 8) y en el acróstico del día 23, así que los 20 secretos siguen intactos y encontrables.
