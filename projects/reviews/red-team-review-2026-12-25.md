# Red-team review — projects desk (before any merge or external use)

> Reviewer: founding-team agent (self-review, requested by Founder).
> Scope: all 9 files in `projects/` as committed to the session branch.
> Verdict up front: **do not merge this material into any external-facing
> pack yet.** The honest frame (no guaranteed acceptance, no endorsement
> claims, separate breeds/funds) is sound. The weaknesses below are
> sequencing, capacity and evidence gaps — the exact points a committee,
> a custodian-company manager or an investor will attack first.
> This review lives on the session branch only. Nothing merges to main.

## Critical findings (fix before pitching anyone)

### C1. Contracting capacity is muddled — NPC ≠ PBO ≠ 6 months
The desk repeatedly frames "registration = ~6 months, run in parallel,"
which conflates three different steps: NPC incorporation at CIPC is days
(https://accounter.co.za/compliance/npc/registration), while SARS PBO
approval is the slow step (3–6 months) and 18A is separate again
(https://www.kaycie.co.za/pbo-registration-18a-approval/).
Consequence if unchallenged: the programme approaches companies and
funders while nobody can legally sign, invoice or hold a bank account —
and if the Founder signs personally in the interim, that is personal
liability, not association liability.
Fix: split the timeline in every file. Incorporate the NPCs immediately
(cheap, fast, three unconnected directors each); run founder-funded pilot
activity under the NPCs while PBO/18A pend. Attorney confirms interim
contracting form before any custodian agreement is signed.

### C2. No service-side parameters in writing
The pitch assumes dogs can simply be "presented for assessment." Nowhere
does the desk record confirmed intake parameters: which breeds, age window
(standards say 9 months–3 years), assessment cadence, annual capacity,
vet/quarantine requirements, handover documentation. Expressed interest
in breeds is not an intake commitment.
Fix: a one-page parameters note confirmed via the liaison (breeds, age
window, cadence, capacity range, vet requirements, paperwork) becomes a
gate before litter numbers are quoted to any funder. Until then, all
numbers stay labelled internal planning assumptions.

### C3. Trainer dependency is the programme's single point of failure
The adviser pack is an agenda, not a curriculum, commitment or fee basis.
Custodian-company approaches made before that visit promise a training
programme that does not yet exist. Handler churn in security companies
compounds it.
Fix: reorder explicitly — exploratory custodian meetings may precede the
visit, but no custodian signs, and no litter is contracted, until the
adviser curriculum v1 + prohibited-methods list + work/rest ceilings
exist and at least two understudy trainers are named.

### C4. Insurance/liability is a [DECIDE] dressed as a settled answer
`00-pitch` tells companies the cost/risk "matrix [is] agreed upfront,"
while `01-custodian-agreements` leaves insurance scope, vet thresholds
and liability allocation to a broker who has not been engaged. Young
dogs doing real work around the public/guards creates third-party injury
exposure that neither file prices or assigns.
Fix: downgrade the pitch wording to "matrix agreed with broker/insurer
before placement," engage the broker as a named early task, and prohibit
operational deployment until cover is confirmed in writing.

### C5. Sponsorship legality is gated behind homework not yet done
Restricted-purpose "sponsor a litter" offers with naming/reporting/visit
benefits may classify as sponsorship (advertising) rather than donations,
with different tax/CSI treatment; public solicitation has its own
compliance expectations. The attorney question list currently sits at the
bottom of the agreement skeleton as an afterthought.
Fix: attorney memo (fundraising compliance, sponsorship vs donation
classification, pre-18A receipt prohibition, conduit options) becomes
Gate 1 for all funder asks. Guideline research may proceed; money asks wait.

## High findings

### H1. Cost models are clones — committees will smell it
03-funders presents one R43,800 build-up derived from the Rottweiler
model, although GSD and Belgian models were copied with breed names
swapped (their own files admit "carried over … pending breed-specific
quotes"). Breed-specific deltas are knowable now even pre-quote: GSD DM
DNA testing, Belgian variety-appropriate screening, litter-size ranges.
Fix: add explicit per-breed delta lines (estimates, labelled) so no
funder sees identical numbers three times.

### H2. Exit costs are unbudgeted
At 25% acceptance (vs 50% base), rejected dogs accumulate in custodian
care accruing feed/vet/supervision costs that appear nowhere in the
cohort build-up. Abandonment of a rejected dog is also an offence risk
under the Animal Protection Act if a custodian simply stops caring for it
(https://cer.org.za/wp-content/uploads/2019/11/Animals-Protection-Act-No.-71-of-1962.pdf).
Fix: per-cohort exit contingency line [DECIDE amount with vet/rehoming
partner] and a maximum holding period per exit pathway in agreements.

### H3. Genetic bottleneck at founding
"Three females" per breed, bred repeatedly, is a founder-effect/COI risk.
Neither skeleton states minimum unrelated females, sire count, rotation
caps or a COI threshold for the first generation — yet gene-pool
management is a headline claim.
Fix: state founding-genetics targets per breed (e.g. min unrelated
females/sires, max COI, rotation rule) before first matings are planned.

### H4. SPCA script misses the hardest objection
The script prepares for process objections but not the philosophical one:
"Why breed more dogs while shelters are full?" Also, each society is
independent/autonomous (https://nspca.co.za/about-us/), so national may
refer the programme back to local level after all.
Fix: add the objection + answer (purpose-bred for a documented service
shortage; exits to rehoming; standards above minimums; inspection
invited) and a dual-track plan: national direction, local execution.

### H5. Umbrella readiness can be inflated by custodians
The one-minute answer is only as honest as custodian self-reporting.
Security companies have incentives to mark their own dogs "ready."
Fix: register statuses move to "ready" only on independent assessor
sign-off (evidence attached), never on custodian assertion.

### H6. Related-party optics (founder companies as custodians)
The Founder's security vehicle and the Investor's company both sit in
the custodian/funder orbit. Undisclosed, that reads as funds circulating
to related parties. The desk mentions arm's length but no mechanism.
Fix: conflicts register from day one, custodian fees at documented market
rates, independent assessor for related-party dogs, disclosure pack for
funders. Consider whether the first cohort should deliberately exclude
related-party custodians to prove independence.

## Medium findings

- **M1 Supabase-first overbuild risk:** schema before entities/dogs,
  unnamed maintenance owner, POPIA operator terms with the platform
  unexamined, backup/restore untested. Mitigation: core-entities-only
  MVP, named data owner, restore test before launch.
- **M2 Mines: wrong-desk risk.** CSI (community investment) and mine
  security procurement (buying K9 capability) are different conversations
  with different people and compliance. Map both desks; never blur them.
- **M3 The 31 December decision deadline is not credible** across festive
  shutdowns (attorney, adviser travel, SPCA, mines all closed/limited).
  Internal decisions can close; external commitments cannot. Reset dates.
- **M4 Phase metrics are vague:** "Pilot-100" counts what — born, placed,
  assessed? Define the unit or a committee will.
- **M5 LinkedIn protocol needs a decline path:** personalised research is
  fine; repeated approaches after a no, or bumping gatekeepers repeatedly,
  burns the West Rand's small K9 world. One follow-up rule applies.
- **M6 Websites speak present tense** ("association" operating now) while
  entities/pilot activity are in formation. Pitch must say "in formation"
  prospectively until NPCs exist — the sites' unofficial-pilot language
  helps but does not carry this alone.
- **M7 Agreement skeleton is generic where breeds differ** (sterilisation
  timing, health panels, DM-type screening). Schedules must reference
  per-breed standards annexes explicitly, never copy generic timing.
- **M8 Gift of the Givers mandate fit is assumed, not researched.** A
  disaster-relief organisation may not fund breeding associations at all;
  their police donations do not imply this mandate. Research gate first.

## What survives hostile review (keep)

- No guaranteed acceptance/numbers/dates; service sole selector. Correct
  and credibility-saving — say it first, everywhere.
- Separate breed entities/funds/gene pools + switchboard umbrella.
  Failure isolation logic is sound (subject to C1 entity sequencing).
- Animal Protection Act grounding: "owner" includes custodian control,
  deemed-permitted supervision duty — inspections are legally load-bearing.
  (https://cer.org.za/wp-content/uploads/2019/11/Animals-Protection-Act-No.-71-of-1962.pdf)
- Five Freedoms floor and honest exits; names rule for uncommitted people.
- No sensitive data on websites; Supabase access layering concept.

## Recommended gate order (revised)

G0 Internal: NPC incorporations filed; fiduciary criteria + candidates;
   conflicts register started; broker engaged.
G1 Professional: attorney memo (capacity + sponsorship legality);
   Senior K9 Training Adviser visit → curriculum v1; vet/lab/assessor quotes.
G2 Direction: SPCA national process confirmed; service parameters note (C2).
G3 Money: breed-adjusted budgets re-issued; mines/Gift asks with gate pack.
G4 Partners: custodian agreements signed (post-C3/C4), first placements.
Nothing external is presented as settled before its gate.

## Addendum 2026-12-25 — cross-repo findings (whole picture)

See the "Whole picture" section in `projects/README.md` for the dated repo
snapshot. Findings that only appear when all three association repos
are read together:

- **X1 (new, high):** cross-repo copying lost the breed stacking media
  queries on WRRA/GSD phones — proof that template transplants need
  rule/media counts and phone-width simulation. The fix is live on both
  (WRRA `2c75f532...`, GSD `515ed73a...`).
- **X2:** cost models are clones; standards share a spine with intended
  breed deltas (sterilisation >12mo WRRA/BS vs >18mo GSD; DM DNA in GSD;
  variety recording in Belgian). No master-template ownership stated.
- **X3:** domain/maturity language differs per site (WRRA names a domain
  path; GSD/Belgian say not owned/none yet). Align before funder asks.
- **X4:** ledgers prove asymmetry: WRRA holds foundation-dog rows;
  GSD/Belgian headers-only by design. Never pitch symmetric readiness.
- **X5:** asset versioning conventions differ per repo; Gate-1 counts
  per repo remain mandatory (theme keys are now per-site and fixed).
- **X6:** only WRRA's repo listing shows `.github/` — verify intent.

These upgrade M1/M6 from observations to evidence and add a standing
rule: no cross-repo copy without a before/after rule-and-media diff.
