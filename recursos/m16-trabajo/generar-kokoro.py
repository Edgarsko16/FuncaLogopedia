import json
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline

root = Path(__file__).parent
samples = json.loads((root / "estimulos.json").read_text(encoding="utf-8"))
output = root / "muestras" / "kokoro"
output.mkdir(parents=True, exist_ok=True)
pipeline = KPipeline(lang_code="e", repo_id="hexgrad/Kokoro-82M", device="cpu")
for ident, _, text in samples:
    parts = [result.audio.numpy() for result in pipeline(text, voice="ef_dora", speed=0.82)]
    if not parts:
        raise RuntimeError(f"No se generó {ident}")
    sf.write(output / f"{ident}.wav", np.concatenate(parts), 24000, subtype="PCM_16")
    print(ident, flush=True)
