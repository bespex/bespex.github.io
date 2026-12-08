#!/bin/sh
# Makes the format page of Shoqe (/shoqe/format/) from apps/shoqe/FORMAT.md of the Qiew repository,
# the text `shoqe --format` prints. Run after that file changed: scripts/shoqe-format.sh [path to Qiew]
set -e
cd "$(dirname "$0")/.."
qiew=${1:-../Qiew}
src=$qiew/apps/shoqe/FORMAT.md
{
  echo "---"
  echo "layout: ../../layouts/Format.astro"
  echo "app: shoqe"
  echo "title: $(sed -n '1s/^# //p' "$src")"
  echo "description: \"How to write a presentation for Shoqe: Markdown in the format of Marp, with slides, directives, classes, images and notes, and a complete example.\""
  echo "---"
  echo
  echo "<!-- Made by scripts/shoqe-format.sh from Qiew, apps/shoqe/FORMAT.md; change it there. -->"
  echo
  echo "This is what \`shoqe --format\` prints."
  sed '1d' "$src"
} > src/pages/shoqe/format.md
echo src/pages/shoqe/format.md
