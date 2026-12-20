"""Genera los audios MP3 de la app con voces neuronales suizas (Microsoft Edge TTS).

Uso (desde la carpeta del proyecto):
    python -m pip install edge-tts
    python tools/generate_audio.py

Solo crea los archivos que faltan, así que puedes ejecutarlo de nuevo tras añadir contenido.
El nombre de cada archivo es el hash FNV-1a (32 bits) del texto, igual que calcula app.js.
"""
import asyncio
import json
import os
import subprocess
import sys

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = {
    'fr': {'default': 'fr-CH-ArianeNeural', 'male': 'fr-CH-FabriceNeural'},
    'de': {'default': 'de-CH-LeniNeural', 'male': 'de-CH-JanNeural'},
}
MALE_SPEAKERS = {'Client', 'Gast'}
RATE = '-5%'


def fnv1a(text: str) -> str:
    h = 0x811C9DC5
    for b in text.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f'{h:08x}'


async def make(item, sem, stats):
    lang = item['lang']
    out = os.path.join(ROOT, 'audio', lang, fnv1a(item['key']) + '.mp3')
    if os.path.exists(out) and os.path.getsize(out) > 0:
        stats['skip'] += 1
        return
    voice = VOICES[lang]['male' if item.get('speaker') in MALE_SPEAKERS else 'default']
    async with sem:
        for attempt in range(3):
            try:
                await edge_tts.Communicate(item['speak'], voice, rate=RATE).save(out)
                stats['new'] += 1
                return
            except Exception as e:  # reintenta errores de red puntuales
                if attempt == 2:
                    stats['fail'].append(f"{item['key']}: {e}")
                await asyncio.sleep(1.5)


async def main():
    raw = subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'texts.js')])
    items = json.loads(raw.decode('utf-8'))
    for lang in VOICES:
        os.makedirs(os.path.join(ROOT, 'audio', lang), exist_ok=True)
    stats = {'new': 0, 'skip': 0, 'fail': []}
    sem = asyncio.Semaphore(8)
    await asyncio.gather(*(make(it, sem, stats) for it in items))
    print(f"Textos: {len(items)} · nuevos: {stats['new']} · ya existían: {stats['skip']} · fallos: {len(stats['fail'])}")
    for f in stats['fail']:
        print('  FALLO', f)
    sys.exit(1 if stats['fail'] else 0)


if __name__ == '__main__':
    asyncio.run(main())
