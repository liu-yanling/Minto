#!/bin/zsh
set -eu
PROJECT_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
PID_FILE="$PROJECT_DIR/.logs/local-dev.pid"
if [[ ! -f "$PID_FILE" ]]; then
  print '没有本次部署启动的后台服务。前台启动的服务请在对应终端按 Control+C 停止。'
  exit 0
fi
SERVER_PID="$(cat "$PID_FILE")"
if [[ ! "$SERVER_PID" =~ '^[0-9]+$' ]]; then
  print -u2 '服务 PID 记录无效。'
  exit 1
fi
SERVER_COMMAND="$(ps -p "$SERVER_PID" -o command= 2>/dev/null || true)"
if [[ "$SERVER_COMMAND" != *"$PROJECT_DIR/scripts/run-next-safe.cjs dev"* ]]; then
  print '本次部署的后台服务已停止。前台服务请在对应终端按 Control+C 停止。'
  exit 0
fi
kill -TERM "$SERVER_PID"
print '已向 MxPage 后台开发服务发送停止信号。'
