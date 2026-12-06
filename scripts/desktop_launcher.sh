#!/bin/bash
# Minto 桌面启动器：服务没起就以开发模式后台启动，然后打开浏览器。
set -u
PROJ="/Users/zzymima0000/Documents/ChatGPT/New project/MxPage"
URL="http://127.0.0.1:3000"
LOG="$PROJ/.logs/desktop-launcher.log"

mkdir -p "$PROJ/.logs"
log() { printf '%s %s\n' "$(date '+%F %T')" "$*" >> "$LOG"; }
healthy() { curl -s -m 3 -o /dev/null -w '%{http_code}' "$URL/" 2>/dev/null | grep -q '^200$'; }

log "启动请求 ppid=$PPID pwd=$(pwd) path=$PATH"

if healthy; then
  log "服务已在运行，直接打开浏览器"
  open "$URL"
  exit 0
fi

cd "$PROJ" || { log "cd 失败：$PROJ"; exit 1; }
export PATH="$PROJ/.local-runtime/node_modules/.bin:$PATH"
export NEXT_TELEMETRY_DISABLED=1

if [ ! -x "$PROJ/.local-runtime/node_modules/.bin/node" ]; then
  log "缺少项目 Node 运行环境"
  osascript -e 'display alert "Minto 启动失败" message "缺少项目本地 Node 运行环境"' >/dev/null 2>&1
  exit 1
fi

if [ -f .logs/dev-server.log ] && [ "$(stat -f%z .logs/dev-server.log 2>/dev/null || echo 0)" -gt 10485760 ]; then
  mv -f .logs/dev-server.log .logs/dev-server.log.1
fi

nohup "$PROJ/.local-runtime/node_modules/.bin/node" scripts/run-next-safe.cjs dev --hostname 127.0.0.1 --port 3000 >> .logs/dev-server.log 2>&1 &
NODE_PID=$!
echo "$NODE_PID" > .logs/local-dev.pid
log "已启动 node pid=$NODE_PID"

i=0
while [ $i -lt 90 ]; do
  sleep 1
  if healthy; then
    log "服务就绪（等待 ${i}s），打开浏览器"
    open "$URL"
    exit 0
  fi
  if ! kill -0 "$NODE_PID" 2>/dev/null; then
    log "node 进程已退出，启动失败"
    osascript -e 'display alert "Minto 启动失败" message "请查看 .logs/dev-server.log"' >/dev/null 2>&1
    exit 1
  fi
  i=$((i+1))
done

log "等待超时（90s）"
osascript -e 'display alert "Minto 启动超时" message "请查看 .logs/dev-server.log"' >/dev/null 2>&1
exit 1
