# Receipt protocol v1

The JSON envelope has exactly two fields: payload (object) and sha256 (64 lowercase hex digits). Payload has schema "stemproof.receipt.v1", engine "1.0.0", experiment (one of projectile, pendulum, solar, integration), inputs (model-specific numeric parameters) and result (metrics, points, xLabel, yLabel).

Canonical serialization: recursively sort object keys lexicographically by JavaScript string order; JSON-encode primitives; preserve array order; omit whitespace. Reject unsupported/non-finite values. Numeric output is normalized to eight decimal places using Number(toFixed(8)). Encode canonical payload as UTF-8 and compute standard SHA-256 using Web Crypto. The digest commits to all payload fields, not the envelope.

Verification independently runs in a browser or CLI process. It checks envelope/version, hashes payload, validates inputs, reruns the declared engine, and compares canonical output exactly. The CLI uses the same implementation, not a separately authored scientific algorithm. The validator rejects unknown versions and model IDs. Browser/CLI file size limits are 256 KB.

## Threat model
Accidental mutation and falsified outputs that do not match the declared algorithm are detected. An attacker can create valid receipts for other inputs, replace an entire receipt, or alter the engine itself. Hashing is not signing, authenticity, trusted timestamping, physical measurement provenance, zero-knowledge proving, a STARK, or proof of hidden execution. Compare a digest from an independent trusted channel to detect wholesale replacement.

Exact replay can fail for small floating-point differences across JS math engines, despite normalization. Use the same released engine and runtime to reproduce. No account, backend, external API, or collected user data.
