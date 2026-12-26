# Talkfy

Talkfy is a web app for speech-to-text. You speak, the app writes down what you say in the language you pick, and it can translate the text into another language. Signed-in users can save their texts and see them again on the History page. A guest page lets anyone try the transcription without signing in.

## Pages

- `/login` and `/Register`: sign in and create an account.
- `/` : the transcription page (signed-in users).
- `/history` : your saved texts.
- `/guest-transcription` : transcription without an account.
- `/about`, `/features`: short info pages.

## What you need

- Node.js 18 or newer and npm.
- A running Talkfy backend that provides the login, register, save-text and history routes.
- A Google Generative Language API key (for translation).
- A browser with speech recognition support (Chrome or Edge work best).

## Environment variables

Copy `.env.example` to `.env` and fill in the values:

| Name | What it is |
| --- | --- |
| `VITE_API_URL` | Address of the Talkfy backend. Use `http://localhost:3000` for local development. |
| `GEMINI_API_KEY` | Your Google Generative Language API key for translation. Server-side only: `api/translate.js` reads it, and it must never get a `VITE_` prefix. In production it lives in the Vercel project's environment variables. |

The `.env` file is ignored by git, so your keys stay on your machine.

Translation does not run in the browser. The two transcription pages post to
`/api/translate`, a serverless function that holds `GEMINI_API_KEY` on the server
and calls the Gemini API for you, so the key is never part of the public bundle.
Locally, run the app through the Vercel CLI (`vercel dev`) if you want that
function to work; `npm run dev` alone serves the front end without it.

## Run it locally

```bash
npm ci
cp .env.example .env    # then edit .env and fill in your values
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm ci
npm run build           # output goes to dist/
npm run preview         # optional: check the built app locally
```

When you deploy, set `VITE_API_URL` in your hosting settings before the build runs, because Vite puts that value into the built files. Set `GEMINI_API_KEY` there too, but as a server-side variable with no `VITE_` prefix, so it stays out of the browser bundle.
