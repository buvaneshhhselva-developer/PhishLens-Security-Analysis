# PhishLens Security Architecture

## Purpose
A local browser application that demonstrates explainable phishing-indicator heuristics.

## Architecture
User → HTML/CSS interface → JavaScript URL or email rules → weighted score → result display → localStorage history / JSON export.

## Components
- Presentation: `index.html` and `styles.css`.
- Analysis: `app.js` parses URL strings and applies pattern checks to email text.
- Scoring: matched rules add fixed weights; total is capped at 100 and mapped to Low, Medium, High or Critical.
- Storage: browser localStorage stores up to 100 records.
- Reporting: browser-generated JSON download.

## Security decisions
- Submitted URLs are not opened or fetched.
- Dynamic text is escaped before rendering.
- Input length is limited.
- No API keys, backend credentials or external threat-intelligence requests are used.
- Users are warned not to enter confidential content.

## Limitations
No DNS lookup, reputation check, malware scan, email-header inspection, sender validation, SPF/DKIM/DMARC check, or server-side access control. localStorage is not encrypted. The Google Fonts stylesheet import can be removed for fully offline use.

## Future improvements
Add a protected backend for reputable threat-intelligence APIs, email header analysis, automated tests, secure user accounts, and audit logging.
