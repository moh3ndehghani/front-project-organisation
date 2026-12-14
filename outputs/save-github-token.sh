#!/usr/bin/env bash
# Save a personal access token using Git's libsecret helper and the desktop keyring.
set +x
set -euo pipefail
umask 077

account=moh3ndehghani
helper="$(git --exec-path)/git-credential-libsecret"
if [[ ! -x "$helper" ]]; then
  helper="$HOME/.local/libexec/git-credential-libsecret"
fi

if [[ ! -x "$helper" ]]; then
  source_dir=/usr/share/doc/git/contrib/credential/libsecret
  if [[ ! -f "$source_dir/git-credential-libsecret.c" ]]; then
    echo "Git's libsecret helper source is missing. Install the Ubuntu git package and try again." >&2
    exit 1
  fi
  if ! command -v cc >/dev/null || ! command -v make >/dev/null || ! pkg-config --exists libsecret-1 glib-2.0 2>/dev/null; then
    echo "Installing Ubuntu build tools for Git's keyring helper. sudo may ask for your Ubuntu password."
    sudo apt-get install build-essential pkg-config libsecret-1-dev
  fi
  build_dir=$(mktemp -d)
  trap 'rm -rf -- "$build_dir"' EXIT
  cp "$source_dir/Makefile" "$source_dir/git-credential-libsecret.c" "$build_dir/"
  make -C "$build_dir"
  install -Dm755 "$build_dir/git-credential-libsecret" "$helper"
fi

printf 'Paste the GitHub token for %s and press Enter (input is hidden): ' "$account" >/dev/tty
IFS= read -rs token </dev/tty
printf '\n' >/dev/tty
if [[ -z "$token" ]]; then
  echo "No token entered." >&2
  exit 1
fi
printf 'protocol=https\nhost=github.com\nusername=%s\npassword=%s\n\n' "$account" "$token" | "$helper" store
unset token
git config --global --replace-all credential.https://github.com.helper ''
git config --global --add credential.https://github.com.helper "$helper"
git config --global credential.https://github.com.username "$account"
echo "Saved to the desktop keyring. Git can now use it for https://github.com."
