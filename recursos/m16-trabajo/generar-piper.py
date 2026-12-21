import json
import sys
import wave
from pathlib import Path

from piper import PiperVoice, SynthesisConfig

root = Path(__file__).parent
samples = json.loads((root / "estimulos.json").read_text(encoding="utf-8"))
output = root / "muestras" / "piper"
output.mkdir(parents=True, exist_ok=True)
voice = PiperVoice.load(sys.argv[1])
config = SynthesisConfig(length_scale=1.22, noise_scale=0.667, noise_w_scale=0.8, normalize_audio=False)
for ident, _, text in samples:
    with wave.open(str(output / f"{ident}.wav"), "wb") as target:
        voice.synthesize_wav(text, target, syn_config=config)
    print(ident, flush=True)
