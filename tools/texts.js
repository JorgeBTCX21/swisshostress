// Lista todos los textos que necesitan audio (palabras, frases y párrafos de las lecturas).
// Uso: node tools/texts.js  → imprime JSON [{ lang, key, speak, speaker }]
// "key" es el texto tal y como lo muestra la app (de él sale el nombre del archivo).
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['data/fr.js', 'data/de.js', 'data/fr-advanced.js', 'data/de-advanced.js', 'data/fr-eng.js', 'data/de-eng.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
}

const clean = (s) => String(s).replace(/[\[\]]/g, '').trim();
const SPEAKER = /^(Serveuse|Client|Cliente|Servicemitarbeiterin|Gast)\s?:\s*/;
const out = new Map();
function add(lang, text, isPara) {
  const key = clean(text);
  if (!key) return;
  let speak = key, speaker = null;
  if (isPara) {
    const m = SPEAKER.exec(key);
    if (m) { speaker = m[1]; speak = key.slice(m[0].length); }
  }
  out.set(lang + '|' + key, { lang, key, speak, speaker });
}

for (const course of [ctx.window.COURSE_FR, ctx.window.COURSE_DE, ctx.window.COURSE_FR_ENG, ctx.window.COURSE_DE_ENG]) {
  const lang = course.audio || course.id;
  for (const lv of course.levels) {
    for (const u of lv.units) {
      for (const it of [...u.words, ...u.phrases]) add(lang, it.t);
    }
    if (lv.reading) lv.reading.text.split('\n').filter((p) => p.trim()).forEach((p) => add(lang, p, true));
  }
}
// Frases de prueba de Ajustes
add('fr', "Bonjour et bienvenue à l'hôtel !");
add('de', 'Grüezi und herzlich willkommen im Hotel!');

process.stdout.write(JSON.stringify([...out.values()]));
