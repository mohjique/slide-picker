# 180DC slide picker

A static page that helps consultants choose a slide type, find it in the library deck, and copy a ready-made prompt for a new design. There is no server, no account and no AI call. The prompt is fixed text plus whatever the consultant types.

## Put it on GitHub Pages

1. Create a repository and upload everything in this folder to the top level.
2. Go to Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`.
3. Wait about a minute. The page appears at `https://<username>.github.io/<repository>/`.

This copy is live at <https://mohjique.github.io/slide-picker/>.

The library deck itself (`180DC-Slide-Library.pptx`) sits next to the page, so the
"Download the library deck" button hands it straight to the visitor. Note that on a
public repository anyone with the link can download it.

## Change things

| To change | Edit |
|---|---|
| The library deck link or the default theme guide | `config.js` |
| The downloadable deck itself | replace `180DC-Slide-Library.pptx` |
| Slide types, descriptions, prompt fields and slide numbers | `types.js` |
| The fixed wording of the prompt | the `build` function in `index.html` |
| Slide previews | `img/01.webp` to `img/53.webp`, one per slide |

Set `deckUrl` in `config.js` to a sharing link to show the "Open the library deck" button.

## Keep the numbers right

Slide 7 in the deck is type 7 on the page. If you add a type, put its slide at the end of the 53 types or update every `n` in `types.js` after it.
