#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="${ENV_FILE:-${ROOT_DIR}/.env.production}"

cd "${ROOT_DIR}"

if [[ ! -f "${ENV_FILE}" ]]; then
  echo "未找到环境变量文件：${ENV_FILE}" >&2
  echo "请先在服务器部署目录创建 .env.production，或通过 ENV_FILE=/path/to/env 指定。" >&2
  exit 2
fi

# shellcheck disable=SC1090
set -a
source "${ENV_FILE}"
set +a

if [[ -z "${DATABASE_URL:-}" || "${DATABASE_URL}" == *"REPLACE_WITH"* || "${DATABASE_URL}" == *"REPLACE_WITH_"* ]]; then
  echo "DATABASE_URL 未正确配置，拒绝执行数据库迁移。" >&2
  exit 2
fi

echo "开始执行已提交数据库迁移：$(date -Is)"
pnpm db:migrate
echo "已提交数据库迁移执行完成：$(date -Is)"
