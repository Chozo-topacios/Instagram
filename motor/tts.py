"""Narración a partir de reels/<ID>/reel.json -> voz.wav, timings.json, subtitulos.srt.
Uso: python3 motor/tts.py reels/<ID>

Motores ("motor_voz" en reel.json):
  - "edge"  (por defecto): voces neuronales de Microsoft Edge, una voz por personaje (ver VOCES).
            Necesita salida a speech.platform.bing.com (entorno "Instagram") y el paquete edge-tts.
  - "piper": voz local es_MX-claude-high (sin red; la de los primeros reels).
Quién habla cada línea: escena `dialogo` -> el personaje del turno; escena `agente` con "quien" -> ese
personaje; el resto -> Cupi/narración. Se puede forzar por línea con "habla": "<personaje>".
"""
import json, sys, wave, io, os, subprocess, tempfile, asyncio
from pathlib import Path

reel = Path(sys.argv[1]).resolve()
spec = json.loads((reel / "reel.json").read_text())
here = Path(__file__).resolve().parent
MOTOR = spec.get("motor_voz", "edge")
GAP_SAME, GAP_SCENE, LEAD, TAIL = 0.12, 0.35, 0.25, 1.4
RATE = 24000

# Voz de cada personaje (Edge). rate/pitch en formato edge-tts.
SALOME, ALONSO = "es-CO-SalomeNeural", "es-US-AlonsoNeural"
VOCES = {
    "cupi":       (SALOME, "+8%", "+0Hz"),
    "lola":       (SALOME, "+2%", "-6Hz"),
    "chispa":     (SALOME, "+16%", "+12Hz"),
    "banderitas": (ALONSO, "+12%", "+8Hz"),
    "bumeran":    (ALONSO, "+4%", "+0Hz"),
    "boo":        (ALONSO, "+0%", "+14Hz"),
    "octavio":    (ALONSO, "+12%", "+4Hz"),
    "narciso":    (ALONSO, "+0%", "-4Hz"),
    "capi":       (ALONSO, "-6%", "-8Hz"),
    "toro":       (ALONSO, "+14%", "-10Hz"),
}
VOCES.update({k: tuple(v) for k, v in spec.get("voces", {}).items()})
DEFAULT = (ALONSO, "+6%", "+0Hz")

def hablante(sc, li, ln):
    if ln.get("habla"): return ln["habla"]
    if sc["tipo"] == "dialogo":
        t = (sc.get("turnos") or [])[li] if li < len(sc.get("turnos") or []) else {}
        return sc.get(t.get("quien", "izq"), "cupi")
    if sc["tipo"] == "agente" and sc.get("quien"): return sc["quien"]
    return "cupi"

def pcm_de_wav(path):
    with wave.open(str(path), "rb") as r: return r.readframes(r.getnframes())

if MOTOR == "edge":
    import edge_tts
    os.environ.setdefault("SSL_CERT_FILE", "/root/.ccr/ca-bundle.crt")
    PROXY = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    tmp = Path(tempfile.mkdtemp())
    def sintetiza(texto, quien):
        voz, rate, pitch = VOCES.get(quien, DEFAULT)
        mp3, wav = tmp / "l.mp3", tmp / "l.wav"
        for intento in range(4):
            try:
                asyncio.run(edge_tts.Communicate(texto, voz, rate=rate, pitch=pitch, proxy=PROXY).save(str(mp3)))
                break
            except Exception as e:
                if intento == 3: sys.exit(f"Edge TTS falló ({e}). ¿Está permitido speech.platform.bing.com?")
        trim = "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(mp3), "-af", trim, "-ar", str(RATE), "-ac", "1", "-sample_fmt", "s16", str(wav)], check=True)
        return pcm_de_wav(wav)
else:
    from piper import PiperVoice, SynthesisConfig
    model = os.environ.get("PIPER_MODEL") or str(here / "voces" / "vits-piper-es_MX-claude-high" / "es_MX-claude-high.onnx")
    if not Path(model).exists(): sys.exit(f"No encuentro el modelo de voz en {model}. Ejecuta: bash motor/setup.sh")
    voice = PiperVoice.load(model); RATE = 22050
    cfg = SynthesisConfig(length_scale=spec.get("velocidad", 0.86), noise_scale=0.6, noise_w_scale=0.8)
    def sintetiza(texto, quien):
        buf = io.BytesIO()
        with wave.open(buf, "wb") as w: voice.synthesize_wav(texto, w, syn_config=cfg)
        buf.seek(0)
        with wave.open(buf, "rb") as r: return r.readframes(r.getnframes())

sw = 2; pcm_all, t, timeline, first = bytearray(), LEAD, [], True
for si, sc in enumerate(spec["escenas"]):
    for li, ln in enumerate(sc["lineas"]):
        quien = hablante(sc, li, ln)
        pcm = sintetiza(ln.get("voz") or ln["texto"], quien)
        gap = LEAD if first else (GAP_SAME if li else GAP_SCENE)
        pcm_all += b"\x00" * int(gap * RATE) * sw
        if not first: t += gap
        first = False
        d = len(pcm) / sw / RATE
        timeline.append({"scene": si, "text": ln["texto"], "start": round(t, 3), "end": round(t + d, 3), "habla": quien})
        pcm_all += pcm; t += d
pcm_all += b"\x00" * int(TAIL * RATE) * sw
total = t + TAIL
with wave.open(str(reel / "voz.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(sw); w.setframerate(RATE); w.writeframes(bytes(pcm_all))
(reel / "timings.json").write_text(json.dumps({"duration": round(total, 3), "lines": timeline}, ensure_ascii=False, indent=1))
def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
(reel / "subtitulos.srt").write_text("\n".join(f"{i+1}\n{ts(l['start'])} --> {ts(l['end'])}\n{l['text']}\n" for i, l in enumerate(timeline)))
print(f"duración total: {total:.2f}s  (objetivo 20–35 s) · motor: {MOTOR}")
for l in timeline: print(f"{l['start']:6.2f}-{l['end']:6.2f} [esc {l['scene']}] ({l['habla']}) {l['text']}")
