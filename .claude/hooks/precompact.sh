#!/bin/bash
# PreCompact hook: preserve critical session state before auto-compaction.
# Adapted for Windows (no jq) — uses grep/sed for JSON parsing.

INPUT=$(cat)

# Extract fields without jq
SESSION_ID=$(echo "$INPUT" | grep -o '"session_id"[[:space:]]*:[[:space:]]*"[^"]*"' | sed 's/.*"session_id"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/' 2>/dev/null)
TRIGGER=$(echo "$INPUT" | grep -o '"trigger"[[:space:]]*:[[:space:]]*"[^"]*"' | sed 's/.*"trigger"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/' 2>/dev/null)
TRANSCRIPT_PATH=$(echo "$INPUT" | grep -o '"transcript_path"[[:space:]]*:[[:space:]]*"[^"]*"' | sed 's/.*"transcript_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/' 2>/dev/null)
CWD=$(echo "$INPUT" | grep -o '"cwd"[[:space:]]*:[[:space:]]*"[^"]*"' | sed 's/.*"cwd"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/' 2>/dev/null)

[ -z "$SESSION_ID" ] && SESSION_ID="unknown"
[ -z "$TRIGGER" ] && TRIGGER="auto"
[ -z "$CWD" ] && CWD="$(pwd)"

BACKUP_DIR="$CWD/.claude/compaction-backups"
mkdir -p "$BACKUP_DIR"
TIMESTAMP=$(date '+%Y-%m-%d_%H-%M-%S')
BACKUP_FILE="$BACKUP_DIR/pre-compact-${TIMESTAMP}.txt"

{
  echo "=== PreCompact Backup ==="
  echo "Session: $SESSION_ID"
  echo "Trigger: $TRIGGER"
  echo "Time: $(date '+%Y-%m-%d %H:%M:%S')"
  echo ""

  echo "=== Key Project Files ==="
  echo "CLAUDE.md, ARCHITECTURE.md, brain-dump.md, CHAT_INITIATION.md"
  echo ""

  echo "=== Recent Modifications (last 10 changed files) ==="
  cd "$CWD" 2>/dev/null
  find . -name "*.jsx" -o -name "*.js" -o -name "*.md" -o -name "*.py" -o -name "*.ipynb" 2>/dev/null | \
    xargs ls -t 2>/dev/null | head -10
  echo ""

  echo "=== Git Status ==="
  cd "$CWD" 2>/dev/null && git diff --stat HEAD 2>/dev/null | tail -n 20 || echo "(not a git repo)"
} > "$BACKUP_FILE" 2>/dev/null

# Keep last 10 backups
ls -t "$BACKUP_DIR"/pre-compact-*.txt 2>/dev/null | tail -n +11 | xargs rm -f 2>/dev/null

echo "PreCompact: Session state backed up to $BACKUP_FILE" >&2
exit 0
