# Sri Siddhi Multi Speciality Hospital — Website

Website for Sri Siddhi Multi Speciality Hospital in Suryapet, Telangana: a single-page hospital site with online appointment booking, an admin portal for the hospital staff, and English / Telugu language support.

## Features

- Landing page with sections for doctors, specialities, facilities, patient journey, testimonials, FAQs and contact details.
- Appointment booking form that validates in the browser and saves a minimal request to Firestore (`appointment_requests`), with a reference number and confirmation modal.
- Admin portal at `/admin` (or `#admin`) for verified hospital staff: lists appointment requests, lets staff update their status and delete them.
- Interactive hospital location map (Google Maps) with directions link and a graceful fallback when quota is exceeded.
- Localized UI (English and Telugu) via `src/i18n/`.

## Tech stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Firebase (Firestore, Authentication with Google sign-in)
- Google Maps (`@vis.gl/react-google-maps`)
- Node's built-in test runner (`node:test`) with `tsx` for TypeScript tests

## Getting started

Prerequisites: [Bun](https://bun.sh) (the project's lockfile is `bun.lock`) and Node.js 22 or newer.

```bash
bun install
cp .env.example .env
bun run dev
```

The dev server runs at http://localhost:3000.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_GOOGLE_MAPS_API_KEY` | For the map section | Google Maps browser API key. Without it the map section renders a fallback. |

`.env.example` also lists `GEMINI_API_KEY` and `APP_URL`, which come from the AI Studio template and are not read by the current app code.

## Scripts

| Command | What it does |
| --- | --- |
| `bun run dev` | Start the Vite dev server on port 3000 |
| `bun run build` | Production build into `dist/` |
| `bun run preview` | Preview the production build |
| `bun run lint` | Type-check the project (`tsc --noEmit`) |
| `bun run test` | Run all unit and Firestore-rules tests |
| `bun run clean` | Remove `dist/` and `server.js` |

## Tests

Tests use `node:test` and are run with `node --import tsx --test`:

- `firestore.rules.test.ts` — verifies every access rule in `firestore.rules` against the "dirty dozen" adversarial payloads described in `security_spec.md`, and checks the rules stay in sync with `firebase-blueprint.json`.
- `src/i18n/translations.test.ts` — translation keys and language utilities.
- `src/utils/adminUtils.test.ts` — admin helpers (stats, filtering, `/admin` route detection).
- `src/utils/appointmentUtils.test.ts` — appointment validation and reference-number generation.
- `src/utils/mapUtils.test.ts` — map URLs, coordinate formatting and quota-error detection.

CI (`.github/workflows/ci.yml`) runs `bun run lint`, `bun run test` and `bun run build` on every pull request and on pushes to `main`.

## Firebase setup

- The web app config lives in `firebase-applet-config.json` (Firebase web API keys are public; access is controlled by security rules).
- Firestore rules are in `firestore.rules`: the public can only create a validated, `pending` request in `appointment_requests`, and only verified admins can read, update its status or delete requests. See `security_spec.md` for the full access model.
- Admin access is granted to the bootstrap admin email in `src/firebase.ts` and to UIDs listed in the `admins` collection, via Google sign-in.
- Deploy the rules with `firebase deploy --only firestore:rules` (or paste `firestore.rules` in the Firebase console).

## Project structure

```
design/                  Reference HTML design and prompt
src/
  components/            Page sections, admin portal, map, modals
  data/hospitalData.ts   Doctors, specialities, facilities, FAQs
  i18n/                  Language context and translations (en, te)
  services/              Firestore appointment requests and admin queries
  utils/                 Pure helpers, each with a *.test.ts file
  firebase.ts            Firebase app, auth and Firestore initialization
firestore.rules          Firestore security rules
firestore.rules.test.ts  Rules contract tests
```
