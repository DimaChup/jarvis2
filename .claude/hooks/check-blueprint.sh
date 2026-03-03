#!/bin/bash
# PostToolUse hook: remind to update blueprints after editing key files.
# Adapted for Windows (no jq) — uses grep/sed.

INPUT=$(cat)

# Extract file_path without jq
FILE_PATH=$(echo "$INPUT" | grep -o '"file_path"[[:space:]]*:[[:space:]]*"[^"]*"' | sed 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/' 2>/dev/null)

[ -z "$FILE_PATH" ] && exit 0

# Normalise path: backslashes to forward, lowercase
NORM=$(echo "$FILE_PATH" | tr '\\' '/' | tr '[:upper:]' '[:lower:]')

# Project-specific file → blueprint mappings
if [[ "$NORM" == *"components/overview"* ]]; then
  echo "BLUEPRINT: Overview page changed -> update docs/overview-page.md" >&2
elif [[ "$NORM" == *"components/sidebar"* ]]; then
  echo "BLUEPRINT: Sidebar changed -> update docs/dashboard.md" >&2
elif [[ "$NORM" == *"/app.jsx"* ]]; then
  echo "BLUEPRINT: App shell changed -> update docs/dashboard.md" >&2
elif [[ "$NORM" == *"components/"*".jsx"* ]]; then
  COMPONENT=$(basename "$FILE_PATH" .jsx | tr '[:upper:]' '[:lower:]')
  echo "BLUEPRINT: component changed -> check if docs/${COMPONENT}.md needs updating. If >500 lines and no blueprint, create one." >&2
elif [[ "$NORM" == *"architecture.md"* || "$NORM" == *"claude.md"* ]]; then
  # Don't nag about updating docs when editing docs themselves
  :
elif [[ "$NORM" == *".md"* ]]; then
  # Any other markdown — no action needed
  :
fi

exit 0
