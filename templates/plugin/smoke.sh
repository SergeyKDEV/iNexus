#!/bin/sh
set -eu
out=$(mktemp -d)
uvx cookiecutter --no-input -o "$out" templates/plugin plugin_slug=smoke-panel 'plugin_name=Smoke "Panel"'
cd "$out/smoke-panel"
node --check smoke-panel.js
node --input-type=module -e '
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
const plugin = JSON.parse(readFileSync("plugin.json", "utf8"))
assert.equal(plugin.name, `Smoke "Panel"`)
assert.equal(plugin.path, "data/plugins/smoke-panel.js")
const code = readFileSync("smoke-panel.js", "utf8")
const hooks = ["onRun", "onReady", "onEnabled", "onDisabled", "onDispose", "onUninstall"]
for (const method of [...hooks, ...Object.values(plugin.menus)]) {
  assert.ok(code.includes("\nfunction " + method + "("), method)
}
'
printf 'Generated plugin in %s\n' "$PWD"
