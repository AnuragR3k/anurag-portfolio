# Project notes

freecode reads this file before every change. Add anything it should always remember about this project.

## Portfolio (Anurag Raghatwan)

- Two live pages + a redirect: `index.html` (redirects to `story.html`), `story.html` and `work.html`; wired in `vite.config.ts` `rollupOptions.input`. The old Home/Skills/About/Contact pages are deleted; nav on every page is only Work + Story. Site entry is the comic.
- `story.html` is standalone: its own `src/story.css` (cream paper theme, does not load `style.css`) and `src/story.ts` (scroll progress → `--p`, caption reveals, chapter counter). Panels live in `src/assets/story/`; art is AI-assisted, so keep the footer credit.
- Content rules: only use the facts Anurag supplied. Never invent employers, job titles, or completed certifications (eJPT is "pursuing", Splunk/Detection Eng = learning).
- Background: crane flock adapted from Pawan-webdeveloper/Ascii-Animals-extension (MIT). Source in `src/ascii/cranes.ts`; options passed from `src/main.ts`. Fonts are Geist/Geist Mono (OFL) in `src/fonts`.
- Styling: `src/style.css` (tokens, shell, typography, cards) + `src/pages.css` (page-specific); dark glass theme; breakpoints at 620px and a short-screen (max-height 820px) compaction.
- GitHub activity: "Activity Terrain" by @dorianbaffier (kokonutui, MIT) ported React-free to `src/ascii/activity-terrain.ts`; data baked into `src/data/contributions.json` (26 weeks). Refresh with `node scripts/fetch-contributions.mjs`.
- `vite.config.ts` has no `vite-plus/oxlint-plugin` block: `vp lint` crashed with it on this VM. Don't re-add.
- Repo: https://github.com/AnuragR3k/anurag-portfolio (public, branch `main`). `dist/` and `node_modules/` are gitignored; the site builds from source.
- Commit as Anurag Raghatwan <anuragrag9890@gmail.com> (set in `.git/config`). No credentials are stored in the repo — push needs a token or `gh auth`.
- README documents run/build commands and credits for the two MIT-sourced visuals.
