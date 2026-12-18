#!/bin/zsh
# Erzeugt alle Audios neu (nur fehlende). Braucht node und: pip install edge-tts
cd "${0:A:h}"
node build_audio.js
python3 build_audio_neural.py
