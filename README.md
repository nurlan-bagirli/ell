# ELL — English Learning Lab

ELL is a personal, mobile-first English learning workspace with Azerbaijani explanations. The first React foundation focuses on grammar, practice, vocabulary, and honest progress tracking.

## Product direction

- Personal use; local-first data model.
- Hybrid visual language: premium interface with restrained gamification.
- No external AI API or account system in v1.
- Future AI integration can be added behind service interfaces.

## Current modules

- **Overview:** learning dashboard and real local progress.
- **Grammar Lab:** Present Continuous (Unit 1) and Present Simple (Unit 2).
- **Practice Lab:** multiple-choice questions with explanations.
- **Sentence Builder:** free-form sentence practice.
- **Vocabulary Lab:** searchable vocabulary examples.
- **Mistake Journal:** reserved space for structured error tracking.
- **Smart Review:** initial spaced-review interface.
- **Progress:** local learning statistics.

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS foundation
- Lucide React icons
- Browser LocalStorage for the current prototype data
- GitHub Actions for GitHub Pages build and deployment

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deployment

The `v1-react-foundation` branch includes a GitHub Actions workflow at `.github/workflows/pages.yml`.

In repository **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. A push to `v1-react-foundation` will then build and deploy the site.

## Important implementation notes

- This is an initial foundation, not the complete product specification.
- Practice questions and vocabulary are starter content.
- Streak tracking, full error logging, persistent vocabulary/review records, robust backup/restore, and AI features are not yet implemented.
- The original static prototype remains preserved on the `main` branch.
