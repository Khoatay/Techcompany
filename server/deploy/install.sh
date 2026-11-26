#!/usr/bin/env bash
# Installs the Ke Vit nghe receiver on the VPS. Run from the repo root on your own machine:
#   bash server/deploy/install.sh
# The bot token is typed on the VPS (hidden), never stored in the repo.
set -euo pipefail
HOST="${HOST:-root@72.61.123.139}"
KEY="${KEY:-$HOME/.ssh/goldenduck_vps}"
DIR="$(cd "$(dirname "$0")/.." && pwd)"

scp -i "$KEY" "$DIR/ke-vit-nghe.mjs" "$DIR/deploy/ke-vit-nghe.service" "$DIR/deploy/remote.sh" "$HOST:/tmp/"
ssh -t -i "$KEY" "$HOST" "bash /tmp/remote.sh"
