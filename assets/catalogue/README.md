# Printed catalogue pictures

Three copies of every picture taken from the printed product catalogue, kept
apart so the originals are never overwritten:

| Folder | What it holds | In git |
|---|---|---|
| `original/` | The phone photos of the catalogue pages, unchanged, renamed by page (`catalogue-page-25.jpg`). `photos.tsv` maps each original file name and checksum. | No: the pages show handwritten prices and photos of children. |
| `enhanced/` | One cleaned-up PNG cut-out per model, named by model code and name (`sr-gb-143-frp-strip-ci-bench.png`). `crops.tsv` maps each crop to its file. `withheld/` holds crops that are not published. | No: about 160 MB. |
| `../../public/images/catalogue/` | The web copies: WebP, longest side 1280 px, made from `enhanced/` by `npm run catalogue-images`. | Yes |

How the pictures were made, and which product each one shows, is in
`docs/catalogue-audit.md`, section C. Keep `original/` and `enhanced/` backed
up somewhere other than this computer: `npm run catalogue-images` needs
`enhanced/` to rebuild the web copies.
