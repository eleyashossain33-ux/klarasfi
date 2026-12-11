import asyncio
import json
from pathlib import Path
import edge_tts
from gtts import gTTS

JOBS_PATH = Path("scripts/audio_jobs.json")
AUDIO_DIR = Path("public/audio")
MANIFEST_PATH = Path("src/data/audioManifest.json")


async def try_edge_tts(text: str, voice: str, out_file: Path) -> bool:
    try:
        communicate = edge_tts.Communicate(text, voice)
        await asyncio.wait_for(communicate.save(str(out_file)), timeout=6.0)
        return out_file.exists() and out_file.stat().st_size > 100
    except Exception:
        if out_file.exists() and out_file.stat().st_size == 0:
            out_file.unlink(missing_ok=True)
        return False


def try_gtts(text: str, out_file: Path) -> bool:
    try:
        tts = gTTS(text=text, lang="sv", tld="se", slow=False)
        tts.save(str(out_file))
        return out_file.exists() and out_file.stat().st_size > 100
    except Exception as err:
        print(f"gTTS failed for {out_file.name}: {err}", flush=True)
        return False


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    jobs = json.loads(JOBS_PATH.read_text(encoding="utf-8"))
    manifest = {}
    edge_failed_once = False

    for idx, item in enumerate(jobs, 1):
        out_file = AUDIO_DIR / f"{item['id']}.mp3"
        if out_file.exists() and out_file.stat().st_size > 100:
            manifest[item["spoken"]] = f"/audio/{item['id']}.mp3"
            continue

        ok = False
        if not edge_failed_once:
            ok = await try_edge_tts(item["spoken"], item["voice"], out_file)
            if not ok:
                edge_failed_once = True

        if not ok:
            ok = await asyncio.to_thread(try_gtts, item["spoken"], out_file)

        if ok:
            manifest[item["spoken"]] = f"/audio/{item['id']}.mp3"
        print(f"[{idx}/{len(jobs)}] {item['id']} -> {'OK' if ok else 'FAIL'}", flush=True)

    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Manifest ready: {len(manifest)}/{len(jobs)} Swedish MP3 clips.", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
