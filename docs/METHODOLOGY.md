# Synthetic surveillance methodology

The baseline has 6 wards, 4 organisms, 8 antibiotic references, 144 returned cultures, 6 pending cultures and 756 susceptibility observations. History spans June–November 2026. Seed records are deterministic and intentionally illustrative, not representative epidemiological estimates.

## Calculations
- Resistance = R / (S + I + R) × 100.
- Susceptibility = S / (S + I + R) × 100.
- Intermediate remains separate.
- Untested panels display missing values, not zero.
- Aggregates sum numerators and denominators; they do not average cell percentages.
- Samples below 30 tested observations are marked limited.
- 95% Wilson intervals use z=1.96. Within-culture antibiotic observations are correlated; pooled intervals are illustrative.

## Limits
This is not a clinically validated cumulative antibiogram. There is no first-isolate-per-patient deduplication because no patients exist in the dataset. No significance tests, outbreak diagnoses, treatment recommendations, causal claims or drug-superiority claims are made. One culture result changes aggregate counts but never proves a ward-wide trend.

Simulation category generation is deterministic from synthetic identifiers. It is not a laboratory test, breakpoint interpretation or clinical prediction. All imported data must also be synthetic. Do not enter identifying information into the shared public demo.
