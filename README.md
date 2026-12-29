# North Room

An illustrated architecture portfolio. Three project pages share a home grid, with zero browser JavaScript.

Use Node.js 22.18 or newer with npm. From a GitHub template or a clone, run

```sh
npm ci
npm run dev
```

Run `npm test` for static route, link, SEO, production build and output checks.
Use `npm run preview` to serve the latest build. Before publishing, replace
the example origin in `kiem.config.json`. Deploy only `dist/client/` at the
root of a site with directory indexes.

## Study the transition

Open a project, then follow “Selected work” back to its card. The ordinary links
are always available. On browsers supporting cross-document View Transitions,
the matching images share a CSS `view-transition-name` when motion is allowed.
This is native CSS. The captions and project stories separately use Kiem's
experimental `data-scroll="fade-up"` enhancement. Inspect the generated CSS
with `npm run kiem -- why / --motion --source`.

## Add a project

Add a row to `src/projects.ts`, draw a 960 × 660 SVG in `public/` and assign
a matching transition name in `public/style.css`. Keep slugs unique and valid
as CSS class names. Update the gallery test, studio description, example
address in the Studio layout and contact details for your project. Use raster
Open Graph images for social clients without SVG support.

This starter pins [Kiem](https://kiem.build/) 0.0.1-alpha.8. The text and
illustrations are original examples. MIT licensed.
