# Accelerator Atlas

An investor research tool for comparing AI infrastructure readiness through 2030. The Atlas examines grid delivery, cooling, rack power, inference demand and unit economics. It does not recommend securities or rank companies.

## Use

Open `index.html` in a browser, or run `python -m http.server 8000` from the repository root for shareable HTTP links. No package installation or API key is required. Use `node test.cjs` for the calculation and record checks.

- **How it works** is the opening page. It explains where the site is going, walks through seven stops in order, and shows how power, cooling, racks, chips, speed and cost connect using the numbers in the current scenario. It includes guided paths, a cause-and-effect table and a glossary. Every other page opens with the question it answers and a **How to use this page** panel.
- **2030 outlook** compares 12 systems under editable constraints. Start with a retrofit or new build. The default is a hypothetical 100 MW site with liquid cooling. Air-cooled servers are packed per rack up to an editable air limit, and liquid-cooled racks need liquid cooling on site. The global demand baseline covers all data centers.
- **Accelerators** compares up to four devices, with source links on each name. Memory shows the vendor's own label, because most vendors do not say whether GB is binary. A documented binary basis is shown beside the label. Browse Frontier, Cloud deployed, Business AI and Local AI. The grouping is editorial. The lifecycle and access fields describe deployment evidence.
- **Inference lab** groups 26 models into Frontier, Everyday use and Budget & fast. Twelve hosted APIs show documented service limits and demand at the requested speed. For open weights, the lab tests model memory, generation bandwidth and first-token compute separately. Mixture-of-experts models assume uniform, independent expert routing. The [local protocol](benchmark.md) covers a Windows Radeon 8060S system. No measurements from that system are included.
- **Economics** needs a complete cost stack and a matching busy-rack throughput measurement before reporting a unit cost. Switching rack type clears rack-specific financial assumptions. Scenario links include entered numbers. Keep confidential data out of shared links.
- **Roadmap** separates vendor claims from demand scenarios. The AWS historical toggle applies only to Trainium4. **Watchlist** records cost or speed hypotheses, with validation milestones.
- **Methods** explains sources, limitations and conflicting reports. The illustrations are conceptual.

## Evidence and maintenance

Version 1.6.3 · 2027-01-01. New system and model evidence reviewed 2026-12-26. Power and chip counts reviewed 2026-12-26. Device and watchlist check dates remain per record. The catalog contains 46 configurations and the watchlist contains 31 entries. Coverage is selective. Use Git history for source changes. Before refreshing, check the primary sources, then set `checked` and `unconfirmed` on each affected record and update any changed assumptions or conflicting claims. Recheck at least every 120 days. JSON exports contain the evidence snapshot. A source check date is distinct from a product date.

The browser loads structured records from `chips.js` and `watch.js`, calculations from `engine.js`, explanations from `guide.js` and interactive views from `app.js`. No model-price feed, analytics or credential storage. Verify the served edition on GitHub Pages after a release.

The opening illustration lives in `grid.webp`. Two images under `art/` supply the seven chapter illustrations and glossary artwork. The guide and chapter headings share those images. Counts come from the catalog. Kalam, Barlow Condensed and Nunito Sans are bundled for offline reading under the [SIL Open Font License](art/OFL.txt).

## Decision record

- The speed column uses a [bandwidth model](https://jax-ml.github.io/scaling-book/inference/) for Qwen3 8B, 8-bit weights, one user, 4,096 resident tokens, two-byte cache, one token per step and 75% of peak bandwidth. The estimate only appears for a single-device fit. Hardware support, delivered throughput and quality require measurement. Never transfer the estimate into rack economics.
- Power is the chip vendor's design rating unless `w_kind` says otherwise. `w_range` holds a floor or a conflicting range. `w_conf` is an editorial judgment, not a statistic. Google's measured averages are not design limits and must not be compared with them.
- Rack estimates live in `est` and prefill a gap only at 60% confidence or higher. `kw` stays reserved for published figures. TPU 8t rack power (about 70 kW implied, 40% confidence) is described and not prefilled. Trn3 rack power is left open because chip estimates range from 500 to 1,000 W.
- Google and AWS sources establish system layouts. Remaining unknowns are explicit scenario inputs. A pod is larger than a rack. Count AWS UltraServers in pairs of racks and enter cost and throughput per rack. Check availability and site-specific AC power with the provider.
- Hosted models use provider specifications and requested traffic only. Keep hardware estimates off until the serving architecture and a compatible runtime are documented. No API calls or keys are needed.

- Accepted the bandwidth, prefill, attention type, memory-unit, precision and quality checks. Unmatched formats and multi-device speed remain unverified. Unsupported hybrid state and paired hardware have no generic sizing.
- Version 1.1 models decode for DeepSeek-R1 and GPT-OSS 120B with the uniform-routing approximation already used for Qwen3. Version 1.0 withheld it. Skewed routing changes the result, and the lab says so.
- The air limit of 40 kW per rack is an editable planning assumption, not a sourced standard. Residual air heat from liquid-cooled racks is not checked.
- Shared links carry a version. Links made before version 1.3 with no page open the 2030 outlook. Links from version 1.0 omit unchanged inputs, so they load that release's defaults first. Server packing, FP8 and mixture-of-experts results use the version 1.1 model. A 1.0 link with no changed inputs opens the current defaults.
- Prioritized grid, cooling and full cost inputs in the first version because the intended audience is evaluating 2030 deployment readiness. Design envelopes have different boundaries and cannot establish efficiency.
- Used editable planning factors of 75% bandwidth and 50% compute informed by published measurements. They are workload-sensitive assumptions. A measured run on one platform cannot validate another.
- Kept regional and specialist leads outside quantitative comparisons. Withheld supply certainty, procurement prices and claims of forecast accuracy.
- Deferred calibrated interconnect simulation, per-vendor forecast scoring, full historical claim reconstruction and automatic benchmark ingestion pending better evidence.

## Release history

- **1.6.3 · 2027-01-01** — [docs/nvl72-nvl144-vendor-docs.md](docs/nvl72-nvl144-vendor-docs.md) added: official Lenovo/HPE/Supermicro/Dell/NVIDIA/Schneider NVL72 datasheets, QuickSpecs, install/maintenance and reference designs, nominal/peak/provisioning power distinguished (GB200 120–132 kW, GB300 135 TDP/155 peak, ~192 kW busway); NVL144 naming resolved (renamed Vera Rubin NVL72; CPX and Kyber roadmap, no vendor datasheet found). DGX GB200 basis updated. No calculation changes.
- **1.6.2 · 2027-01-01** — Helios rack power boundaries distinguished (HPE 256 kW AC / 245 kW DC, Supermicro 235 kW AC budget, Schneider RD121 up to 246 kW/rack design density; all vendor-stated) and [docs/helios-vendor-docs.md](docs/helios-vendor-docs.md) added: official AMD/Supermicro/HPE/Dell/Lenovo/Schneider Helios datasheets, briefs and reference designs, with none-found noted honestly. No calculation changes.

- **1.6.1 · 2026-12-26** — Added the version row, All sites and GitHub links, and a Light / Dark / Auto chooser with a dark theme. No data or calculation changes. The row is in `index.html`; its power-gap count is checked by the tests.
- **1.6 · 2026-12-26** — Filled 13 of 28 missing chip power figures (10 single values, 3 floors or ranges), three of seven missing rack loads, the TPU 8t rack count and three AWS cooling types. Added evidence labels, confidence and chips per system. Fifteen chips and four racks still lack a usable power figure.
- **1.5 · 2026-12-26** — Illustrated the path from grid power to AI output, added seven interactive chapter cards and updated page headers, mobile navigation and the sharing preview.
- **1.4 · 2026-12-26** — Added Google, AWS and DGX GB200 rack scenarios, grouped inference choices, hosted API demand planning and per-device reference speed estimates.
- **1.3 · 2026-12-25** — How it works is now the opening page, with an in-depth route through the site and next and previous links on every stop. Older shared links still open the page they were saved on.
- **1.2 · 2026-12-25** — Added How it works, help on every page and a glossary. Tests check the cause-and-effect statements against the calculations. No data or calculation changes.
- **1.1 · 2026-12-24** — Rechecked every device and watchlist entry, with a check date and unconfirmed fields per record. Vendor memory labels, FP8 peaks, cooling type limits, purchasable default system, 2026 electricity price, working lab presets, keyboard focus, screen reader updates, phone navigation and shorter phone lists.
- **1.0 · 2026-12-24** — Initial interactive deployment comparison, inference lab, cost sensitivity, product history, watchlist and local protocol.
