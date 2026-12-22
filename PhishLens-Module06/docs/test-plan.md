# PhishLens Test Plan

Tester: ____________________   Date: ____________________  
Browser/version: ____________________   OS: Windows 11

**Fill Actual Result and Status only after running each test.**

| ID | Test | Expected result | Actual result | Status |
|---|---|---|---|---|
| T01 | Open index.html | Dashboard loads | | Not tested |
| T02 | Navigate all sections | Each view opens | | Not tested |
| T03 | Submit empty URL | Validation message | | Not tested |
| T04 | Load URL demo and analyze | Score and findings display | | Not tested |
| T05 | Load email demo and analyze | Email indicators display | | Not tested |
| T06 | Analyze neutral email text | Low score or no configured indicators | | Not tested |
| T07 | Run two analyses and open History | Both records appear | | Not tested |
| T08 | Export a report | JSON file downloads | | Not tested |
| T09 | Clear history | History and counters reset | | Not tested |
| T10 | Submit `<script>` as email text | It is rendered as text, not executed | | Not tested |
| T11 | Submit URL over 2,048 characters | Length warning appears | | Not tested |
| T12 | Inspect network activity during URL analysis | Submitted destination is not contacted | | Not tested |

## Evidence checklist
- [ ] Dashboard screenshot
- [ ] URL result screenshot
- [ ] Email result screenshot
- [ ] History screenshot
- [ ] Exported JSON report
- [ ] Record actual defects and retest them

Do not mark tests as passed until you have performed them. A low heuristic score is not proof that an item is safe.
