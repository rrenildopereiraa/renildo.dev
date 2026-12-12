#!/usr/bin/env bash
# Builds a copy of the extension that the recorder and capture scripts can drive:
#   tools/prisharp/prepare.sh <prisharp checkout> <out dir>
# The copy can read any page without a click (host_permissions), and its popup
# reads the tab named in ?tab= instead of its own. Nothing in the repo changes.
set -euo pipefail
root=$(cd "${1:?usage: prepare.sh <prisharp checkout> <out dir>}" && pwd)
out=${2:?usage: prepare.sh <prisharp checkout> <out dir>}
here=$(cd "$(dirname "$0")" && pwd)
rm -rf "$out" && mkdir -p "$out"
cp -r "$root/apps/extension/"{manifest.json,src,assets} "$out/"
cp "$here/video/"{shim.js,stage.html,stage.js} "$here/video/"v[0-9]*-*.js "$out/"
node -e '
const fs = require("fs"), dir = process.argv[1];
const m = JSON.parse(fs.readFileSync(`${dir}/manifest.json`, "utf8"));
m.host_permissions = ["<all_urls>"];
fs.writeFileSync(`${dir}/manifest.json`, JSON.stringify(m, null, 1));
const p = `${dir}/src/popup/popup.html`;
fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(
	`<script type="module" src="popup.js"></script>`,
	`<script src="/shim.js"></script><script type="module" src="popup.js"></script>`,
));' "$out"
echo "Extension copy ready in $out"
