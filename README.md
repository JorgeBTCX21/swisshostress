# SwissHostress 🇨🇭

App para aprender **francés (Suiza romanda)** y **alemán suizo** orientada a hostelería: recepción, restaurante/bar y gestión de eventos.

## Qué incluye
- 2 secciones: **Turismo y hostelería** e **Ingeniería** (sensores y medición de presión), cada una en francés y alemán, con 5 niveles (A1, A2, B1, B2, C1).
- Por nivel: 4 unidades (Recepción, Restaurante, Eventos y Especial Suiza / Schwiizerdütsch) + 1 texto largo.
- Juegos: elegir significado, traducir, escuchar y elegir, **dictado (escucha y escribe la palabra que falta)**, ordenar frases.
- Lecturas con 3 modos: leer con audio, **escucha y completa los huecos**, preguntas de comprensión.
- Gamificación: XP, estrellas por unidad, racha diaria, objetivo diario, rangos, repaso de errores.
- Funciona sin conexión y se guarda en la pantalla de inicio del iPhone (PWA).

## Probar en el ordenador
```
python -m http.server 8765
```
y abre http://localhost:8765

## Instalar en el iPhone
La app tiene que estar publicada en una dirección https (por ejemplo GitHub Pages o Netlify). Después:
1. Abre la dirección en **Safari**.
2. Botón **Compartir** › **Añadir a pantalla de inicio**.

## Añadir o cambiar contenido
Edita `data/fr.js` y `data/de.js`. En las frases, la palabra entre `[corchetes]` es la que se oculta en el dictado.
Tras cambiar algo, sube el número de `CACHE` en `sw.js` para que el iPhone descargue la versión nueva.

## Audio
Los audios son MP3 grabados con voces neuronales suizas (Microsoft Edge TTS): **fr-CH Ariane/Fabrice** y **de-CH Leni/Jan**. Están en `audio/fr` y `audio/de`; cada archivo se llama con el hash del texto.
Si añades o cambias frases, genera los audios que falten con:
```
python -m pip install edge-tts
python tools/generate_audio.py
```
Si faltara algún MP3, la app usa la voz del iPhone como respaldo. No existen voces sintéticas de dialecto suizo alemán, así que el audio de las unidades *Schwiizerdütsch* es aproximado.
