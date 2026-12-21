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
| `assets/projects/*.webp` | a 1280 x 720 WebP screenshot per project, named after the project slug |

When a project, certificate or count changes on the portfolio, update every place here in the same
commit: the typing line, the intro sentence, the badge row (platforms, certificates, articles), the
Selected work section, the banner's `<desc>`, both llms files, and the matching wiki pages
(`ahmershahdev.wiki.git`: Home, Projects, Certifications, Skills, Contact).

This applies to every agent that adds a project (Codex, ChatGPT, Claude) and to manual edits. A project is added on
the portfolio first, where its chat assistant answers, skills and README are required too; then, from the portfolio repo,
`npm run check:projects -- --profile ../ahmershahdev` must pass. It checks this README's card order, the badge,
the intro count, `assets/projects/<slug>.webp` and the banner `<desc>` against `projects.ts`. Also: the Stack table's
"Also in the N projects" row and AI toolkit counts, SECURITY.md's archived list when the repo is archived, both llms
files copied from the freshly built site, and the profile wiki's Home, Projects (with Video links) and Skills pages.

## Rules

- Selected work is a two-column HTML `<table>`, one card per project in portfolio order: screenshot (links to the
  project page), `<b>NN · Name</b>` with the subtitle in `<sub>`, the tagline in `<i>` (from `projects.ts`), the stack as one
  `<sub>` line joined with ` · `, then Case study · Video m:ss (`/projects/<slug>/walkthrough-720.mp4`) · Source. Keep it
  that short: highlights live on the case study, not here.
- Badge logos: Shields.io `logo=` names; when one is missing, a base64 SVG or PNG data URI.
- Every image is a local file, so nothing breaks when a remote URL changes: badges in `assets/badges/`, the
  skill icons in `assets/icons/`, the typing line in `assets/typing.svg`. `assets/sources.json` maps each file to the
  URL it was rendered from; to change a badge, edit that URL, download the SVG over the file and keep the README path.
  Only the live counters (GitHub followers, profile views) stay remote, because a copy would freeze them.
- Every image has a descriptive `alt`.
- `googlefd88f5d13cd71b69.html` is the Google Search Console verification file: never delete it.
- No emojis. Commit messages describe what changed on the profile.

## Status

Last updated: 2026-12-22. RackLedger added as project 01 with four real sample screenshots, a 1:47 narrated walkthrough, a six-minute case study and seven-minute article. The public project mirror and links are served from GitHub Pages; the portfolio changes remain local as requested. The v1.0.2 OCI release is signed and its Artifact Hub package displays Signed and Verified Publisher badges; Official status request #5011 is pending. GitHub, GitLab and Codeberg are archived, with Bitbucket retaining the matching source snapshot. Codex now shows 15 shipped. RestoreJury added as project 01 with three real fixture screenshots, narrated walkthrough, an engineering article and case study. Portfolio changes are awaiting deployment; the signed OCI chart and OLM bundle are published, and both Artifact Hub repos are indexed and Verified Publishers. Helm chart 1.0.1 carries the Signed badge; Official status request #5010 is pending. Codex now shows 14 shipped. HookLarder added as project 01 with documented product and console screenshots, a narrated walkthrough, a technical article, a case study and verified Helm and Tekton packages. HookLarder is archived on GitHub, GitLab and Codeberg; Bitbucket is a matching source mirror. Codex now shows 13 shipped. HoliCast added as project 01 with a narrated walkthrough, a technical article, a case study, a v0.1.0 GitHub preview and live Cloudflare documentation. HoliCast is archived on GitHub, GitLab and Codeberg; Bitbucket is a source mirror. Codex now shows 12 shipped. GrantLapse added as project 01 with a narrated dashboard fixture walkthrough, a technical article, a case study and verified Helm and OLM packages. GrantLapse is archived on GitHub, GitLab and Codeberg; Bitbucket is a source mirror. Codex now shows 11 shipped. DeleteSense added as project 01 with a narrated walkthrough, a technical article, a case study and links to the Krew, Helm and Kubewarden packages. CronWitness added as project 01 (Kubernetes CronJob output verification, a Headlamp interface, a narrated walkthrough, a case study and a technical article). CronWitness is archived on GitHub, GitLab and Codeberg. Bitbucket is a source mirror. Codex now shows 10 shipped. ClosureImpact added as project 01 (exchange closures, reproducible estimates, a case study, article and walkthrough). Codex now shows 9 shipped. ArticleGap added as project 01 (Django, Wikimedia APIs, Vue and MariaDB, with a case study, article and walkthrough). Archivell was added before it (document management in Java and Spring Boot, built solo with Codex on GPT-6.2 Sol at medium effort; case study, "A draft isn't hidden if search can find it" article and a 1:38 walkthrough; Codex now shows 7 shipped; archived, so listed in SECURITY.md). ZimShelf added before it (offline ZIM reader for Linux in C++ and Qt, built with Codex and Claude Code at medium effort; case study, "Half a file is only useful if it's the same file" article and a 1:38 walkthrough; Codex now shows 6 shipped and Claude Code 5; archived, so listed in SECURITY.md). SignetVault added before it (Rust and BDK 2-of-3 multisig coordinator for Bitcoin signet, built with Codex on GPT-6.2 Sol at high effort; case study, "A PSBT is a claim, not a fact" article and a 1:33 walkthrough; Codex now shows 5 shipped; archived, so listed in SECURITY.md). Headlamp OpenTelemetry Plugin and Holiday Atlas were added before it. CalendarGate added as project 01 (Go and Kubebuilder Kubernetes operator for holiday-aware rollout freezes, built with Codex on GPT-6.2 Sol at medium effort; case study, article and a 1:33 walkthrough; Codex now shows 2 shipped). SighashLab added before it (Rust and React Bitcoin protocol workbench built with Codex; case study, article and a 1:22 walkthrough; Codex now shows 1 shipped). PO Review Studio added before it (Qt 6 and KDE desktop tool for reviewing .po translations; case study, article and a 1:20 walkthrough); README counts say projects, not platforms. Daftar added before it (verifiable archive of official holiday notices; case study, article and a 1:20 walkthrough). 29 certificates (HackerRank and DataCamp added; none that expire, no Credly badges); Stack table shows proof (verified certificates or case studies), not self-rated dots. Project subtitles and stacks match projects.ts; Google Play developer page in Career and Contact. Twenty-seven projects: RackLedger, RestoreJury, HookLarder, HoliCast, GrantLapse, DeleteSense, CronWitness, ClosureImpact, ArticleGap, Archivell, ZimShelf, SignetVault, Headlamp OpenTelemetry Plugin, Holiday Atlas, CalendarGate, SighashLab, PO Review Studio, Daftar, Baithak, Karobar ERP, OfflineShelf, MarketClock, HolidayOps, Zovita+, BookMyMovie, GleanGrid,
Commerza (all 2026). 29 certificates, LeetCode 676 solved, 101 articles written (97 deployed on the portfolio until its next update), Zovita+ 211 tests. Wiki
enabled as a short reference mirror of the README. No releases or tags: this is a profile page, not
software. `master` is protected by the "Protect master" ruleset (no deletion, no force push).
CONTRIBUTING.md and SECURITY.md cover corrections and reports.
