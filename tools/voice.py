"""Regenerate the sample lesson's Japanese sentence audio from the marked-up text."""
import asyncio
from pathlib import Path
import re
import edge_tts

root = Path(__file__).resolve().parents[1] / "public"
voices = dict(b="ja-JP-NanamiNeural", n="ja-JP-KeitaNeural", m="ja-JP-KeitaNeural", r="ja-JP-KeitaNeural", a="ja-JP-NanamiNeural")
async def render(record, limit):
    key, voice, jp, *rest = record.split("|")
    path = root / "audio" / (key + ".mp3")
    if path.exists() and path.stat().st_size > 1500:
        return
    text = rest[3] if len(rest)>3 else re.sub(r"\[.*?\]|/", "", jp)
    text = text.replace("陳夏", "チェン シア").replace("青凪町", "あおなぎちょう").replace("海野", "うみの").replace("葵", "あおい").replace("蓮", "れん")
    async with limit:
        for i in range(3):
            try:
                tmp = path.with_suffix(".tmp")
                await edge_tts.Communicate(text, voices[voice],rate="-12%" if voice!="r" else "-3%").save(str(tmp))
                if tmp.stat().st_size>1500:
                    tmp.replace(path)
                    return
            except Exception as e:
                print(key, str(e)[:85])
            await asyncio.sleep(1+i)
        raise RuntimeError(key)
async def main():
    (root/"audio").mkdir(exist_ok=True)
    rows=(root/"lines.js").read_text(encoding="utf-8-sig").split(chr(96))[1].strip().splitlines()
    limit=asyncio.Semaphore(4)
    await asyncio.gather(*(render(row,limit) for row in rows))
    print(len(rows),"clips")
if __name__=="__main__":
    asyncio.run(main())
