#!/usr/bin/env bash
# Motion3D AI-GLB-to-WebGPU Compression Pipeline (MIT)
# Compresses raw 15-40MB Tripo / Meshy / Hunyuan3D / Rodin .glb exports into ~1.0MB
# Grade-A mobile-ready WebGPU / WebGL2 assets using @gltf-transform/cli (Meshopt + WebP/KTX2).
#
# Usage:
#   bash optimize-ai-glb.sh input.glb [output.glb]
#
# Optional env overrides:
#   SIMPLIFY_RATIO=0.35      # Target triangle retention ratio (0.15..1.0; default 0.35)
#   SIMPLIFY_ERROR=0.001     # Max geometric error threshold (default 0.001)
#   MAX_TEX=1024             # Max texture width/height in px (default 1024; 512 for ultra-mobile)
#   WEBP_QUALITY=84          # WebP quality (default 84)
#   TEXTURE_FORMAT=webp      # webp (default, zero extra native tools) | ktx2 (requires toktx)
#   MESHOPT_LEVEL=medium     # medium (default, balanced) | high (smallest payload)

set -euo pipefail

if [ "${1:-}" = "" ] || [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ]; then
  echo "Usage: bash optimize-ai-glb.sh <input.glb> [output.glb]"
  echo "Env:   SIMPLIFY_RATIO=0.35 MAX_TEX=1024 WEBP_QUALITY=84 TEXTURE_FORMAT=webp|ktx2 MESHOPT_LEVEL=medium"
  exit 0
fi

INPUT="$1"
if [ ! -f "$INPUT" ]; then
  echo "[ai-glb] ERROR: Input file not found: $INPUT" >&2
  exit 1
fi

BASENAME="${INPUT%.glb}"
OUTPUT="${2:-${BASENAME}-webgpu-opt.glb}"

SIMPLIFY_RATIO="${SIMPLIFY_RATIO:-0.35}"
SIMPLIFY_ERROR="${SIMPLIFY_ERROR:-0.001}"
MAX_TEX="${MAX_TEX:-1024}"
WEBP_QUALITY="${WEBP_QUALITY:-84}"
TEXTURE_FORMAT="${TEXTURE_FORMAT:-webp}"
MESHOPT_LEVEL="${MESHOPT_LEVEL:-medium}"

if command -v gltf-transform >/dev/null 2>&1; then
  GT="gltf-transform"
elif command -v npx >/dev/null 2>&1; then
  GT="npx --yes @gltf-transform/cli"
else
  echo "[ai-glb] ERROR: Install Node.js + @gltf-transform/cli first: npm i -g @gltf-transform/cli" >&2
  exit 1
fi

TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/m3d-glb-opt.XXXXXX")"
cleanup() { rm -rf "$TMP_DIR"; }
trap cleanup EXIT

file_bytes() {
  if stat -f%z "$1" >/dev/null 2>&1; then
    stat -f%z "$1"
  else
    stat -c%s "$1"
  fi
}

BEFORE_BYTES="$(file_bytes "$INPUT")"
BEFORE_MB="$(awk "BEGIN { printf \"%.2f\", $BEFORE_BYTES / 1048576 }")"

echo "================================================================"
echo "[ai-glb] Input:  $INPUT (${BEFORE_MB} MB)"
echo "[ai-glb] Config: simplify=${SIMPLIFY_RATIO}, maxTex=${MAX_TEX}px, tex=${TEXTURE_FORMAT}, meshopt=${MESHOPT_LEVEL}"
echo "================================================================"

echo "[1/5] Welding duplicate vertices..."
$GT weld "$INPUT" "$TMP_DIR/01-welded.glb"

echo "[2/5] Simplifying dense AI mesh (ratio=${SIMPLIFY_RATIO}, error=${SIMPLIFY_ERROR})..."
$GT simplify "$TMP_DIR/01-welded.glb" "$TMP_DIR/02-simplified.glb" \
  --ratio "$SIMPLIFY_RATIO" --error "$SIMPLIFY_ERROR"

echo "[3/5] Pruning unused nodes and deduplicating accessors/materials..."
$GT prune "$TMP_DIR/02-simplified.glb" "$TMP_DIR/03-pruned.glb"
$GT dedup "$TMP_DIR/03-pruned.glb" "$TMP_DIR/04-dedup.glb"

echo "[4/5] Resizing & encoding textures (${MAX_TEX}px ${TEXTURE_FORMAT})..."
if [ "$TEXTURE_FORMAT" = "ktx2" ]; then
  $GT resize "$TMP_DIR/04-dedup.glb" "$TMP_DIR/04b-resized.glb" --width "$MAX_TEX" --height "$MAX_TEX"
  $GT uastc "$TMP_DIR/04b-resized.glb" "$TMP_DIR/05-tex.glb" --level 2 --zstd 18
else
  $GT webp "$TMP_DIR/04-dedup.glb" "$TMP_DIR/05-tex.glb" \
    --width "$MAX_TEX" --height "$MAX_TEX" --quality "$WEBP_QUALITY"
fi

echo "[5/5] Applying Meshopt geometry quantization & compression..."
mkdir -p "$(dirname "$OUTPUT")"
$GT meshopt "$TMP_DIR/05-tex.glb" "$OUTPUT" --level "$MESHOPT_LEVEL"

AFTER_BYTES="$(file_bytes "$OUTPUT")"
AFTER_MB="$(awk "BEGIN { printf \"%.2f\", $AFTER_BYTES / 1048576 }")"
SAVED_PCT="$(awk "BEGIN { printf \"%.1f\", (1 - ($AFTER_BYTES / ($BEFORE_BYTES > 0 ? $BEFORE_BYTES : 1))) * 100 }")"

GRADE="D (Mobile Blocker — reduce SIMPLIFY_RATIO or MAX_TEX=512)"
if [ "$AFTER_BYTES" -le 1258291 ]; then
  GRADE="A (Hero Ideal <= 1.2 MB)"
elif [ "$AFTER_BYTES" -le 2621440 ]; then
  GRADE="B (Acceptable <= 2.5 MB — use Poster-First lazy load)"
elif [ "$AFTER_BYTES" -le 5242880 ]; then
  GRADE="C (Heavy <= 5.0 MB — desktop only)"
fi

echo "================================================================"
echo "[ai-glb] Output: $OUTPUT (${AFTER_MB} MB, saved ${SAVED_PCT}%)"
echo "[ai-glb] Grade:  $GRADE"
echo "[ai-glb] Online companion: https://motion3d.dev/tools/glb-viewer-and-compressor/"
echo "================================================================"
