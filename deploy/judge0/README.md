# Self-Hosting Judge0 CE (Free, Unlimited Executions)

Codeverse's [judge0Service.js](../../backend/services/judge0Service.js) already supports authenticated self-hosted Judge0 CE instances via `X-Auth-Token`.

> **Important:** Official Judge0 CE uses `isolate`, which requires **Linux + cgroups v1** (`systemd.unified_cgroup_hierarchy=0`). Do not run it inside macOS Docker Desktop on Apple Silicon — deploy it on a free Linux cloud VM (such as **Oracle Cloud Always Free** Ubuntu VM or **AWS Free Tier** Ubuntu EC2).

## 1. Provision a Free Linux VM
- OS: **Ubuntu 22.04 LTS** (`x86_64` / `amd64` recommended for full language runtime support; minimum 2 GB RAM recommended — add a 2 GB swap file if using a 1 GB RAM instance).
- Firewall / Security Group:
  - Allow SSH (`22`).
  - Restrict port `2358` (or `443` behind Nginx/Caddy TLS) to **only** your Codeverse backend server's IP (plus your laptop IP while running seed scripts).

## 2. Enable cgroups v1 on Ubuntu
SSH into the VM and run:

```bash
sudo sed -i 's/GRUB_CMDLINE_LINUX="\(.*\)"/GRUB_CMDLINE_LINUX="\1 systemd.unified_cgroup_hierarchy=0"/' /etc/default/grub
sudo update-grub
sudo reboot
```

After reboot, verify `/sys/fs/cgroup/memory` exists:

```bash
ls -d /sys/fs/cgroup/memory
```

## 3. Install Docker & Run Judge0
Install Docker Engine + Compose plugin + `unzip` + `curl`, then copy and run [install-judge0.sh](./install-judge0.sh) on the VM:

```bash
sudo apt-get update && sudo apt-get install -y docker.io docker-compose-v2 unzip curl openssl python3
sudo usermod -aG docker "$USER"
# Re-login once so docker group permissions apply, then:
bash install-judge0.sh
```

The script automatically generates strong secrets for `REDIS_PASSWORD`, `POSTGRES_PASSWORD`, and `AUTHN_TOKEN`, starts all Judge0 containers, tests `/languages`, and prints the exact environment variables to paste into `backend/.env`.

## 4. Connect Codeverse Backend & Verify
Put the printed values into `backend/.env` (with `JUDGE0_RAPIDAPI_HOST` left empty):

```env
JUDGE0_API_URL=https://judge0.yourdomain.com   # or http://<VM_IP>:2358
JUDGE0_API_KEY=<printed_AUTHN_TOKEN>
JUDGE0_RAPIDAPI_HOST=
```

Then verify from the `backend/` folder:

```bash
npm run judge:smoke
```

Expected output: `c: Accepted`, `cpp: Accepted`, `java: Accepted`, `python: Accepted`, plus `Wrong Answer`, `Compilation Error`, `Runtime Error`, and `Time Limit Exceeded`.
