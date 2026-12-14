# iNexus UI plugin

Run from the repository root. Use a unique lowercase slug containing letters, digits and hyphens. The slug becomes a directory and filename.

```sh
uvx cookiecutter templates/plugin
```

In iNexus open Plugins, create a File plugin and copy the name, path, triggers (Manual and Ready), UI flag and menu entries from the generated `plugin.json`. This file is a form reference, not an automatic installer. Keep the generated application ID. Save the plugin, paste the generated JS into its code editor, save and click Run.

Open the bottom-right button, switch the accent, then hide the widget. Run restores it. The plugin card menu also offers Show panel and Hide panel. Disable the plugin to remove it. Ready mounts it at the next launch.

Edit CSS inside the shadow root in the JS file. Keep event declarations at column zero so the host can export them. The plugin uses no external dependencies or network access.

Run the generator smoke test from the repository root with `sh templates/plugin/smoke.sh`.
