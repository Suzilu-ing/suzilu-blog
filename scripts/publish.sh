#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

IMG_DIR="public/images"
MAX_DIM=1600
MAX_BYTES=819200 # 800KB

echo "==> 1. 检查并压缩大图 ($IMG_DIR)..."
if [ -d "$IMG_DIR" ]; then
  while IFS= read -r -d '' img; do
    ext="${img##*.}"
    ext_lower="$(echo "$ext" | tr '[:upper:]' '[:lower:]')"
    case "$ext_lower" in
      jpg|jpeg|png) ;;
      *) continue ;;
    esac

    width=$(sips -g pixelWidth "$img" 2>/dev/null | awk '/pixelWidth/{print $2}')
    height=$(sips -g pixelHeight "$img" 2>/dev/null | awk '/pixelHeight/{print $2}')
    size=$(stat -f%z "$img")

    if [ -z "${width:-}" ] || [ -z "${height:-}" ]; then
      continue
    fi

    if [ "$width" -gt "$MAX_DIM" ] || [ "$height" -gt "$MAX_DIM" ]; then
      echo "  缩放压缩: $img (${width}x${height})"
      if [ "$ext_lower" = "png" ]; then
        sips -Z "$MAX_DIM" "$img" >/dev/null
      else
        sips -Z "$MAX_DIM" -s formatOptions 82 "$img" >/dev/null
      fi
    elif [ "$size" -gt "$MAX_BYTES" ] && [ "$ext_lower" != "png" ]; then
      echo "  体积压缩: $img ($((size / 1024))KB)"
      sips -s formatOptions 80 "$img" >/dev/null
    fi
  done < <(find "$IMG_DIR" -type f -print0)
fi

echo "==> 2. 检查内容改动..."
if [ -z "$(git status --porcelain content public/images)" ]; then
  echo "没有检测到 content/ 或 public/images/ 下的新改动，跳过发布。"
  exit 0
fi

MSG="${1:-content: update $(date '+%Y-%m-%d %H:%M')}"

echo "==> 3. 提交并推送至远程仓库..."
git add content public/images
git commit -m "$MSG"
git push

echo "==> 发布完成！Vercel 将在约 30 秒内自动部署上线。"
