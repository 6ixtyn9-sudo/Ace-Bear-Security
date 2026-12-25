# External red team — DeepSeek attack, 2026-12-25 (Founder-verified)

> Provenance: Founder ran the attack prompt (red-team packet) past DeepSeek
> and pasted the full output into the working chat on 2026-12-25. A z.ai run
> of the same prompt was still in progress at filing time — file it as a
> third review when it lands and compare: agreement = likely real weakness,
> disagreement = fact-check both.
> Status: **UNVERIFIED external attack.** DeepSeek's Rand ranges carry no
> URL sources (it marks them UNVERIFIED itself). Nothing below replaces a
> Founder decision or a desk figure until the Founder approves it and
> quotes validate it. Roles only — no personal names.

## A. What survives verification (checked against source docs 2026-12-25)

1. **The R43,800 cohort base is not defensible as a base case.** Every line
   in all three cost models is marked PENDING, and several lines cannot be
   full cohort costs as labelled: dam upkeep R3,000 for gestation+lactation
   of a large breed; puppy vet R4,800 for 6 pups × 3 vaccine rounds +
   deworming; microchips R1,200 (R200/dog); transport R1,500 across
   9–24 months of trips. Direction of DeepSeek's attack survives; its exact
   replacement ranges do not (see B).
2. **Omitted cost lines are genuinely absent** from the cost models
   (verified by search): stud fees / AI / progesterone timing / sire
   travel; dam acquisition and lifetime keeping; funded exit pathway
   (holding, sterilisation, rehoming for failed dogs — standards describe
   the pathway, no cost line funds it); retired-dog lifetime cost after
   association first-refusal; contingency (none exists); trainer /
   understudy-trainer costs; kennel build/upgrade capital if a custodian
   facility needs work; legal memo and broker engagement; inflation and
   VAT treatment over a 1–3 year horizon.
3. **"Under R100,000 per accepted" is a weak target at the claimed cost.**
   At R43,800/cohort even 1 accepted passes. The target only bites when a
   cohort costs >R100,000 or produces zero accepted — which the current
   sensitivity table never models. Keep the metric, stop presenting it as
   proof of efficiency.
4. **The Guide-Dogs benchmark is unsourced in our own files.** All three
   cost models state "SA Guide-Dogs trains a dog for >R100,000" with no
   citation. Earlier research found conflicting figures (~R500,000 per
   trained dog in one 2022 source; older ~R80,000) — do not quote a single
   number. DeepSeek's apples-to-oranges point also survives: Guide-Dogs
   cost includes lifetime training/aftercare; ours is breeding+raising
   only, the service trains.
5. **"SPCA as welfare auditor" is written as a commitment in association
   docs.** Standards §6 ("approached as a welfare AUDITOR… inspection")
   and cost-model quote-list Q8 ("SPCA (welfare auditor)") read as if the
   arrangement exists. The desk position is direction-seeking, never
   endorsement (see 04-spca-national). Wording alignment needed — via
   Founder-approved prompts to the association repos, not silently.
6. **R14,600/accepted is a probability sold as a unit.** The desk funders
   file already hedges ("pooled… probabilistic", "prices re-issued after
   quotes"), but any external sponsor wording must lead with the
   possibility of a zero-acceptance cohort. DeepSeek's candidate wording
   is in E(a).
7. **Related-party controls converge with our own H6** and extend it:
   conflicts register day one, market-rate quotes from ≥2 unrelated
   suppliers, quarterly related-party disclosure to funders, independent
   assessor for related-party dogs, cohort-1 exclusion of related-party
   custodians as a Founder decision (D1 below).
8. **Cashflow/tranche attack survives.** Costs land 9–24 months before the
   first possible acceptance. Milestone tranches with kill criteria
   (section D) replace any single-cheque pilot ask.
9. **New persona questions worth keeping:** breed-club elder (studbook /
   registry legitimacy, KUSA/breed-council route — currently unaddressed
   anywhere in the desk); custodian MD economics (who pays for 18 months
   of kennel time on a rejected dog?); "why breed while shelters are
   full?" as the SPCA opening objection; vet/geneticist on minimum
   unrelated founder females + COI ceiling before first mating.

## B. Unverified or wrong — do NOT quote externally

- **All rebuilt Rand ranges** (feed R60–80/kg, vet consult/vaccine prices,
  assessor day-rates, caesarean R8–20k at an unsourced 20–30% rate,
  overhead audit/legal ranges). Plausible as questions for quotes; zero
  sourced weight until ≥6/8 quotes land.
- **Midpoint arithmetic is wrong.** DeepSeek's low lines sum to R76,600
  (not ~R76,000 — close), high lines to R164,000 (not R161,000), and the
  midpoint is **R120,300**, not ~R110,000. Its §4 table then uses R110,000
  as the midpoint. Treat R76k–R164k as one model's unverified spread only.
- **Acceptance table sloppiness:** 25% of 6 assessed = 1.5 dogs expected;
  the "R110k at 25% / R110k–R220k" cells confuse 1 vs 2 accepted (at
  R110,000/cohort: 1 accepted = R110,000; 2 accepted = R55,000). The
  break-even logic (accepted ≥ cohort ÷ R100,000) is correct; the cells
  around it are not.
- **"Guide-dog programmes achieve 40–70%"** — unsourced in DeepSeek's
  output. 50% acceptance remains an unverified planning assumption;
  model 20–30% for sceptical audiences until real data exists.
- **Overhead split assumes 3 cohorts/year per association.** Pilot cadence
  is not yet decided; at 1 cohort/year/association the full annual
  overhead lands on that cohort. Founder decision (D-list).

## C. Where DeepSeek overmarks our sourced research

- **Animal Protection Act 71 of 1962** (owner incl. custody/possession,
  shelter/feed/vet duties, deemed-permitted): Supported — Act text held
  from cer.org.za during desk research. Attorney still to quote exact
  sections in the agreement.
- **NPC (days) → NPO → PBO (slow) → 18A (separate):** sequence supported;
  agreed correction — never promise "~6 months" as one block; split the
  timeline in every file (already C1 in the internal review).
- **Sterilisation delay for large breeds:** principle supported; the
  breed-specific ages (>12 mo Rottweiler/Belgian, >18 mo GSD) still need
  a vet-signed written protocol before external use. Standards already
  require a vet-signed sterilisation plan per dog.
- **POPIA applies** to handler/custodian data: supported. Gaps DeepSeek
  names are real: information officer, Supabase operator agreement,
  retention schedule, restore test.
- **SPCA "hedging":** DeepSeek marks the auditor claim overstated — agreed
  (A5 above). The desk script already asks for direction, not endorsement;
  the association website/standards wording is the lagging surface.

## D. Proposed desk changes (Founder approval required — NOT yet applied)

1. **Budget:** add lines for stud/sire costs, dam acquisition + lifetime,
   exit holding/sterilisation/rehoming per failed dog, retired-dog
   provision, trainer/understudy costs, kennel capital (flagged per
   facility), legal + broker, contingency 10–20%, inflation/VAT note.
   Re-issue ranges only after ≥6/8 quotes; until then every external
   figure is labelled "estimate pending quotes" with the zero-acceptance
   possibility stated in writing.
2. **Internal target hygiene:** keep <R100,000/accepted as an internal
   discipline metric; remove the unsourced Guide-Dogs ">R100,000"
   benchmark sentence from pitch/funder use until a sourced figure exists.
3. **Tranches:** T0 Formation (NPCs, attorney memo, broker, adviser visit
   + curriculum v1, quotes) → T1 Cohort 1 → T2 Cohort 2 (only on reported
   cohort-1 data) → T3 Scale (only after pre-handover + documented
   presentation outcome). Kill criteria per tranche; candidate stop-loss:
   two consecutive cohorts with zero dogs reaching pre-handover = pause
   breeding and re-plan (Founder decision D5).
4. **Gate G5 (new):** no mating until G0–G4 pass AND minimum unrelated
   founder females + COI ceiling are written numbers per breed.
5. **Acceptance reporting:** stratify by track (company vs private), never
   pooled; report born / alive-8wk / assessed-6mo / presented / accepted
   plus actual cost per accepted, quarterly.
6. **Governance additions:** vet among fiduciaries/advisers; breed
   registry/studbook legitimacy route researched before any external ask;
   conflicts register + quarterly related-party disclosure pack ready at
   G3 (money gate).
7. **Wording alignment (later, Founder-approved prompts):** replace
   committed "welfare auditor" phrasing in association standards/cost
   models with direction-seeking language matching 04-spca-national.

## E. Candidate bolstered scripts (DeepSeek drafts — Founder to approve/edit)

**(a) Sponsor/cohort honesty wording (candidate):** "Sponsor one cohort at
actual cost. Our current planning range is pending quote validation. We
report puppies born, alive at 8 weeks, assessed at 6 months, presented to
the service, and accepted — and actual cost per accepted prospect. We do
not promise acceptance; if no dog is accepted, the sponsorship funded the
welfare, health testing and honest exit of every dog in the cohort."
[Fix the range only after quotes; do not carry DeepSeek's R76k–R161k.]

**(b) 60-second pitch (candidate):** problem-first (West Rand has few
professional handlers, no breeding pipeline, no custodian infrastructure);
three associations breed to standard, custodian raising, independent
assessment gates, presentation only; "We do not promise acceptance. We
budget for honest exits. … I am asking for staged, milestone-based
support — not a cheque for a promise." [Verify every problem claim before
use; no benchmark, no R100k claim, no endorsement implication.]

**(c) SPCA national email/call (candidate):** subject "Request for
direction — welfare standards for a West Rand working-dog breeding and
custodian pilot"; asks (a) correct national structure, (b) Five Freedoms
inspection process for breeders/custodian facilities, (c) documentation
expected, (d) rehoming alignment; states "I am not asking for
endorsement"; includes the shelters-full objection + answer (purpose-bred
for documented shortage, funded exits, standards above minimums,
inspection invited). Call ends: "Who is the right person, and may I email
you?" [Compare against 04-spca-national before adopting.]

**(d) Custodian-company approach (candidate):** association owns dogs,
company provides named handler + facility, association provides health
panel/assessments/oversight; honest sequencing — written curriculum,
work/rest ceilings and insurance confirmed in writing **before** anyone is
asked to sign; close by asking what the MD would need to say yes. [Adopt
only once G1 artefacts exist; until then this is a meeting-ask, not a
signing-ask.]

**(e) Mine CSI (candidate):** references the mine's actual published CSI
report/focus (researched per guideline, placeholders filled only from
public sources); staged ask (formation gate first); quarterly born/
alive/assessed/accepted + actual cost reporting; mandate-fit question
asked openly; CSI desk never blurred with mine security procurement.
[EDIT REQUIRED: DeepSeek's "creates local handler posts" benefit claim is
unverified — soften or evidence it before use.]

**(f) Gift of the Givers (candidate):** small test mandate for one cohort,
mandate-fit check before commitment, estimates labelled pending quotes.
[Do not use "they have supported the police before" as a lever — mandate
fit is unresearched (internal M8).]

## F. Founder decisions only the Founder can answer

1. Exclude the Founder's own company as custodian for cohort 1 to prove
   independence — yes/no?
2. Minimum unrelated founder females per breed + maximum COI — numbers?
3. Two understudy trainers (roles) + development plan + cover when the
   Senior K9 Training Adviser is unavailable?
4. Anything signed personally before NPCs exist? If yes, disclose the
   liability; if no, interim contracting form?
5. Stop-loss: how many consecutive zero-progress cohorts pause breeding?
6. Prepared to tell sponsors in writing that cohort 1 may accept zero?
7. Ownership of Investor-funded breeding females — association, Investor,
   or other — in a written agreement before money moves?
8. Pilot cadence (cohorts/year/association) — needed to allocate overhead
   honestly in the re-issued budget?

## Closing line (DeepSeek, endorsed by verification)

Most likely Year-1 failure: setup + cohorts burn R400k–R600k (DeepSeek's
unverified range) with zero acceptances possible inside Year 1, and the
anchor funder walks before the first outcome is visible. Prevention:
no litter before (a) NPC that can sign and bank, (b) curriculum v1 +
work/rest ceilings in writing, (c) insurance confirmed in writing,
(d) anchor funder committed to milestone tranches that state in writing
Year 1 may produce zero accepted dogs.
