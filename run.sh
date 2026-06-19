#!/usr/bin/env bash
# ============================================================
# 成都房地产市场数据自动抓取 · 一键启动脚本
# 使用方式:
#   ./run.sh           # 抓取并更新数据
#   ./run.sh --dry     # 测试模式（仅显示会更新什么，不写入）
#   ./run.sh --server  # 抓取完成后启动本地 HTTP 服务 8080
# ============================================================

set -e

cd "$(dirname "$0")"
PROJECT_DIR="$(pwd)"

echo ""
echo "================================================================"
echo " 成都房地产引力场 · 数据自动抓取"
echo " 时间: $(date '+%Y-%m-%d %H:%M:%S')"
echo "================================================================"
echo ""

# 1. 检查 Node.js
if ! command -v node &> /dev/null; then
  echo "❌ 未找到 Node.js，请先安装:  https://nodejs.org/"
  exit 1
fi

NODE_VER=$(node -v)
echo "📦 Node.js 版本: $NODE_VER"

# 2. 安装依赖（首次运行或缺失时）
if [ ! -d "node_modules/axios" ] || [ ! -d "node_modules/cheerio" ]; then
  echo ""
  echo "🔧 安装依赖 (axios, cheerio) ..."
  npm install --silent axios cheerio 2>/dev/null || npm install axios cheerio
  echo "  ✓ 完成"
fi

# 3. 确保日志目录存在
mkdir -p logs

# 4. 运行数据抓取
echo ""
echo "📡 开始抓取最新数据 ..."
echo ""

node scripts/fetch-data.js "$@"

EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
  echo ""
  echo "❌ 抓取脚本异常退出 (exit code: $EXIT_CODE)"
  echo "   查看详细错误: tail -20 logs/fetch-error.log"
  exit $EXIT_CODE
fi

echo ""
echo "✅ 数据已更新"
echo ""

# 5. 启动 HTTP 服务（可选）
if [[ "$@" == *"--server"* ]]; then
  echo "🌐 启动本地 HTTP 服务 ..."
  echo "   浏览器访问:  http://localhost:8080"
  echo "   按 Ctrl+C 停止服务"
  echo ""
  python3 -m http.server 8080 2>/dev/null || \
  python -m http.server 8080 2>/dev/null || \
  (cd "$PROJECT_DIR" && npx --yes http-server -p 8080 -c-1)
fi

echo ""
echo "🎯 下次运行: ${PROJECT_DIR}/run.sh"
echo ""
