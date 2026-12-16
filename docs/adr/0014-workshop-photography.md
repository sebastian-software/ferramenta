# 0014. Workshop photography in Monografie

Accepted 2026-12-12. Extends [0013](0013-magazine-components.md).

Product pages may opt into an editorial photo sequence. The opening photograph replaces the instrument. Both are static, with no zoom control. A chapter can put a photograph beside the headline or across the page. A site without a sequence keeps its existing opening. The light paper, marks and navigation stay unchanged.

Keep the [family brief](../../packages/family/photography/prompt.md) in the theme. Store each approved reference and selected PNG masters with prompt, model and digest under `design/ferra/photography/<product>`. Regenerate the package images and sidecars with `node design/ferra/photography/build.mjs` and format them with oxfmt. Only responsive WebP files travel in the package. Import a product's photos through its own bundler entry so other sites do not load them.
