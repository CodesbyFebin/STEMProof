# STEMProof
**Make science reproducible.** An original browser-first scientific laboratory for exploring numerical models and sharing replayable execution receipts.

**Live deployment:** https://codesbyfebin.github.io/STEMProof/

## Run locally
Requires Node.js 24+. No npm dependencies or API keys.
```sh
npm run build
npm test
npm start
```
Open http://localhost:4173. The build strips TypeScript syntax with Node's experimental stripTypeScriptTypes API; it is not a full TypeScript type checker. All computation and receipt hashing happen locally.

## Experiments
- Projectile motion: closed-form range, height, flight duration.
- Pendulum: RK4 integration with energy conservation diagnostic.
- Solar energy: analytic sinusoidal daily irradiance model.
- Gaussian integral: composite Simpson quadrature and numerical refinement.

Each experiment displays a live numeric curve, metrics and a SHA-256 digest. Export receipts/CSV; import a receipt or paste JSON and click Verify. Try “Demo: alter result” to see a digest failure.

## CLI verification
```sh
npm run verify -- /path/to/receipt.json
```
Exit 0 means digest and replay agree; exit 1 means invalid. See [protocol](docs/protocol.md) for limitations: no signature, trusted timestamp, STARK, or proof of physical execution.

## GitHub Pages
Create a public repository, push these files to main, enable GitHub Actions as the Pages source in Settings > Pages. The workflow builds, tests, uploads dist and deploys. Do not advertise a live URL until it responds and the workflow succeeds.

## Documentation
[Methodology](docs/methodology.md) · [Protocol](docs/protocol.md) · [Disclosure](docs/disclosure.md) · [Devpost draft](docs/devpost-submission.md) · [Demo script](docs/demo-script.md)

## Validation
14 automated tests pass locally. The first GitHub Pages workflow succeeded, and the public browser lab was tested for all four computations, receipt replay and tamper rejection. See [validation report](docs/validation.md).

## License and disclosure
MIT proposed; original AI-assisted code, standard formulas, no reused AirZk or Browasm code. See disclosure for the precise scope and deadline conflict. The participant must review eligibility and actual contributions before submitting.
