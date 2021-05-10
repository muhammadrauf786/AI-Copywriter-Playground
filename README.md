# Day 093 - AI Copywriter Playground

A lightweight Marketing SaaS clone of Jasper.ai. Generates professional marketing copy from a simple 1-sentence prompt using various proven templates.

## Features
- **Templates:** Supports PAS (Problem, Agitate, Solution), AIDA, Facebook Ad, Cold Email, and Blog Intro frameworks.
- **Tone Slider:** Adjust the tone dynamically from "Professional" to "Witty" to "Aggressive".
- **History Sidebar:** Saves all generated copy locally to your browser (`localStorage`) so you never lose a great idea.
- **Rate Limiting:** Backend protected by `express-rate-limit` to prevent abuse.

## Setup
1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file and add your `OPENAI_API_KEY`:
   ```
   OPENAI_API_KEY=your_sk_key_here
   ```
4. Run `npm start` to launch the server on port 3000.
5. Open your browser to `http://localhost:3000`.

## Testing
Run `npm test` to execute the Jest test suite.

---

### White-Hat Educational Disclaimer
*This project is built for educational and productivity purposes as part of a 365-day AI project challenge. It demonstrates template-based AI generation and basic API rate-limiting techniques.*
