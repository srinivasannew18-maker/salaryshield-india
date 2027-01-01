# Namma Salary – நம்ம சம்பளம் (v4.0.4)

**My Salary. My Language.** Born in Tamil Nadu. Built for India.

**Empowering Every Employee.**  
#BornInTamilNaduBuiltForIndia

Formerly SalaryShield India and My Salary. Public-facing name updated; existing repository and website URL remain unchanged. Includes the v4.0.1 voice-loading fix.

A free, trilingual, privacy-first payroll education tool for Indian employees. No account, paid hosting, analytics or external script dependencies. English, Tamil and Hindi interface, responsive dashboard, and simple questions rather than compulsory payroll jargon.

**Website:** https://srinivasannew18-maker.github.io/salaryshield-india/

## Privacy and security

[Privacy & Security Centre](https://srinivasannew18-maker.github.io/salaryshield-india/privacy.html) · [Security policy](SECURITY.md)

- No employee data collection database, account, tracking scripts or remote payroll API. Calculator data stays in current page memory by design; no app-managed persistent storage.
- Manual data reset and best-effort clearing on page exit, back/forward-cache restore and after five minutes of inactivity. Browser or device suspension can delay cleanup; this is not forensic erasure.
- Optional redacted photo import uses the browser-native detector, with type, size and decoded dimension limits. Raw pasted text is cleared after import; stale asynchronous results are discarded after reset.
- Speech recognition is allowed only when the browser supports on-device processing; speech playback uses only local voices, with no remote fallback. Downloads and printing require confirmation because they can leave device copies.
- Both calculators use a restrictive meta Content Security Policy, same-origin scripts, no form submissions, no embedded frames, no-referrer and limited network connections. The main calculator does not need network fetches; the hub fetches only its public news and tips. Meta CSP has limitations, including no frame-ancestors enforcement; inline CSS remains allowed.
- GitHub Pages logs visitor IP addresses for security. Browser, OS, extensions, downloads and hosting logs are outside application control. No claim of absolute security or independent audit.
- Run `node --test payroll.test.js privacy.test.js` for payroll and privacy regression checks. The test suite covers source-policy checks and simulated privacy events, not every real browser or attack.

## Employee Hub (January 2027)

[Open the Employee Hub](https://srinivasannew18-maker.github.io/salaryshield-india/employee-hub.html).

- Five-language employee guide and editorial updates (English, Tamil, Hindi, Telugu, Kannada). Original payroll calculator remains in three languages.
- Five additional educational calculators: salary increment, approved overtime, illustrative gratuity, emergency savings runway and final settlement. Confirm applicable rules and inputs; outputs are not legal entitlements.
- Official-source news with publication date, last checked date and implementation status. The public `employee-updates.json` feed distinguishes reported developments from proposals and work in progress. No claim of fresh news if it cannot be verified.
- Public text read-aloud requires a matching device speech voice. No private salary information is included in audio. Translations need independent native-language review.
- No login, tracking or paid API dependency. Please report corrections with fictional or redacted data in GitHub issues.

### Daily Employee Pro Tips

[Read today's pro tip](https://srinivasannew18-maker.github.io/salaryshield-india/employee-hub.html#pro-tips).

- A 365-topic editorial goal, starting with seven dated tips. New tips are displayed from 06:00 India time on their scheduled date; previous tips remain available in the archive. If today's tip is absent, the most recent available tip is labelled with its actual date. No claim that 365 tips are already published.
- All tips have a title and practical action in English, Tamil, Hindi, Telugu and Kannada; public text can be read aloud with a matching device voice. Language quality requires independent review.
- `employee-tips.json` uses schema version 1: goal 365, languageOrder [en, ta, hi, te, kn], tips with unique integer id (1–365), ISO date, unique topic slug, five-element title/action arrays, and source null or {name,url}. Where benefits or legal rules are mentioned, verify the exact current official source and include its HTTPS government URL. Avoid unverified entitlements, financial guarantees and personal data. Never overwrite existing tips casually.
- The daily editorial task adds new unique topics after the seed week, subject to source verification and GitHub availability. No user tracking.

### Employee Health & Growth Centre

[Open the centre](https://srinivasannew18-maker.github.io/salaryshield-india/employee-health.html). Example meal and sleep schedules for 06:00–14:00, 14:00–22:00 and 22:00–06:00 shifts, with special night-shift guidance, mental wellbeing, fatigue and safe travel, career development, safe production, HR communication and people-first management. Occupational health sources are linked; schedules are illustrations and not medical prescriptions. No health data is collected. Five languages, on-device read-aloud where supported.

### Employee benefits explained

[Read the benefits guide](https://srinivasannew18-maker.github.io/salaryshield-india/employee-benefits.html). Eight multilingual guides cover EPF, VPF, EPS, EDLI, gratuity, ESI, UAN/nomination/claims and tax/other schemes. Includes simple numerical examples, official references and 2026 coverage changes. Individual eligibility and actual rates must be checked. This is general education, not personalized investment, legal, tax or medical advice. No personal information requested.

### Contributing news

Use primary government sources, keep event dates distinct from editorial check dates, include source URLs, and never present an announced benefit as already available. Keep all five translations aligned. If no new verified release is found, preserve existing dated items and set `newToday: false` with an honest `checkedOn` date. If sources cannot be checked, do not advance `checkedOn`.

## Use the calculator

- **Quick calculate:** enter only monthly basic pay. The app demonstrates employee PF at 12% of that amount without a cap, shows 12 months of contributions at the same pay, and shows basic pay minus that example PF. These are not actual take-home pay or PF account balance. No interest, employer contributions, allowances, income tax or ESI are inferred.
- **Check payslip:** enter total earnings (including overtime) and total deductions from one payslip. Optionally compare its net amount or the matching bank credit. Net = earnings minus deductions; a mismatch is not proof of underpayment.
- **More details:** manually enter separate OT, PF and ESI wage bases, rates, hours, other deductions and optional gratuity details. Defaults are sample settings, not an eligibility decision. Check all settings, including wage caps and rate exemptions. Zero PF/ESI wage base means no estimated deduction in that calculation. Gratuity estimate is separate from monthly pay and assumes the ordinary 15/26 formula and a user-confirmed eligibility basis; exceptions and current limits must be checked.
- **Optional import:** paste amount-only lines (e.g. `Gross: 15000`, `Total deductions: 1200`, `Net pay: 13800` on separate lines). Only recognized labels are extracted; review the results. Photo OCR uses the native `TextDetector` API when available; it is not supported by most desktop browsers. No server OCR fallback. The file is processed in the browser; the app does not upload it. Do not paste identifying details. Import clears pasted text and previous payslip totals to avoid mixing payslips. Select only redacted JPEG, PNG or WebP images up to 10 MB.
- **Voice:** optional English, Tamil and Hindi speech input accepts recognized numeric digits (including Tamil and Devanagari numerals). It requires a browser that supports on-device recognition. Read-aloud uses the selected language (en-IN, ta-IN or hi-IN) and requires a matching local system voice. There is no remote speech fallback. Hindi translations have not had independent review. Neither is required to use the calculator.
- CSV download and browser Print / Save as PDF are available with an explicit retention warning. Reports are estimates; not official payslips. The app cannot delete saved files.

## Run locally

Extract all files to one directory and open `index.html` in a modern browser. Alternatively serve the directory via a local static server. No build or npm installation required. Tests: `node --test payroll.test.js privacy.test.js` (Node.js 22 recommended). `simple.js` retains the v3 beginner calculation for regression tests. The obsolete `guide.js` from v3 is no longer used and may be removed; it does not need to be deleted for this upgrade.

## Deployment

Changes to the main branch are published through the repository's GitHub Pages configuration. Review the latest CI results and verify the live site after each deployment. Do not commit employee data, secrets or private documents.

## Sources and limitations

Official reference links (reviewed 22 December 2026):
- EPFO employer portal: https://unifiedportal-emp.epfindia.gov.in/epfo/ (announces a wage ceiling revision; no ceiling is automatically inferred).
- EPFO annual report 2023–24, contribution section: https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2025/08/Annual_Report_2023-24.pdf (historical general 12% reference, exceptions exist).
- ESIC annual report 2024–25: https://esic.gov.in/attachments/publicationfile/Annual_Report_2024_2025_1768556111.pdf (historical 0.75% employee rate reference; current coverage and exemptions require confirmation).
- Ministry of Labour and Employment labour codes and FAQs: https://www.labour.gov.in/offerings/schemes-and-services/details/labour-codes-gzNzQzMtQWa (verify applicable wage definitions and rules).

This release is not certified for statutory compliance. It does not infer eligibility or current statutory caps, verify current state/company payroll rules, calculate income tax, or determine legal entitlement. Tamil and Hindi wording have not had independent native-language review. Prior-version automated calculation tests and Chromium desktop/mobile viewport checks cover core workflows, not real voice recognition, native OCR, all browsers or legal correctness. The prior browser test uses an inline copy of the same source because direct file/URL navigation is restricted in the test environment. Hosting and release publication must be completed by the maintainer.

MIT license — see the existing repository LICENSE. Contributions and issue reports are welcome; use fictional/redacted salary amounts only. Do not submit employee personal information.
