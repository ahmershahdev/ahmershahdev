# AGENTS.md

GitHub profile repository of Syed Ahmer Shah (`github.com/ahmershahdev`). `README.md` is the
profile page; GitHub Pages serves the repository from `master` at
<https://ahmershahdev.github.io/ahmershahdev/>. Owner: <https://ahmershah.dev>,
hey@ahmershah.dev for general inquiries, support@ahmershah.dev for help.

## Source of truth

The portfolio ([ahmershah.dev](https://ahmershah.dev), private repo `ahmershahdev/ahmershah.dev`)
owns every fact. This repository copies it; it never invents numbers.

| Here | Comes from |
|---|---|
| Projects (order, titles, highlights, stack badges) | `src/content/projects.ts` on the portfolio |
| Certificates and the skill ↔ certificate links | `src/content/certificates.ts`, `skills.ts` |
| `llms.txt`, `llms-full.txt` | copied unchanged from the live site's `/llms.txt` and `/llms-full.txt` |
| Palette | portfolio brand: `#0b0d11`, `#4cc22e`, `#1e4fd8` |
| `assets/projects/*.webp` | a 1280 x 720 WebP screenshot per listed project, named after the project slug |

When a project, certificate or count changes, prepare the matching updates for the same release,
including the typing line, the intro sentence, the badge row (platforms, certificates, articles), the
Selected work section, the banner's `<desc>`, both llms files, and the matching wiki pages
(`ahmershahdev.wiki.git`: Home, Projects, Certifications, Skills, Contact).

This applies to every agent that adds a project (Codex, ChatGPT, Claude) and to manual edits. A project is added on
the portfolio first, where its chat assistant answers, skills and README are required too; then, from the portfolio repo,
`npm run check:projects -- --profile ../ahmershahdev` must pass. It checks this README's card order, the badge,
the intro count, `assets/projects/<slug>.webp` and the banner `<desc>` against `projects.ts`. Also: the Stack table's
"Also in the N projects" row and AI toolkit counts, SECURITY.md's archived list when the repo is archived, both llms
files copied after the matching deployment, and the profile wiki's Home, Projects (with Video links) and Skills pages.

## Rules

- Follow the review workflow in CONTRIBUTING.md. Every change to master requires a pull request.
- Give each listed project one mirror row with GitLab, Codeberg and Bitbucket in that order. Verify the exact repository URLs.
- Keep the first seven certificates visible. Put the remaining credentials in one disclosure and update its count.
- Selected work is a two-column HTML `<table>`, one card per project in portfolio order: screenshot (links to the
  project page), `<b>NN · Name</b>` with the subtitle in `<sub>`, the tagline in `<i>` (from `projects.ts`), the stack as one
  `<sub>` line joined with ` · `, then Case study · Video m:ss (`/projects/<slug>/walkthrough-720.mp4`) · GitHub. Keep it
  that short: highlights live on the case study, not here.
- Badge logos: Shields.io `logo=` names; when one is missing, a base64 SVG or PNG data URI.
- Every image is a local file, so nothing breaks when a remote URL changes: badges in `assets/badges/`, the
  skill icons in `assets/icons/`, the typing line in `assets/typing.svg`. `assets/sources.json` maps each file to the
  URL it was rendered from; to change a badge, edit that URL, download the SVG over the file and keep the README path.
  Only the live counters (GitHub followers, profile views) stay remote, because a copy would freeze them.
- Every image has a descriptive `alt`.
- `googlefd88f5d13cd71b69.html` is the Google Search Console verification file: never delete it.
- No emojis. Commit messages describe what changed on the profile.

## Publication and intentional 404s

The owner schedules portfolio releases around the Vercel ISR limit to keep the site online.
Project pages, case studies, articles and videos can be ready locally while their public
URLs intentionally return HTTP 404.

- Check the local portfolio and release status before treating a 404 as a defect. Preserve
  pending content and its planned URLs. Investigate failures on previously published pages.
- Never trigger a deployment, rebuild, cache purge, revalidation or repeated requests to
  clear a pending 404. Use local checks during the publication hold.
- Keep unpublished projects, links, assets and related counts out of public PRs. Prepare
  independent fixes against the published baseline. Review the exact diff, including
  badges, the banner, screenshots, wiki pages and both llms files. Avoid blanket staging.
- Once the owner authorizes publication, verify the destination pages and media before
  exposing their links. Synchronize the released project cards, totals and wiki. Obtain
  separate approval for each commit, push, PR and publication.

## Local repositories and assets

- The wiki is a separate Git repository at `ahmershahdev.wiki/`. The profile excludes it via
  `.git/info/exclude`. Use `git -C ahmershahdev.wiki status` for wiki work. Never stage the
  wiki directory in the profile or convert it to a submodule. Restore the local exclusion
  before placing the wiki inside a new profile checkout.
- `projects/<slug>/` holds standalone GitHub Pages exhibits including HTML, styles,
  screenshots, captions and video. Keep each exhibit together. The portfolio checker
  requires the archive-only pages even though they have no README cards.
  Every standalone project must also appear in the portfolio’s full `/projects` index.
  Reserve `assets/projects/<slug>.webp` for listed cards.
- The wiki stores its own referenced assets in its separate Git history. Check references,
  project consistency and both Git worktrees after cleanup.

## Local release notes

- `projects/rackledger/` is published on GitHub Pages. Preserve its public paths.
- Keep Auditfletch in the selected projects. Use `archiveOnlyProjects` in the portfolio
  for the archive-only exhibits.
- The owner authorized publication of Rosterquill's source and candidate release.
  Keep its OCI package private. Use the signed v0.1.1 release and local verification
  evidence for Chunkkeel.
- Careplank v0.1.0 is an archive-only local demo. GitHub, GitLab and Codeberg are
  archived. Bitbucket remains active.
- This profile has no releases or tags. Keep the master branch protections against
  deletion and force pushes. CONTRIBUTING.md and SECURITY.md cover corrections and reports.
