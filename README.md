# Claude Certified Architect – Foundations Flashcards

A single-page flashcard app for looping through the key terms, concepts, and
example workflows for Anthropic's Claude Certified Architect – Foundations
(CCA‑F / CCAR‑F) exam. Covers all five exam domains: Agentic Architecture &
Orchestration, Claude Code Configuration & Workflows, Prompt Engineering &
Structured Output, Tool Design & MCP Integration, and Context Management &
Reliability.

No build step — plain HTML/CSS/JS.

## Run locally

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to "Deploy from a branch".
4. Choose branch `main`, folder `/ (root)`, then **Save**.
5. GitHub will publish the site at `https://<username>.github.io/<repo>/`.

## Editing the cards

All flashcard content lives in [`data.js`](data.js) — each entry has a
`domain`, a `term` (front of card), and a `detail` (back of card). Domains
and their exam weights are defined in the `DOMAINS` array at the top of the
same file.
