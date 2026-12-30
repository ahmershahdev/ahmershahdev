# GitHub profile and wiki

This guide applies to people, Codex, Claude and other assistants. GitHub shows
`README.md` on [Syed Ahmer Shah’s profile](https://github.com/ahmershahdev).
[GitHub Pages](https://ahmershahdev.github.io/ahmershahdev/) serves `master`.

## Add a project

1. Start with the [portfolio](https://ahmershah.dev/) and its project guide.
   Verify the public entry, case study, article, walkthrough, source and
   mirrors. Use `src/content/projects.ts` for names, taglines, stacks and
   durations. Confirm skill links in `src/content/skills.ts` and the project’s
   chat and README entries. Never invent facts or counts.
2. List each published project once in **Selected work** and wiki **Projects**.
   Follow the published portfolio order in `llms.txt`, including coursework
   and archived projects. Use one continuous sequence. Put cards 01–04 in a
   two-column table and the rest in a second table inside one closed
   `<details>`. Recalculate the summary count and range.
3. Save a 1280 × 720 WebP in `assets/projects/<slug>.webp`. Copy it to the
   wiki’s matching path. Link the image to the project and give it useful alt
   text. Follow the neighboring card format with number, name, subtitle,
   tagline, main technologies, case study, timed video and GitHub.
   Add one row of verified mirrors in order, preserving exact URL casing
   (GitLab, Codeberg, Bitbucket). Keep articles, demos and releases in the wiki.
4. Put technologies used with AI on the project card. Add a personal skill to
   README **Stack**, its icons and wiki **Skills** only when Ahmer confirms
   independent use. Check AI toolkit evidence separately. Update the project
   count in the intro, badge, typing line, banner description, wiki and About.
   Update `SECURITY.md` when archive status changes.

## Keep the sources aligned

- In `projects/<slug>/`, keep the three HTML pages, `walkthrough-720.mp4`
  and `walkthrough.vtt` at their published URLs. Put styles in `css/`, scripts
  in `js/` and images under `assets/images/` by purpose (logo, screenshots,
  posters, diagrams, covers or backgrounds). Use `projects/css/mirrors.css`
  for shared mirror styles. Check CSS URLs, social previews and JSON-LD.
- Keep archived exhibits online and Rosterquill’s OCI package private.
- Use `certificates.ts` and `skills.ts` for credentials and links. Show seven
  certificates and collapse the rest. Sync badges and related wiki pages.
- Store images locally in each repository except live counters. Record SVG
  sources in `assets/sources.json`. Use Shields logos or embedded icons.
  Keep the portfolio colors, descriptive alt text and emoji-free copy.
- Copy `llms.txt` and `llms-full.txt` unchanged from the live portfolio after
  deployment. Never delete `googlefd88f5d13cd71b69.html`.

## Check and review

- Check release status before investigating a 404. Keep pending work local
  and out of public diffs. Never trigger deployment, revalidation, cache
  purges or repeated requests to clear an intentional 404.
- From the portfolio run `npm run check:projects -- --profile ../ahmershahdev`.
  Check both grids, links, local images, counts and anchors. Preview desktop
  and mobile. Report any mismatch with the portfolio checker.
- Follow [CONTRIBUTING.md](CONTRIBUTING.md). Use a short-lived branch and a
  PR for every change to `master`. Review both diffs and include the wiki
  patch for review. Get separate approval for each commit, push, PR action,
  merge and publication. Preserve branch protections.
- Keep `/ahmershahdev.wiki/` in `.git/info/exclude`. Use
  `git -C ahmershahdev.wiki status` and `git -C ahmershahdev.wiki diff`.
  Never stage the wiki in the profile or make it a submodule.
