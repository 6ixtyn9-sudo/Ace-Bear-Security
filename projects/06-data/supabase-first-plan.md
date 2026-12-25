# Data — Supabase first (start-and-go signal)

> Decision (Founder): start with Supabase, not spreadsheets. A proper register
> from day one signals a start-and-go initiative: launch-ready systems,
> not a pipeline that promises to organise itself later.

## System of record (single source; documents attach, never duplicate)

Core entities:
- associations (breed, entity status, fiduciaries, bank refs — restricted fields)
- dogs (microchip ISO no., breed, sex, DOB, sire/dam, litter, colour/type, status lifecycle)
- litters (dam, sire, whelp date, born/alive counts, costs cohort link)
- custodians (organisations + individuals, track A/B, scorecard, approval status)
- handlers (named per dog, training records, trainer sign-offs)
- placements (dog × custodian periods, facility checklist ref)
- health events (panel results, vaccines, vet visits, sterilisation timing per breed)
- assessments (8wk/6mo/pre-handover scores, assessor id — independence enforced)
- presentations (presented date, service outcome, handover doc ref)
- exits (retired/rehomed/retained-by-custodian agreements, dates)
- costs (cohort cost lines, sponsor/restricted-fund tagging per association)
- communications log (partner/funder/SPCA touches, outcomes, follow-ups)

Lifecycle status is controlled vocabulary — a dog is always in exactly
one state, which is what makes the one-minute umbrella answer honest.

## Access layers

| Audience | Sees |
|---|---|
| Breed association admins | Full access to their breed only |
| Umbrella office | Aggregate counts/readiness across breeds; no bank details |
| Service liaison view | Read-only: counts by breed/age/readiness bucket, presentation-ready list. No custodian personal data, no exact locations |
| Custodians | Own dogs' schedules/logs only |
| Public | Nothing. Websites stay marketing-only, zero register data |

## Security & privacy rules

- POPIA: handler/custodian personal info processed for programme purpose,
  minimal fields, access logged.
- Region & transfer: document the Supabase project region at signup and
  the POPIA s72 cross-border basis; never claim data stays in South
  Africa unless hosted locally. Information Officer registered with the
  Information Regulator before processing at scale; processor terms on
  file; breach procedure written.
- Working-dog locations are operationally sensitive: region-level only
  outside the association; exact addresses restricted to association
  admins + supervisor.
- WhatsApp/Telegram: content-free pings only ("new litter logged",
  "assessment Friday") — never names+locations, never outcomes.
- Weekly encrypted export/backup; deletion = status change, never row
  deletion (ledger integrity mirrors dog-ledger.csv rule). Restore test
  before launch and after schema changes [DECIDE cadence].

## Build order

1. Schema + lifecycle states for Pilot-10 (3 breeds, both custodian tracks).
2. Umbrella aggregate view (the one-minute answer) + liaison read-only view.
3. Document attachments (health panels, agreements, inspection reports).
4. Cost-per-cohort roll-up feeding quarterly sponsor reporting.
