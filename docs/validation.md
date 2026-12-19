# Validation report (20 December 2026 IST)

## Automated tests
Node 24.24.0: 14 of 14 passing, zero failures. Includes analytic projectile range/height/time, symmetric angles, RK4 energy drift, analytic solar energy, known Simpson integral and convergence, bounded inputs, deterministic result, SHA-256 known vector, all four receipt replays, malformed/unsupported receipts, and rehashed forged output rejected.

CLI: original projectile receipt verified; altered metric with recalculated digest rejected (integrity true, replay false).
HTML: two HTML pages each contain one H1 and all relative href/src targets exist.

## Public deployment
Initial source commit d605a1494104ea28f1551d4e26007135fdfe21cb.
GitHub Actions run https://github.com/CodesbyFebin/STEMProof/actions/runs/50538472749 completed successfully.
Browser https://codesbyfebin.github.io/STEMProof/ displayed live result and receipt.
- Projectile v=20, theta=45, g=10: range 40 m, height 10 m, duration 2.82843 s; verified.
- Simple pendulum default: small-angle period 2.00607 s; verified.
- Solar default: 3.2 kW peak, 24.4462 kWh/day; verified.
- Integration default: estimate 0.88208, difference 4.100e-7; verified.
- Built-in tamper button rejected altered digest.

Desktop visual inspection identified overlapping chart labels; margins and tick formatting adjusted in follow-up source. Mobile layout has responsive CSS but exact mobile rendering was not tested. No fabricated screenshots, benchmarks, or proof claims.
