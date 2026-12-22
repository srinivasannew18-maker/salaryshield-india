# SalaryShield India v1.0
A free bilingual, local-only payroll estimator for Indian employees. No account, analytics, server, or external dependencies. Open index.html locally or enable GitHub Pages (Settings → Pages → Deploy from a branch → main / root).

## Features
English/Tamil interface, overtime, employee EPF and ESI, take-home estimate, illustrative gratuity and manual payslip comparison. Enter eligible wage bases and applicable rates yourself; this is not a compliance engine. Gross excludes overtime; ESI and PF bases must include any applicable components. Enter other deductions including taxes manually. No automatic coverage, minimum wage, tax, or employer contribution calculation.

## Formula notes and sources (reviewed 2026-12-22)
- Overtime = monthly applicable wage / normal paid hours × overtime hours × multiplier. Confirm entitlement, divisor and rate for your employment under applicable rules. [Labour Codes](https://www.labour.gov.in/offerings/schemes-and-services/details/labour-codes-gzNzQzMtQWa).
- EPF = min(eligible wage, user-specified cap) × employee rate; zero cap means uncapped. Historical standard 12%, certain establishments 10%. [EPFO annual report](https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2025/08/Annual_Report_2023-24.pdf). The [EPFO portal](https://unifiedportal-emp.epfindia.gov.in/epfo/) mentions a revised ceiling; no current ceiling is assumed here. Confirm the effective rule and coverage with EPFO.
- ESI = eligible contribution wages × entered employee rate. No rate is preselected because current applicable rate and exceptions were not independently verified. Consult [ESIC](https://www.esic.gov.in/).
- Gratuity illustration = last applicable monthly wages × 15/26 × completed years (round up only if additional service exceeds six months), capped at ₹20 lakh. See [Ministry FAQ](https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf). Whole-month input cannot distinguish partial months. This formula assumes ordinary eligible monthly-rated employment; fixed-term, seasonal, death, disability and other exceptions are not handled. Eligibility is not determined.
- Net = gross including OT − employee PF − employee ESI − other deductions. Comparison = actual minus estimated net. Each component rounded to paise; statutory/employer rounding can differ.

## Testing
Run `node --test payroll.test.js` with Node 22. Tests verify arithmetic and validation, not legal compliance. Browser/device and Tamil linguistic review remain pending.

## Contributing
Report reproducible issues using synthetic values only. Include official rule sources, effective dates and tests for changes. Never share payslips or identifiers publicly. No claim of actual adoption or official endorsement.

## License
MIT (retain the existing repository LICENSE).
