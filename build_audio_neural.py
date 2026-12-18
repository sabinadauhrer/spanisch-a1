# Erzeugt audio/<hash>.mp3 mit der Neural-Stimme es-ES-ElviraNeural (pip install edge-tts).
# Vorher: node build_audio.js (schreibt audio/list.tsv). Nur fehlende Dateien werden erzeugt.
import asyncio, os, sys, edge_tts
VOICE = 'es-ES-ElviraNeural'
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'audio')
rows = [l.rstrip('\n').split('\t', 1) for l in open(os.path.join(D, 'list.tsv'), encoding='utf-8') if l.strip()]
async def one(sem, h, t):
    out = os.path.join(D, h + '.mp3')
    if os.path.exists(out): return
    async with sem:
        for _ in range(4):
            try:
                await edge_tts.Communicate(t, VOICE, rate='-5%').save(out + '.tmp'); os.replace(out + '.tmp', out); return
            except Exception as e:
                err = e; await asyncio.sleep(2)
        print('FEHLER', h, t, err, file=sys.stderr)
async def main():
    sem = asyncio.Semaphore(6)
    await asyncio.gather(*(one(sem, h, t) for h, t in rows))
asyncio.run(main())
print(sum(f.endswith('.mp3') for f in os.listdir(D)), 'mp3')
