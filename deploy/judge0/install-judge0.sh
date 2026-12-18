#!/usr/bin/env bash
set -euo pipefail

# Self-hosted Judge0 CE v1.13.1 installer for Ubuntu/Debian Linux VMs.
# Requires x86_64/compatible Linux with Docker + Docker Compose and cgroups v1.

JUDGE0_VERSION="v1.13.1"
INSTALL_DIR="${1:-$HOME/judge0}"

if [[ "$(uname -s)" != "Linux" ]]; then
  echo "Error: Judge0 CE isolate sandboxing requires a Linux host (not macOS)."
  exit 1
fi

if [[ ! -d /sys/fs/cgroup/memory ]]; then
  echo "cgroups v1 (/sys/fs/cgroup/memory) is not active."
  echo "Judge0 CE isolate requires cgroups v1. Enable it in /etc/default/grub:"
  echo '  GRUB_CMDLINE_LINUX="systemd.unified_cgroup_hierarchy=0"'
  echo "Then run: sudo update-grub && sudo reboot"
  exit 1
fi

if command -v docker >/dev/null 2>&1 && docker compose version >/dev/null 2>&1; then
  COMPOSE_CMD="docker compose"
elif command -v docker-compose >/dev/null 2>&1; then
  COMPOSE_CMD="docker-compose"
else
  echo "Error: Docker Compose not found. Install Docker Engine + docker-compose-plugin first."
  exit 1
fi

mkdir -p "$INSTALL_DIR"
cd "$INSTALL_DIR"

ZIP_NAME="judge0-${JUDGE0_VERSION}.zip"
if [[ ! -f "judge0-${JUDGE0_VERSION}/docker-compose.yml" ]]; then
  echo "Downloading Judge0 ${JUDGE0_VERSION}..."
  curl -fsSL -o "$ZIP_NAME" "https://github.com/judge0/judge0/releases/download/${JUDGE0_VERSION}/${ZIP_NAME}"
  unzip -q -o "$ZIP_NAME"
fi

cd "judge0-${JUDGE0_VERSION}"

REDIS_PASS="$(openssl rand -hex 24)"
PG_PASS="$(openssl rand -hex 24)"
AUTH_TOKEN="$(openssl rand -hex 24)"

# Update judge0.conf safely without duplicating keys
python3 - <<PY
from pathlib import Path
import re

conf_path = Path("judge0.conf")
text = conf_path.read_text()

replacements = {
    "REDIS_PASSWORD": "${REDIS_PASS}",
    "POSTGRES_PASSWORD": "${PG_PASS}",
    "AUTHN_TOKEN": "${AUTH_TOKEN}",
}

for key, val in replacements.items():
    pattern = rf"^#?\s*{key}=.*$"
    line = f"{key}={val}"
    if re.search(pattern, text, flags=re.MULTILINE):
        text = re.sub(pattern, line, text, flags=re.MULTILINE)
    else:
        text += f"\n{line}\n"

conf_path.write_text(text)
PY

echo "Starting Judge0 PostgreSQL and Redis..."
$COMPOSE_CMD up -d db redis
sleep 10

echo "Starting Judge0 Server and Workers..."
$COMPOSE_CMD up -d
sleep 8

echo "Verifying /languages endpoint..."
curl -fsS -H "X-Auth-Token: ${AUTH_TOKEN}" "http://127.0.0.1:2358/languages" | head -c 300
echo ""
echo ""
echo "================================================================"
echo "Judge0 ${JUDGE0_VERSION} is running!"
echo "Add these lines to Codeverse backend/.env (replace <VM_HOST> with your server IP or HTTPS domain):"
echo ""
echo "JUDGE0_API_URL=http://<VM_HOST>:2358"
echo "JUDGE0_API_KEY=${AUTH_TOKEN}"
echo "JUDGE0_RAPIDAPI_HOST="
echo "================================================================"
