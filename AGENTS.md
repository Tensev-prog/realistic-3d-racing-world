<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The game is a hand-written raw WebGL engine (no three.js) in `public/game/` (`index.html` markup and styles, `game.js` engine); the `/` route only frames it in an iframe. Why: it arrived as one self-contained HTML file and a rewrite would lose features.
- Game binaries (car meshes, Poly Haven models, textures, skies) live on the Lovable assets CDN; pointers are under `src/assets/game/`, and the files `public/game/assets.js` and `public/game/assets/**/*.manifest.json` list their URLs for the engine. Why: keeps large binaries out of the repo.
- World models are CC0 Poly Haven assets converted to the engine's `.pmesh` format (16-byte header, then pos3+normal3+uv2 floats per vertex, gzip); a model with several materials is split into parts keyed `group#material` with `of: group` in the manifest. Why: the engine draws one texture per instanced batch.
