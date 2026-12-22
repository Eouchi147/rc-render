# setup.sh: once per session. The recogniser (word check), its model in /tmp/asr, and ImageMagick for contact sheets.
mkdir -p /tmp/asr; pip install -q sherpa-onnx numpy 2>/dev/null &
[ -e /tmp/asr/m ] || (cd /tmp/asr; curl -sSL --retry 3 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8.tar.bz2 | tar xj && ln -sfn sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8 m) &
command -v montage >/dev/null || (apt-get update -qq; apt-get install -y -qq imagemagick >/dev/null) &
wait; ls /tmp/asr/m | head -3; python3 -c "import sherpa_onnx; print('recogniser ok')"; command -v montage ffmpeg
