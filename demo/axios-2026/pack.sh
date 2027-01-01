#!/bin/sh
# Builds the two tarballs in the current directory. The helper package is
# bundled, so the pair works without a registry.
set -eu
here="$(cd "$(dirname "$0")" && pwd)"
out="$(pwd)"
work="$(mktemp -d)"
cp -R "$here/http-1.14.0" "$here/http-1.14.1" "$work/"
mkdir -p "$work/http-1.14.1/node_modules"
cp -R "$here/crypto-4.2.1" "$work/http-1.14.1/node_modules/pkgsnitch-case-crypto"
for version in 1.14.0 1.14.1; do
  (cd "$work/http-$version" && npm pack --silent --pack-destination "$out")
done
