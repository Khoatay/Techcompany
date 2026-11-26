#!/usr/bin/env bash
# Builds the site and swaps it in on the VPS, keeping the previous version as a backup.
#   bash server/deploy/deploy-web.sh
set -euo pipefail
HOST="${HOST:-root@72.61.123.139}"
KEY="${KEY:-$HOME/.ssh/goldenduck_vps}"
cd "$(dirname "$0")/../.."

npm run build
tar -czf /tmp/goldenducklab-dist.tgz -C dist .
scp -i "$KEY" /tmp/goldenducklab-dist.tgz "$HOST:/tmp/"
ssh -i "$KEY" "$HOST" 'set -e
W=/var/www/goldenducklab
rm -rf $W.new; mkdir -p $W.new && tar -xzf /tmp/goldenducklab-dist.tgz -C $W.new
test -f $W.new/index.html && test -f $W.new/gui-van-de/index.html
chmod -R a+rX $W.new
B=$W.bak-$(date +%Y%m%d%H%M%S)
mv $W $B && mv $W.new $W
echo "WEB-OK (ban cu: $B)"'
curl -fsS https://goldenducklab.tech/gui-van-de/ | grep -q 'api/ke-vit-nghe' && echo "FORM-MOI-OK"
