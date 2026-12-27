# AI Copywriter Playground: Marketing Copy Generator Sketch

A small marketing copy sketch: pick PAS, AIDA, Facebook Ad, Cold Email or Blog Intro, set a tone, type one product sentence, and read one generated draft with a local history sidebar.

Write-up with honest limits: https://muhammadrauf.com/ai-copywriter-playground-marketing-copy-generator/

## Honest scope

- Template values are checked against a server side allowlist, the rate limit is implemented at twenty requests per fifteen minutes per address, the key stays on the server, a missing key is stated plainly, the button disables with a loader, errors render as safe text, history restores prompt and template, labels and viewport are present, and the Supertest file covers missing prompt, invalid template and static serving.
- The brief is one sentence. No audience, offer, proof, price, destination, brand voice, language or length fields, so statistics, guarantees and testimonial shaped claims can be invented with no fact check pass or warning. The high converting headline claim is never measured.
- Each framework is one descriptive sentence. PAS and AIDA sections are never separated or verified, Facebook Ad has no length or ad policy pass, Cold Email subject and body return merged with no personalisation or spam consideration, and only one variation is generated despite the plan promising multiple.
- The tone slider maps a hundred points to three words, and the server interpolates the tone value into the system instruction with no allowlist, so a direct caller can steer the persona. Prompt type and length are unchecked, with no output cap, temperature setting or truncation check.
- Generated copy is inserted as raw HTML and stored history replays it through the same renderer. Copy toast fires before clipboard confirmation. Output is not editable, with no undo, diff or version comparison.
- History is unbounded plain browser storage with no search, single delete or export. Corrupt stored data crashes startup, a full quota can surface as a generation error, tone is not stored, and the stored date is never displayed. No privacy notice for prompts sent to a third party model.

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Copywriter-Playground.git
cd AI-Copywriter-Playground
npm install
# Create a .env file with OPENAI_API_KEY, then:
npm start
```

## Usage

Use disposable product descriptions for brainstorming, and read every draft like a contract before sending. Verify every number, claim and guarantee yourself. Do not expose the endpoint publicly until brief fields, claim checks, tone allowlist, escaped editable output and history recovery exist.

## Testing

Syntax checks passed on all three JavaScript files on 28 December 2026. The existing Jest and Supertest suite covers missing prompt, invalid template and static file serving, but was not run in this check because dependencies are not installed. No server, browser or model was run. This README is based on a static trace of the committed source.

## Build order

1. Brief fields for audience, offer and proof.
2. Claim check pass with flagged numbers.
3. Structured template sections, verified.
4. Multiple variations, side by side.
5. Tone allowlist on the server.
6. Escape output, make it editable.
7. History cap, validation, safe recovery.
8. Copy confirmation, keyboard history items.
9. Auth, quota and daily budget.
10. Privacy notice before first prompt.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Treat generated copy as an unexamined draft until checked.

## License

MIT, see [LICENSE](LICENSE).
