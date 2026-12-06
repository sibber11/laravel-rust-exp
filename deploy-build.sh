#!/usr/bin/env bash
set -euo pipefail

REMOTE="${REMOTE:-sibberco@sibber.com.bd}"
REMOTE_DIR="${REMOTE_DIR:-rust.sibber.com.bd/public}"
LOCAL_BUILD="${LOCAL_BUILD:-public/build}"

if [ ! -d "$LOCAL_BUILD" ]; then
  echo "missing local build dir: $LOCAL_BUILD" >&2
  exit 1
fi

echo "deploy $LOCAL_BUILD -> $REMOTE:$REMOTE_DIR/build"

# upload to temp dir, then atomic-ish replace
scp -r "$LOCAL_BUILD" "$REMOTE:$REMOTE_DIR/build.tmp"

ssh "$REMOTE" "rm -rf '$REMOTE_DIR/build' && mv '$REMOTE_DIR/build.tmp' '$REMOTE_DIR/build'"

echo "done"
