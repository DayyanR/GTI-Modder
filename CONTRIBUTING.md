# Contributing to GTI Modder

Thanks for taking the time to contribute. Here's how to get involved.

---

## Getting Started

1. **Fork** the repository and clone your fork locally.
2. Install dependencies (optional — only needed for the React/Vite dev environment):
   ```bash
   npm install
   npm run dev
   ```
3. The simplest way to iterate is to edit `index.html` directly and refresh the browser.

---

## What to Work On

Check the [open issues](https://github.com/DayyanR/GTI-Modder/issues) and the Roadmap section in the README for ideas. Issues labelled `good first issue` are great starting points.

---

## Code Style

- **Vanilla JS** (in `index.html`): keep it readable. No transpilation, no bundler.
- **React** (in `src/`): functional components + hooks only, no class components.
- No trailing whitespace. Two-space indentation.
- Prefer explicit variable names over single-letter abbreviations (except loop counters and Three.js geometry helpers).

---

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add ride height slider
fix: correct MK8 taillight position
refactor: extract Wheel component
docs: update GLTF model instructions
```

---

## Pull Request Checklist

- [ ] Tested in Chrome and Firefox
- [ ] `index.html` standalone mode still works (no npm required)
- [ ] No new console errors or Three.js warnings
- [ ] README updated if new features or options were added
- [ ] PR description explains **what** changed and **why**

---

## Reporting Bugs

Use the [Bug Report](.github/ISSUE_TEMPLATE/bug_report.md) template. Include:
- Browser + version
- Steps to reproduce
- Expected vs actual behaviour
- Console output if relevant

---

## Code of Conduct

Be respectful. Focus on the code, not the person.
