# Contributing

This repository is the GitHub profile page of Syed Ahmer Shah. It is personal, so it does not take
feature contributions, but corrections are welcome.

## What helps

- A broken link, a badge or logo that does not render, or an image that fails to load
- A number or fact that no longer matches [ahmershah.dev](https://ahmershah.dev)
- A typo, or an image without a useful `alt` text

Open an [issue](https://github.com/ahmershahdev/ahmershahdev/issues) that names the section and
what you saw. A screenshot helps for rendering problems.

## Pull requests

Small fixes (links, typos, alt text) are fine as a pull request. Keep in mind:

- [ahmershah.dev](https://ahmershah.dev) is the source of truth. Projects, certificates, skill
  levels and counts are copied from it, never invented here.
- `llms.txt` and `llms-full.txt` are copied unchanged from the live site; do not edit them by hand.
- `googlefd88f5d13cd71b69.html` is a Google Search Console verification file; leave it in place.
- No emojis. Badge logos use Shields.io `logo=` names, or a base64 data URI when the brand is not in
  Simple Icons.

## Review workflow

- Work on a short-lived branch. Every commit, including a documentation or
  asset correction, must reach `master` through a pull request. Direct pushes
  to `master` are prohibited.
- Keep commits small to medium and focused on one reviewable change. Keep
  related corrections together. Split independent changes into separate PRs.
- Add comments only when a critical constraint or a non-obvious decision would
  otherwise be lost. Keep review comments specific and actionable.
- Review the diff and check project links, images, anchors and credential
  counts. Preview layout changes at desktop and phone widths. Include the
  checks and any outstanding issues in the PR.
- Include wiki changes as a patch or page diff in the profile PR. Apply the
  reviewed pages to the separate wiki after approval.
- Keep drafts, private repositories, credentials and unpublished assets out of
  public changes. Verify public mirror URLs and preserve their exact casing.
- Follow the [code of conduct](CODE_OF_CONDUCT.md) in issues, reviews and
  discussions.

## Anything else

For new projects and hiring, use [sales@ahmershah.dev](mailto:sales@ahmershah.dev); for questions about the work itself, use
[ahmershah.dev/#contact](https://ahmershah.dev/#contact) or [hey@ahmershah.dev](mailto:hey@ahmershah.dev). Bugs in one of
the projects belong in that project's own repository.
