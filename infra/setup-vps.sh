#!/usr/bin/env bash
# One-time VPS setup, run as root from a folder holding this directory's files.
# Usage: setup-vps.sh "<public key of the GitHub Actions deploy>"
# Does not touch the running apps. The .caddy file is installed separately,
# once the DNS points here.
set -euo pipefail
key=${1:?missing public key}
cd "$(dirname "$0")"

id site >/dev/null 2>&1 || adduser --disabled-password --gecos "" site
install -d -o root -g root -m 755 /srv/sites /srv/www
install -d -o site -g site -m 755 /srv/www/rodrigosantos.tech /srv/www/rodrigosantos.tech/releases
install -o root -g root -m 755 receive-site.sh /usr/local/bin/receive-site
install -d -o root -g site -m 750 /home/site/.ssh
printf 'restrict,command="/usr/local/bin/receive-site" %s\n' "$key" > /home/site/.ssh/authorized_keys
chown root:site /home/site/.ssh/authorized_keys
chmod 640 /home/site/.ssh/authorized_keys
