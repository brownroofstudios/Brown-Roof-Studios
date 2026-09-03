# Brown Roof Comic Studio — Local Media Export

This export is configured for local development. Images are served from `client/public/media/` and referenced as `/media/*.png`, so they load when running the project on `localhost`.

All uploaded images were converted to PNG while preserving their base filenames. Audio and video remain in their original formats. A small number of generated hosted presentation assets did not have matching local uploads; those references use clearly documented local visual fallbacks so the local site does not render broken-image icons.

Run `pnpm install`, then `pnpm run dev`.
