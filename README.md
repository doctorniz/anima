# Anima

**A quiet, private companion for emotional wellbeing and reflective practice.**

Anima brings together guided reflection, journalling, meditation and breathing, affirmations,
and strengths-based and CBT/DBT-informed self-help skills in one calm place. Your entries stay
on your device. Anima is a self-help tool. It is not therapy, it does not diagnose, and it does
not replace a doctor, therapist or crisis service.

> **Status: early scaffold (v0.1).** Five sections exist with working basics. Live AI
> conversation, the full exercise library and clinical review are **not built yet**. See
> [What works today](#what-works-today) and [Roadmap](#roadmap).

---

## Why Anima

Most wellbeing apps do one thing well: a meditation timer, a mood tracker, or a journal. People
often need them together, in small moments, without having to switch apps or hand their most
personal writing to a server. Anima aims to be the gentle middle ground:

- **Reflect** on how you feel, with questions rather than verdicts.
- **Practise** a short skill when you need one: breathing, grounding, or a CBT/DBT technique.
- **Notice what is going well**, through gratitude and strengths, in your own words.
- **Keep it yours**: local-first storage, no account, no streaks, no leaderboard.

## Who it is for

- Adults who want a steady, low-pressure habit of reflection between therapy sessions, or
  instead of starting one.
- People learning CBT or DBT skills who want to read and revisit them at their own pace.
- Anyone who finds a blank journal intimidating and would like prompts that are kind, specific
  and not preachy.

Anima is **not** designed for people in crisis, and it is not a clinical tool for clinicians.
See [Wellbeing and safety boundaries](#wellbeing-and-safety-boundaries).

## Where Anima sits

Anima is one of a small family of local-first personal apps that share a design approach: your
data stays in files and storage you control, and nothing leaves your device by default.

| App | Focus |
| --- | --- |
| Knowledge and planning | Organising notes, tasks and documents |
| Personal health records | Recording health information, habits and fitness |
| **Anima** | **Emotional wellbeing and reflective practice** |

Each app is separate. Anima does not read from, write to, or share data with the others. Any
future link between them would be opt-in, user-chosen and listed here before it exists.

---

## Feature pillars

The full intended scope. Items marked *planned* are not built yet.

| Pillar | Intent | Status |
| --- | --- | --- |
| **Today** | Gentle daily check-in with a suggested practice you can ignore | Working (basic) |
| **Talk** | Guided, supportive conversation and reflection questions | Planned (placeholder screen) |
| **Journal** | Free reflection and gratitude, with rotating prompts | Working (basic) |
| **Practice** | Paced breathing, grounding, and CBT/DBT skill reading | Working (basic); content review pending |
| **Strengths** | Strengths reflection and your own affirmations | Working (basic) |
| Exercise library | Larger, clinician-reviewed set of skills and practices | Planned |
| Crisis signposting | Region-specific help resources | Planned (general notice only today) |
| Optional on-device AI | Conversation that works without sending text to a cloud service | Planned, opt-in |

### Terms used in this app

- **CBT (cognitive behavioural therapy)**: a structured approach to noticing unhelpful thoughts,
  checking them against evidence, and trying more balanced ways of seeing a situation.
- **DBT (dialectical behaviour therapy)**: a skills-based approach that includes ways to get through
  intense emotions without making things worse (distress tolerance), and ways to act against an
  urge when the urge is not helping (opposite action).
- **Grounding**: attention exercises that bring you back to the present, such as the 5-4-3-2-1
  method.
- **Strengths-based practice**: focusing on what is working and what you are good at, alongside
  problems, rather than only on deficits.

---

## What works today

Everything below runs in the browser, offline, with no account.

**Working (basic version)**

- **Today**: a 1-to-5 mood check-in, one per day, with an optional note. It suggests a practice
  for the rating. Saving replaces today's entry rather than adding streaks.
- **Journal**: free-reflection and gratitude entries, newest first, with delete. Entries must
  contain text. Gratitude prompts rotate by day of year.
- **Practice**: a paced breathing timer with two patterns (box breathing, and a longer exhale),
  a 5-4-3-2-1 grounding walkthrough, and short reading notes on CBT and DBT skills.
- **Strengths**: a list of affirmations you write yourself (up to 50), with duplicate and length
  checks. Anima does not write affirmations on your behalf.
- **Safety notice** on Today (for low ratings), Talk, and Practice, pointing to emergency numbers
  and to professional help.

**Placeholder only**

- **Talk**: describes the planned conversation space. No AI is connected, and no messages are sent
  anywhere.
- **CBT and DBT content**: short descriptions written for orientation. They have **not** been
  reviewed by a clinician and are not a course.

---

## Quick start

Requirements: [Node.js](https://nodejs.org/) 20 or newer, and npm.

```bash
npm install
npm run dev      # start the app at http://localhost:5173
```

Other scripts:

```bash
npm test         # run unit tests (Vitest)
npm run typecheck
npm run build    # type-check, then produce a static build in dist/
npm run preview  # serve the built app locally
```

The `.npmrc` file sets `legacy-peer-deps=true`. npm 10's peer-dependency resolver fails on this
dependency tree without it.

### Project layout

```text
src/
  App.tsx              navigation shell (five sections)
  main.tsx             entry point
  styles.css           calm, neutral styling
  components/          shared UI, including the safety notice
  screens/             one file per section
  lib/
    storage.ts         local-only key-value storage, namespaced under "anima.v1."
    useStoredState.ts  React hook that saves state on this device
    checkin.ts         mood rating, practice suggestion, local date key
    journal.ts         entries, validation, gratitude prompts
    breathing.ts       pattern timing (pure logic, tested)
    strengths.ts       affirmation list rules (pure logic, tested)
    lib.test.ts        unit tests for the logic above
```

---

## Data and privacy

- **Local first.** Check-ins, journal entries and affirmations are stored in your browser's
  `localStorage`, under keys starting with `anima.v1.`. Nothing is sent to a server. The app makes
  no network requests at runtime.
- **No account, no analytics, no tracking** in this scaffold.
- **Separate from sibling apps.** Anima does not read or write other apps' data.
- **Your control.** You can delete any journal entry or affirmation. Clearing your browser's site
  data for Anima removes everything the app stored.
- **Limitations.** Browser storage is tied to one browser on one device, can be cleared by the
  browser, and is not encrypted by Anima. If you need backups or cross-device use, that is a
  later phase and will be opt-in.
- **Sensitive by nature.** Emotional entries can be very personal. Keep the device itself locked
  and private.

---

## Wellbeing and safety boundaries

Anima is designed to support reflection and self-help. It is not designed to treat any condition.

- **Not a substitute for care.** Anima does not diagnose, prescribe, or give treatment advice.
  If you are struggling, a doctor, therapist, or counsellor is the right place to start.
- **Not a crisis service.** If you are in danger or might hurt yourself, call your local emergency
  number now. The app shows 112 (EU) and 911 (US) as examples, and will show region-specific
  helplines once they are reviewed. Anima cannot respond to emergencies.
- **No pressure.** There are no streaks, scores, or reminders that shame you for missing a day.
- **Pace yourself.** Stop any breathing practice that makes you dizzy or unwell.
- **Affirmations are yours.** They work best when you can believe them. Anima will not generate
  praise for you.
- **No clinical claims.** Nothing here has been shown to treat or prevent any condition.

### Plan for clinician-reviewed content

Before any CBT or DBT exercise is presented as a guided practice:

1. Write each exercise from a published, credited source.
2. Have it reviewed by a clinician who is trained in that approach, and record the reviewer's
   role and date in the repository (not their personal details).
3. Add an explicit "not reviewed" label to anything that has not passed step 2. Today, all CBT/DBT
   text carries that label.
4. Keep a changelog of content revisions.

### Plan for crisis signposting

- Use a region-by-region list of emergency numbers and helplines, each verified against an
  official source, with a "last checked" date.
- Show the list from the safety notice, not only on request.
- Keep the wording plain. Anima should never suggest it can handle an emergency.

---

## Roadmap

| Phase | Goal | Status |
| --- | --- | --- |
| **0. Scaffold** | Navigation, five sections, local storage, tests, this README | **Done (this repo)** |
| **1. Core practice** | Richer breathing and grounding sessions, journal prompts, editable check-in history | Next |
| **2. Content** | Credited CBT/DBT skill library, clinician review process, region-specific crisis resources | Planned |
| **3. Strengths and affirmations** | Strengths inventory, reflection history, optional export of your own entries | Planned |
| **4. Talk (optional AI)** | Opt-in conversation that runs on-device by default, with clear limits and crisis handling | Planned |
| **5. Polish and platforms** | Accessibility audit, packaging as a desktop or mobile app, backups you control | Planned |

Dates are not promised. Phases may change as content review and user feedback come in.

---

## Contributing

Issues and pull requests are welcome, especially for accessibility, wording review, and
clinical content review. Please keep these principles:

- No new network calls or third-party trackers without a clear, opt-in reason.
- No streaks, scores, or guilt-based messages.
- Mark anything that is placeholder or unreviewed as such.

## Licence

MIT. See [LICENSE](./LICENSE).
