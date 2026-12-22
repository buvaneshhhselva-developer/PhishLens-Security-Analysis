# PhishLens – Module 06 Capstone

PhishLens is a browser-based defensive cybersecurity learning tool for identifying common phishing indicators in URL strings and email text.

## Run on Windows 11
1. Extract this ZIP file.
2. Open the `PhishLens-Module06` folder.
3. Double-click `index.html`.
4. Use Chrome or Edge. No Node.js, npm, installation, API key, or server is required.

## Features
- URL structure and suspicious-pattern checks.
- Email text checks for urgency, credential requests, payment requests, links, attachments and secrecy language.
- Weighted score from 0 to 100: Low 0–24, Medium 25–49, High 50–74, Critical 75–100.
- Local analysis history and downloadable JSON reports.
- Security awareness guide and synthetic test examples.

## Limitations
This is a heuristic educational prototype, not an antivirus, URL reputation checker, email gateway, or machine-learning model. It does not visit URLs or contact external services. A low score does not guarantee safety. History is stored in browser localStorage; do not enter passwords, OTPs or confidential information.

## Project files
- `index.html` – interface
- `styles.css` – styling
- `app.js` – analysis logic
- `docs/security-architecture.md` – architecture and controls
- `docs/test-plan.md` – test plan to complete using actual results
- `samples/sample-test-cases.md` – synthetic test examples

## GitHub
From this folder, after installing Git:
```powershell
git init
git add .
git commit -m "Initial PhishLens Module 06 capstone"
```
Create a GitHub repository and follow GitHub's instructions to add a remote and push.
