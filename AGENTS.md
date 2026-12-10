# AGENTS.md

Read `instructions.md` before any work in this repo; it is the source of truth for contributors and AI tools.
If anything here conflicts with it, `instructions.md` wins.

## After a work item ships: roadmap and deploy log

Follow this checklist whenever a work item (feature, bug fix or audit finding) is built, merged or deployed, so the records stay current for the next agent.

- [ ] **Roadmap entry with a status.** Every work item has an entry in `ROADMAP.md` with a status, added in the same PR or before work starts. Keep that status current as the item moves: planned, in progress, in review, merged, then deployed or done. `ROADMAP.md` has no separate legend; its sections are the statuses: `## In progress`, `## Planned / backlog`, `## Shipped` and `## Decided against`. Mark "in review" inline on the entry with the PR link, as existing entries do.
- [ ] **Merging is deploying.** This repo is on Vercel, and `main` deploys to production automatically (https://well-read-learn.vercel.app). A merge to `main` is a production release, so it needs Mike's own merge OK for that PR.
- [ ] **Log the release after a merge.** This repo has no separate deploy log (no `DEPLOY.md`), so `ROADMAP.md` is the release log. On the item's entry, move it to `## Shipped` and record:
  - the PR number and the merge commit SHA,
  - the Vercel production deployment (ID or URL),
  - the date and time in PT,
  - Mike's merge approval, quoted word for word.
- [ ] **Separate steps are logged separately.** Migrations, env var changes and other production steps do not happen on merge. Each needs its own OK from Mike; log each on the same entry when it is done.
- [ ] **Docs-only PR.** Make these doc updates in a docs-only PR right after the release, or in the same PR when possible. A docs-only PR is also a production release when it merges, so it needs Mike's merge OK like any other PR.
- [ ] **Only record what is live.** Never mark something deployed unless the Vercel production deployment for that commit is Ready and live. A merge that failed to deploy is not deployed.
- [ ] **Follow the structure and status legend in `ROADMAP.md`.** Move the item's entry between the existing sections (`## In progress`, `## Planned / backlog`, `## Shipped`, `## Decided against`) and add release details to that entry. Do not add duplicate sections.
