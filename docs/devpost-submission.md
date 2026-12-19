# Devpost draft — review before submission
## STEMProof — Reproducible Science in Your Browser

**Tagline:** Run a scientific experiment. Share the evidence. Recompute the result.

## Inspiration
A screenshot of a scientific calculation may hide its assumptions, exact inputs, or calculation method. STEMProof helps students share structured evidence, not just a number.

## What it does
Four interactive experiments explore projectile motion, pendulum dynamics, simplified solar power and numerical integration. Each run produces a chart, numerical results and a SHA-256 receipt binding the model version, inputs and output. Receipts and CSV curves can be exported. A separate verification panel and CLI check the hash and reproduce the result. A tamper demonstration illustrates why digest and replay both matter.

## How it was built
TypeScript source compiled to browser JavaScript by Node 24's syntax-strip tool, HTML/CSS, Canvas, Web Crypto SHA-256, deterministic equations, RK4 and Simpson quadrature, and Node's native test runner. No paid service, sign-in, external runtime dependency or uploaded experiment data.

## Challenges and limitations
Floating point arithmetic and model assumptions limit scientific precision; metrics and samples are rounded. A matching receipt establishes consistency with the declared engine, not authorship, a physical measurement or a zero-knowledge proof. The solver is educational, not a design or energy forecast tool.

## Impact and next steps
Accessible local-first scientific exploration for classrooms and self-study. Future work could include independent implementations, uncertainty propagation, multilingual learning and real verifiable-computation proofs.

## Acknowledgments
ChatGPT generated architecture, source, tests and docs in this session; participant must list their actual contribution after review. No pre-existing project code was imported. Standard scientific formulas and Web Crypto are used. No external datasets. The written deadline conflicts with the schedule; organizer confirmation is required.

## Verified links
- Source: https://github.com/CodesbyFebin/STEMProof
- Working public demo: https://codesbyfebin.github.io/STEMProof/
- Tests: 14 passing locally; first GitHub Pages workflow succeeded. Each live experiment verified; tampered receipt rejected.

## Submission checks (not yet completed)
Confirm student eligibility and deadline; record and upload actual 2–5 minute video; review ownership and disclosures; submit only if eligible. Do not state publication, tests or results that have not been verified.
