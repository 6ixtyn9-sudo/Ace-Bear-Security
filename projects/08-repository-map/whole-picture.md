# Whole picture — repository map for reviewing agents

> Snapshot pulled 2026-12-25. Re-verify hashes/counts before citing them
> in any review or external document. This file exists so an agent working
> only in the Ace Bear repo can see the full system — the three
> association repos are separate, live, and not mirrored here.
> Do not copy association files into this repo as "truth": they diverge
> silently. Always pull the source repo and cite repo + file + date.

## The system at a glance

| Repo (owner 6ixtyn9-sudo) | Role | Live site |
|---|---|---|
| `Ace-Bear-Security` (this repo) | Ace Bear Security (Pty) Ltd site on `main`; `projects/` desk on main since PR #66 | acebear.co.za (custom domain) |
| `West-Rand-Rottweiler-Association-` | WRRA — Rottweiler association (first, foundation stock exists) | https://6ixtyn9-sudo.github.io/West-Rand-Rottweiler-Association-/ |
| `West-Rand-GSD-Association-` | German Shepherd association (no stock yet, by design) | https://6ixtyn9-sudo.github.io/West-Rand-GSD-Association-/ |
| `West-Rand-Belgian-Shepherd-Association-` | Belgian Shepherd association (no stock yet; template source for website pattern) | https://6ixtyn9-sudo.github.io/West-Rand-Belgian-Shepherd-Association-/ |

Note the trailing dash on association repo names — guessing without it 404s.

## Per-association snapshot (2026-12-25 pulls)

Common shell in every association repo: `README.md`, `assets/`,
`cost-model.md`, `custodian-scorecard.md`, `dog-ledger.csv`,
`litter-log.csv`, `sponsor-outreach-log.csv`, `sponsor-playbook.md`,
`standards.md`, `index.html`. WRRA additionally has a `.github/` folder;
the other two do not (drift — verify intent, see X6).

| Fact | WRRA | GSD | Belgian Shepherd |
|---|---|---|---|
| Live index md5 | `2c75f532c1cf9484df184a34da1e1062` | `515ed73a55f00e88a22b7add7e574aea` | `aca1fae81e9e0afa2d15150e7d8e0901` |
| Site structure | 7 sections, indices 01–07, identical band rotation on all three | same | same |
| Breed section | 02 · The breed, black-with-tan only colour (correct per FCI 147) | 02 · The breed; colours corrected to solid black / saddle / sable | 02 · The breed; four varieties + cards (template source) |
| Custodian paragraph | Breed-specific third paragraph present | present | present (original) |
| Dog image refs | `mark.png?v=11` x4, `mark-light.png?v=12` x5, favicon `?v=11` | `dog.png` x3, `dog-light.png` x6, favicon (unversioned) | `mark.png` x4, `mark-light.png?v=1` x5 (dark-mode fringe rebuild), favicon |
| Theme storage key | `wrra-theme` | `gsd-theme` | `wrbsa-theme` (per-site since mobile fix; no cross-site leak) |
| dog-ledger.csv | 3 data rows (foundation dogs) | 0 (headers only, by design) | 0 (headers only, by design) |
| litter-log.csv | 1 data row | 0 | 0 |
| sponsor-outreach-log.csv | 8 data rows — verify real vs seed before citing | 0 | 0 |
| Sterilisation (pet placements) | delayed >12 months | delayed >18 months | delayed >12 months |
| Breed-specific standards deltas | Foundation stock on record (dam, son, siblings) | DM DNA recorded; carriers bred only to clear partners; socialisation 3–14 weeks recorded per puppy | Variety recorded per dog at all times; variety discipline (§0a); socialisation 3–14 weeks |
| Cost model | Original base model: cohort R43,800, R14,600/accepted at 50%, all quotes pending | Carried-over clone, own disclaimer in file | Carried-over clone, own disclaimer in file |
| Domain language on site | Mentions `wra.co.za` (placeholder path) | "none yet / not owned" language | "not owned" language |

## Cross-repo red-team addendum (findings only visible across repos)

### X1. Copy-between-repos risk is proven, not theoretical
The breed media queries were lost on WRRA/GSD when the Belgian CSS chunk
was transplanted and cut at a comment that sat *before* them. Result:
two-column squeeze on phones, found by the Founder's thumb, not by review.
Protocol for any future cross-repo copy: count selectors and @media
blocks before/after, diff the rule sets, and simulate phone widths
(390px / 640px / 920px) before committing.

### X2. Clone documents drift silently
Cost models are one base model with breed names swapped; standards share
a spine with intentional breed deltas (sterilisation windows, DM DNA,
variety recording). Nobody owns a stated master template, so edits in one
repo may never reach the others.
Fix direction: this desk lists the intentional deltas (table above);
any standards/cost change must state which repos it applies to.

### X3. Maturity signalling is inconsistent across the three sites
WRRA language implies a domain path (`wra.co.za`); GSD/Belgian say domain
not owned/none yet; all three speak present-tense "association" while
entities are in formation and only WRRA holds dogs. A funder comparing
sites sees mixed maturity.
Fix direction: align "in formation / pilot" honesty + domain status
wording across all three before funder approaches (see 03-funders).

### X4. Readiness is asymmetric — pitch must not imply symmetry
WRRA has dogs/litter/sponsor-log rows; GSD and Belgian are headers-only
by design (no stock acquired). That supports WRRA-first sequencing and
contradicts any "three associations ready" phrasing.

### X5. Versioning/theme conventions diverged, then were partly unified
Asset versioning differs per repo (WRRA ?v=11/12, GSD unversioned, BS
?v=1 on dark variant only). Theme keys are now per-site. Gate-1 ref
counts per repo remain mandatory on every agent task; never assume
counts carry across repos.

### X6. Structural drift already present
Only WRRA's repo listing includes `.github/`. Verify whether that is
intended ops (Pages workflow) or residue, and align deliberately —
silent drift is how X1-class bugs breed.

## Reading order for any reviewing agent

1. `projects/README.md` (continuity brief + decisions)
2. This file (whole picture)
3. `projects/reviews/red-team-review-2026-12-25.md` (findings + gates)
4. Per association: `standards.md`, `cost-model.md`,
   `custodian-scorecard.md`, `sponsor-playbook.md`, both CSV ledgers
5. Live sites at phone width (390px) in light AND dark themes
Cite facts as repo + file + pull date. If a claim can't be traced to a
pulled file, mark it unverified — that rule is the point of this desk.
