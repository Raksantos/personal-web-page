#!/usr/bin/env bash
# Publishes the site from a .tar.gz of dist/ on stdin. Installed on the VPS as
# /usr/local/bin/receive-site, the only command the deploy SSH key can run.
set -euo pipefail
umask 022

cd "${SITE_ROOT:-/srv/www/rodrigosantos.tech}"
exec 9>.lock
flock -w 60 9

release="releases/$(date -u +%Y%m%d%H%M%S)-$$"
mkdir -p "$release"
trap 'rm -rf "$release"' EXIT

tar -xz --no-same-owner --no-same-permissions -C "$release"
# The web server follows links, and it can read more than this site.
if [[ -n "$(find "$release" ! -type f ! -type d -print -quit)" ]]; then
  echo "Only regular files and directories are allowed." >&2
  exit 1
fi
[[ -s "$release/index.html" && -s "$release/404.html" ]] || { echo "Incomplete site." >&2; exit 1; }
chmod -R u=rwX,go=rX "$release"

# Renaming the link is atomic: visitors see the old site or the new one.
ln -sfn "$release" .next
mv -T .next current
trap - EXIT

# Keep the last five releases for rollback.
ls -1d releases/* | sort | head -n -5 | xargs -r rm -rf --
echo "Published $release"
