#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

docker compose up -d mysql

if nc -z localhost 6379 >/dev/null 2>&1; then
  echo "Redis is already listening on localhost:6379; reusing it."
else
  docker compose up -d redis
fi

export MYSQL_URL="${MYSQL_URL:-jdbc:mysql://localhost:13306/ohmeal_reservation?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai&allowPublicKeyRetrieval=true}"
export MYSQL_USERNAME="${MYSQL_USERNAME:-root}"
export MYSQL_PASSWORD="${MYSQL_PASSWORD:-ohmeal}"
export REDIS_HOST="${REDIS_HOST:-localhost}"
export REDIS_PORT="${REDIS_PORT:-6379}"
export FRONTEND_URL="${FRONTEND_URL:-http://localhost:3000}"
export CORS_ALLOWED_ORIGINS="${CORS_ALLOWED_ORIGINS:-http://localhost:3000,http://127.0.0.1:3000}"

exec mvn spring-boot:run
