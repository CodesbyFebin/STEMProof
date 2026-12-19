# Scientific methodology — engine 1.0.0

All computations are educational deterministic models, not measurements or forecasts. SI units unless noted. The inputs are bounded; every numeric result is rounded to eight decimal places before serialization. Charts visualize the exact sampled receipt points, not interpolated measurements.

## Projectile motion
Ideal constant gravitational acceleration, equal start/end elevation, no aerodynamic drag. Convert degrees to radians. Horizontal velocity vx = v cos(theta), vertical velocity vy = v sin(theta). Flight time T = 2vy/g; range = vx T; peak height = vy²/(2g). Sample 101 points over [0,T]. Test example: v=20 m/s, theta=45°, g=10 m/s² gives 40 m range, 10 m height, sqrt(8) s flight.

## Pendulum
Point mass, massless rigid link, no friction, constant gravity. State theta and omega; derivative (omega, −g sin(theta)/L). Classical RK4 with uniform step at most 0.002 seconds. Energy per unit mass = L² omega²/2 + gL(1−cos(theta)); report largest relative energy departure across all steps, as percent. Small-angle period 2π sqrt(L/g) is an approximation, not the measured nonlinear period.

## Solar energy
Ideal sinusoidal irradiance between sunrise and sunset: P(t) = A × efficiency × peak irradiance × performance ratio × sin(πt/D)/1000 kW. Daily energy = 2 peak power × D / π kWh, annual estimate = daily × 365. Assumes identical days, no weather, no shading, no storage, no geographic model. This is not investment or electrical design advice.

## Numerical integration
Composite Simpson quadrature approximates integral of exp(−x²) from 0 to b with 2p equal subintervals. Comparison uses 10,000 subintervals as a numerical reference, not an exact independent proof. Integrand graph has 101 evenly spaced samples. Known benchmark for b=1 is approximately 0.746824132812427.

## Scientific validation
Tests compare projectile and solar outputs against closed-form expressions; pendulum against the small-angle expression and conservation of energy; Simpson against a known numeric reference and refinement. See tests/engine.test.mjs. These do not establish validity for any physical installation.
