from ninja import File, Form, Router
from ninja.files import UploadedFile
import whisper
import tempfile

router = Router()

import torch
model = whisper.load_model("small")  # Use a more accurate model for Mongolian
if torch.cuda.is_available():
    model = model.to("cuda")

@router.post("/whisper/transcribe/")
def transcribe_audio(request, audio: UploadedFile = File(...)):
    # Save uploaded audio to a temp file
    with tempfile.NamedTemporaryFile(delete=True, suffix=".wav") as tmp:
        for chunk in audio.chunks():
            tmp.write(chunk)
        tmp.flush()
        result = model.transcribe(tmp.name, language="mn")
    return {"text": result["text"]}
