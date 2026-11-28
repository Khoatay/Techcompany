#!/usr/bin/env bash
# Runs on the VPS, called by install.sh.
set -euo pipefail
command -v node >/dev/null || apt-get install -y nodejs
major=$(node -p 'process.versions.node.split(".")[0]')
[ "$major" -ge 18 ] || { echo "Node $major qua cu, can >= 18"; exit 1; }
sed -i "s#/usr/bin/node#$(command -v node)#" /tmp/ke-vit-nghe.service

id kevit >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin kevit
install -d /opt/ke-vit-nghe /etc/ke-vit-nghe
install -m 644 /tmp/ke-vit-nghe.mjs /opt/ke-vit-nghe/ke-vit-nghe.mjs
install -m 644 /tmp/ke-vit-nghe.service /etc/systemd/system/ke-vit-nghe.service

if [ ! -s /etc/ke-vit-nghe/env ]; then
  read -rsp "Dan ma bot Telegram (khong hien chu): " TOKEN </dev/tty; echo
  read -rp "Da nhan 1 tin cho bot chua? Nhan xong bam Enter. " _ </dev/tty
  CHAT=$(curl -fsS "https://api.telegram.org/bot${TOKEN}/getUpdates" | node -e '
    let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s).result||[];
    const m=r.map(u=>(u.message||u.channel_post||{}).chat).filter(Boolean).pop();console.log(m?m.id:"")})')
  [ -n "$CHAT" ] || { echo "Khong thay chat id: hay nhan 1 tin cho bot roi chay lai"; exit 1; }
  umask 077
  printf 'TELEGRAM_BOT_TOKEN=%s\nTELEGRAM_CHAT_ID=%s\n' "$TOKEN" "$CHAT" > /etc/ke-vit-nghe/env
  unset TOKEN
fi
chmod 600 /etc/ke-vit-nghe/env

systemctl daemon-reload
systemctl enable --now ke-vit-nghe
systemctl restart ke-vit-nghe
sleep 1
curl -fsS 127.0.0.1:8790/api/health && echo " <- bo nhan chay OK"

CF=/etc/caddy/Caddyfile
if ! grep -q '127.0.0.1:8790' "$CF"; then
  cp "$CF" "$CF.bak-$(date +%Y%m%d%H%M%S)"
  sed -i '0,/^goldenducklab\.tech {/s//&\n\treverse_proxy \/api\/* 127.0.0.1:8790/' "$CF"
  if ! caddy validate --config "$CF" --adapter caddyfile >/dev/null 2>&1; then
    cp "$(ls -t "$CF".bak-* | head -1)" "$CF"; echo "Caddy loi, da tra lai file cu"; exit 1
  fi
fi
systemctl reload caddy
sleep 1
curl -fsS -X POST https://goldenducklab.tech/api/ke-vit-nghe -H 'content-type: application/json' \
  -H 'origin: https://goldenducklab.tech' \
  -d '{"industry":"Khác","task":"Tin thu tu lenh cai dat","frequency":"Hằng tuần","hours":"Chưa biết","currentTool":"Thu"}' \
  && echo " <- da gui 1 cau thu, xem Telegram"
