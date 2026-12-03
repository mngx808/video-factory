#!/usr/bin/env bash
set -euo pipefail

DRIVE="/content/drive/MyDrive/Colab_Factory"
L3="$DRIVE/cache/lesson_03_v4_light"
CHUNKS_DRIVE="$L3/chunks"
OUT_MP4="$DRIVE/Lesson_Videos/lesson_03_apis_json_ar_v4_modern_light.mp4"
LOCAL_PARTS="/content/l3_parts"

mkdir -p "$CHUNKS_DRIVE" "$LOCAL_PARTS" "$DRIVE/Lesson_Videos"

# 1) Fast-Unpack cached Remotion Studio if needed
if [ ! -x /content/remotion_studio/node_modules/.bin/remotion ]; then
  tar -xzf "$DRIVE/remotion_studio.tar.gz" -C /content
fi

# 2) Sync Lesson 3 src, local Cairo fonts, and QC-passed audio to local SSD
rm -rf /content/remotion_studio/src /content/remotion_studio/public
mkdir -p /content/remotion_studio/src /content/remotion_studio/public/fonts /content/remotion_studio/public/audio
cp -r "$L3/src/"* /content/remotion_studio/src/
cp "$DRIVE/cache/fonts/Cairo-"*.ttf /content/remotion_studio/public/fonts/
cp "$L3/audio/"*.wav /content/remotion_studio/public/audio/
cp "$L3/audio/"*.mp3 /content/remotion_studio/public/audio/

# 3) Read exact 3-scene frame ranges from timings.json
read -r P1_RANGE P2_RANGE P3_RANGE < <(python3 -c '
import json
t = json.load(open("/content/remotion_studio/src/timings.json"))
c = t["chunks"]
print(str(c["part1"][0])+"-"+str(c["part1"][1]), str(c["part2"][0])+"-"+str(c["part2"][1]), str(c["part3"][0])+"-"+str(c["part3"][1]))
')
echo "CHUNK_RANGES: part1=$P1_RANGE part2=$P2_RANGE part3=$P3_RANGE"

export PATH="/tools/node/bin:$PATH"
cd /content/remotion_studio

render_chunk() {
  local NAME="$1"
  local RANGE="$2"
  local DRIVE_PART="$CHUNKS_DRIVE/${NAME}.mp4"
  local LOCAL_PART="$LOCAL_PARTS/${NAME}.mp4"

  if [ -s "$DRIVE_PART" ]; then
    cp "$DRIVE_PART" "$LOCAL_PART"
    echo "[CACHE_HIT] $NAME.mp4 copied from Drive"
    return
  fi

  echo "[RENDER_START] $NAME ($RANGE)"
  ./node_modules/.bin/remotion render src/index.js Lesson3Light4x5 "$LOCAL_PART" \
    --frames="$RANGE" --codec=h264 --pixel-format=yuv420p --crf=20 --concurrency=2 --log=error
  cp "$LOCAL_PART" "$DRIVE_PART"
  sync
  echo "[CACHED_DRIVE] $NAME.mp4 ($(du -h "$DRIVE_PART" | cut -f1))"
}

render_chunk "part1" "$P1_RANGE"
render_chunk "part2" "$P2_RANGE"
render_chunk "part3" "$P3_RANGE"

# 4) Merge chunks losslessly via ffmpeg concat (-c copy + faststart)
cat << 'LIST' > "$LOCAL_PARTS/concat.txt"
file '/content/l3_parts/part1.mp4'
file '/content/l3_parts/part2.mp4'
file '/content/l3_parts/part3.mp4'
LIST

LOCAL_FINAL="/content/lesson_03_apis_json_ar_v4_modern_light.mp4"
ffmpeg -y -v error -f concat -safe 0 -i "$LOCAL_PARTS/concat.txt" -c copy -movflags +faststart "$LOCAL_FINAL"
cp "$LOCAL_FINAL" "$OUT_MP4"
sync

echo "=== FINAL FFPROBE ==="
ffprobe -v error -show_entries format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate -of default=nw=1 "$OUT_MP4"
echo "BUILD_COMPLETE: $OUT_MP4"
