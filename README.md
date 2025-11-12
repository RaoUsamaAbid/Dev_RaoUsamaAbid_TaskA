# Mini Search

A compact full-stack search experience built with Next.js and TypeScript. It surfaces the top three FAQ insights from a local dataset, complete with relevance scoring, helpful summaries, and friendly UI states.

## Features

- 🔍 Keyword-based ranking across FAQ titles and bodies
- 🧠 Deterministic multi-sentence summary with cited source IDs
- 🪶 Modular search utilities shared between API and UI layers
- ⚡ Real-time UI with loading, error, and empty states
- 📦 Single-command local development via `npm run dev`

## Getting Started

1. **Install dependencies**

   Ensure your Node.js version is `>= 18.17.0` (Next.js 14 requirement).

   ```bash
   npm install
   ```
2. **Run the development server**

   ```bash
   npm run dev
   ```
3. **Open the app**

   Visit [http://localhost:3000](http://localhost:3000) and start searching.
4. **Optional: lint the project**

   ```bash
   npm run lint
   ```

> **Note:** If you are running this for the first time, you may need an active internet connection for `npm install` to download dependencies.

## API Details

- **Endpoint:** `POST /api/search`
- **Request Body:**

  ```json
  {
    "query": "trust badges"
  }
  ```
- **Successful Response:**

  ```json
  {
    "results": [
      { "id": "1", "title": "Trust badges near CTA", "snippet": "…" }
    ],
    "summary": "Adding trust badges near the primary CTA increased signups by 12%.",
    "sources": ["1"],
    "message": "Found 1 match."
  }
  ```
- **Validation Errors:** Returns `400` for empty or invalid queries.
- **No Matches:** Returns `200` with an empty `results` array and a friendly `message`.

## Project Structure

```
mini-search/
├── data/
│   └── faqs.json
├── hooks/
│   └── useFaqSearch.ts
├── lib/
│   └── search/
│       ├── constants.ts
│       ├── data.ts
│       ├── score.ts
│       ├── snippet.ts
│       ├── summary.ts
│       ├── text.ts
│       └── types.ts
├── pages/
│   ├── api/
│   │   └── search.ts
│   ├── _app.tsx
│   └── index.tsx
├── styles/
│   └── globals.css
├── package.json
├── tsconfig.json
└── README.md
```

## Testing the Ranking

- Searching for `trust badges` returns FAQ `ID: 1` as the top result to satisfy acceptance criteria.
