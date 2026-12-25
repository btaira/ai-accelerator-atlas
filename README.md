# Accelerator Atlas

An investor research tool for comparing AI infrastructure readiness through 2030. The Atlas examines grid delivery, cooling, rack power, inference demand and unit economics. It does not recommend securities or rank companies.

## Use

Open `index.html` in a browser, or run `python -m http.server 8000` from the repository root for shareable HTTP links. No package installation or API key is required. Use `node test.cjs` for the calculation and record checks.

- **2030 outlook** compares four systems under editable constraints. Start with a retrofit or new build. The default is a hypothetical 100 MW site. The global demand baseline covers all data centers.
- **Accelerators** compares up to four devices, with source links on each name. The first eight records form the reference set. Filter other devices by access and maturity.
- **Inference lab** tests model memory, generation bandwidth and first-token compute separately. The [local protocol](benchmark.md) covers a Windows Radeon 8060S system. No measurements from that system are included.
- **Economics** needs a complete cost stack and a matching busy-rack throughput measurement before reporting a unit cost. Switching rack type clears rack-specific financial assumptions. Scenario links include entered numbers. Keep confidential data out of shared links.
- **Roadmap** separates vendor claims from demand scenarios. The AWS historical toggle applies only to Trainium4. **Watchlist** records cost or speed hypotheses, with validation milestones.
- **Methods** explains sources, limitations and conflicting reports. The illustration is conceptual.

## Evidence and maintenance

Version 1.0 · 2026-12-24. The catalog contains 46 configurations and the watchlist contains 31 entries. Coverage is selective. Use Git history for source changes. Before refreshing, check the primary sources, date the affected records and update any changed assumptions or conflicting claims. Recheck at least every 120 days. JSON exports contain the evidence snapshot. A source check date is distinct from a product date.

The browser loads structured records from `chips.js` and `watch.js`, calculations from `engine.js` and interactive views from `app.js`. No model-price feed, analytics or credential storage. The root directory is ready for branch-based GitHub Pages publishing. Keep the publishing branch synchronized with tested releases on main.

## Decision record

- Accepted the bandwidth, prefill, attention type, memory-unit, precision and quality checks. Unmatched formats and multi-device speed remain unverified. Unsupported hybrid state and paired hardware have no generic sizing.
- Prioritized grid, cooling and full cost inputs in the first version because the intended audience is evaluating 2030 deployment readiness. Design envelopes have different boundaries and cannot establish efficiency.
- Used editable planning factors of 75% bandwidth and 50% compute informed by published measurements. They are workload-sensitive assumptions. A measured run on one platform cannot validate another.
- Kept regional and specialist leads outside quantitative comparisons. Withheld supply certainty, procurement prices and claims of forecast accuracy.
- Deferred calibrated interconnect simulation, per-vendor forecast scoring, full historical claim reconstruction and automatic benchmark ingestion pending better evidence.

## Release history

- **1.0 · 2026-12-24** — Initial interactive deployment comparison, inference lab, cost sensitivity, product history, watchlist and local protocol.
