# Security policy

## Scope
The current public main branch of Namma Salary is maintained on GitHub Pages. This project has no salary database or login. See [Privacy & Security Centre](https://srinivasannew18-maker.github.io/salaryshield-india/privacy.html).

## Reporting a vulnerability
Check the repository [Security tab](https://github.com/srinivasannew18-maker/salaryshield-india/security) for private vulnerability reporting. If the option is not enabled, open an issue asking for a private reporting channel only; do not include vulnerability details, credentials, employee documents or personal information. Do not test with other people's data. Please include affected version and reproducible steps using fictional inputs in a private report. We cannot promise a specific response time or bounty.

## Current protections and limitations
- Browser-memory calculation; best-effort manual, page-exit, restored-page and five-minute idle reset.
- Local-only speech modes where supported; no remote fallback. Redacted optional browser-native image import.
- Meta CSP restricts resources and network connections (hub reads same-origin public JSON); no inline JavaScript. Referrer policy no-referrer.
- Inline CSS is permitted to preserve current design. Meta CSP cannot enforce frame-ancestors; full clickjacking protection and arbitrary response headers require hosting-level controls.
- GitHub Pages visitor IP logging, browser/OS records, user downloads, device compromise and malicious extensions are outside app control.
- No claim of absolute security, forensic memory erasure, external audit or certification.

Maintainers: use strong unique credentials and two-factor authentication, restrict app access, review changes and workflow permissions, and enable private vulnerability reporting/secret scanning if available. Do not commit private user information. Review any vulnerability reports before deploying fixes.
