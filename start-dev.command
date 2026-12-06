#!/bin/zsh
set -eu
PROJECT_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
cd "$PROJECT_DIR"
export PATH="$PROJECT_DIR/.local-runtime/node_modules/.bin:$PATH"
export NEXT_TELEMETRY_DISABLED=1
if [[ ! -x "$PROJECT_DIR/.local-runtime/node_modules/.bin/node" ]]; then
  print -u2 '缺少项目 Node.js 24 运行环境，请先完成本地部署。'
  exit 1
fi
print 'Minto 开发服务：http://127.0.0.1:3000'
print '修改源码后自动更新。按 Control+C 停止服务。'
exec "$PROJECT_DIR/.local-runtime/node_modules/.bin/node" scripts/run-next-safe.cjs dev --hostname 127.0.0.1 --port 3000
