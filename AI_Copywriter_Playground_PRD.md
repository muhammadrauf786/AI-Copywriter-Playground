# Product Requirements Document (PRD)

**Project Title:** Day 093 - AI Copywriter Playground
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Marketers, Freelancers.

## 1. Executive Summary & Objective
A lightweight clone of Jasper.ai. The "AI Copywriter Playground" features a clean text editor where users select a template ("Facebook Ad", "Cold Email", "Blog Intro"), provide a 1-sentence prompt, and the AI generates multiple professional marketing variations.

## 2. Core Features & Capabilities
- **Template System:** Hardcoded system prompts on the Node.js backend (e.g., PAS framework - Problem, Agitate, Solution).
- **Tone Slider:** A UI slider allowing the user to adjust the tone from "Professional" to "Witty" to "Aggressive".
- **History Sidebar:** Saves generated copy to `localStorage` so the user doesn't lose their previous generations.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** REST API with templated system prompts.
- **Dependencies (Backend):** `express`, `openai`.

### 3.1 Required Directory Structure
```text
Day_093_AI_Copywriter_Playground/
├── Day_093_AI_Copywriter_Playground_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Marketing SaaS" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Node.js boilerplate for Copywriter API`.
  - **Commit 2:** Message: `Implement PAS and AIDA marketing templates in prompt engineering`.
  - **Commit 3:** Message: `Build Vanilla JS frontend with LocalStorage history`.

## 5. Security & Edge Cases
- **Abuse Prevention:** This tool could easily be abused to generate spam. The backend should implement basic rate-limiting (`express-rate-limit`) to prevent API token exhaustion.
