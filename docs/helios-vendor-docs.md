# AMD Helios vendor documents

Checked 2027-01-01. Official vendor sources only. Links and summaries only —
no vendor PDFs are redistributed in this repository. "None found" means no
public Helios-specific datasheet or install/deployment guide was found on the
vendor's official site on the check date; it does not prove none exists
behind a portal or under NDA.

## Rack power figures — three different boundaries

All vendor-stated, none independently measured. Do not average them.

| Figure | Source | Boundary |
|---|---|---|
| 235 kW AC | Supermicro SRS-HELIOS-ORW1-M0 product page | Stated power budget for Supermicro's 44OU rack: 72× MI455X, 18× EPYC "Venice", eight 1OU 74 kW in-rack AI power shelves, ~89% liquid / ~11% air heat capture (typical) |
| 256 kW AC / 245 kW DC | HPE AMD Helios AI Rack collateral (existing Atlas figure) | AC input / DC busbar for HPE's rack; ~89% liquid heat removal |
| up to 246 kW/rack | Schneider Electric RD121/RD120 reference designs | Facility design density the data-hall design supports (modeled Helios racks, 84% liquid / 16% air in RD121), not a rack nameplate |

The Atlas rack entry keeps 256 kW (HPE AC input) as the planning figure and
names the other two boundaries in its basis text.

## Documents by vendor

| Vendor | Document | Type | Date/version | URL | Covers | Access |
|---|---|---|---|---|---|---|
| AMD | AMD Helios Rackscale Solution (solution brief, MI400-005) | Solution brief / blueprint | 2026 | https://amd.com/content/dam/amd/en/documents/products/accelerators/instinct/amd-instinct-helios-blueprint-brochure.pdf | 72-GPU rack architecture: 18× 1OU compute trays, 6 switch trays, UALoE scale-up, Ethernet scale-out, liquid cooling | Public PDF |
| AMD | AMD Instinct MI455X GPU datasheet (PID #5158303) | Datasheet | 2026 | https://amd.com/content/dam/amd/en/documents/products/accelerators/instinct/amd-instinct-mi455x_brochure.pdf | GPU specs, EAM form factor, compute-tray/Helios packaging | Public PDF |
| AMD | AMD Launches Helios | Blog/announcement | 2026-07-23 | https://www.amd.com/en/blogs/2026/amd-launches-helios-the-highest-performing-rackscale-ai-infrastructure-solution.html | Launch claims, OEM/cloud adopters | Public |
| AMD | CDNA 5 white paper | White paper | 2026 | https://amd.com/content/dam/amd/en/documents/products/technologies/cdna/amd-cdna5-whitepaper.pdf | Architecture, Helios compute tray detail | Public PDF |
| Supermicro | SRS-HELIOS-ORW1-M0 product page | Product page / spec table | Undated, live 2026-12-31 | https://www.supermicro.com/en/products/rack/srs-helios-orw1-m0 | 44OU ORW rack, 72× MI455X, 18× EPYC Venice, 8× 74 kW power shelves, 235 kW AC budget, CDU options, dimensions/weight | Public |
| Supermicro | Helios datasheet PDF / install guide | — | — | — | None found public on supermicro.com 2027-01-01 | — |
| HPE | AMD Helios AI Rack by HPE solution brief (a00155076enw) | Solution brief | ©2026 | https://www.hpe.com/psnow/downloadDoc/AMD%20%E2%80%9CHelios%E2%80%9D%20AI%20Rack%20%E2%80%93%20Empowering%20next-generation%20AI%20workloads%20with%20superior%20performance%20and%20flexibility%20in%20an%20open-standards%20architecture-a00155076enw.pdf?id=a00155076enw&isFutureVersion=true&ver=&form=false&preview=false&print=&hf=regular&r=&section=&prelaunchSection=&softrollSection=&deepLink=&utm_source=&utm_medium=&utm_campaign=&utm_content=&utm_term=&originalObjectName=&isLinearized=false&contentDisposition=attachment | 72× MI455X, 18× EPYC Venice 96-core, Juniper QFX5252 switch trays, DLC, ORW | Public PDF |
| HPE | AI rack-scale systems product page | Product page | Live 2026-12 | https://www.hpe.com/hk/en/products/supercomputing/ai-rack-scale-systems.html | Portfolio incl. AMD Helios AI Rack by HPE, FAQ | Public |
| HPE | Helios install/deployment guide | — | — | — | None found public 2027-01-01 (services-led deployment) | — |
| Dell | Dell and AMD expand Dell AI Factory | Announcement/blog | 2026-11-16 | https://www.dell.com/en-us/blog/dell-technologies-and-amd-offer-more-ways-to-deploy-ai-from-first-node-to-full-rack | AMD Helios Rack-scale Solution from Dell: 72× MI455X, up to 2.9 EF, PowerRack + services | Public |
| Dell | Helios datasheet / install guide | — | — | — | None found public on dell.com 2027-01-01 | — |
| Lenovo | Inside the Architecture Powering the AI Factory Era | Announcement | 2026-07-23 | https://news.lenovo.com/inside-the-architecture-powering-the-ai-factory-era | Early OEM adopter; 72× MI455X, 31 TB HBM4; availability expected 4Q 2026 | Public |
| Lenovo | Helios datasheet (Lenovo Press) / install guide | — | — | — | None found public on lenovo.com / lenovopress.lenovo.com 2027-01-01 | — |
| Schneider Electric | EcoStruxure Reference Design 121 (RD121DS Rev 0) | Reference design datasheet | 2026-07-23 | https://download.se.com/files?p_Doc_Ref=RD121DS | ANSI facility design for Helios: 10.4 MW greenfield / 6.2 MW retrofit, up to 246 kW/rack, CDU cooling, 84% liquid heat | Public PDF |
| Schneider Electric | Helios reference design post (AMD/HPE/Schneider) | Blog | 2026-12-17, upd. 2026-12-22 | https://blog.se.com/datacenter/2026/12/17/from-rack-scale-ai-to-operational-capacity-why-ai-infrastructure-must-move-as-one-system/ | Rack-to-data-center readiness, RD120 IEC / RD121 ANSI | Public |
| Schneider Electric | AMD partnership / reference designs RD120+RD121 | Blog | 2026-12-07 | https://blog.se.com/datacenter/2026/12/07/building-ai-with-confidence-how-amd-and-schneider-electric-help-move-ai-infrastructure-from-ambition-to-deployment/ | Engineering package contents: drawings, single-line, piping, ETAP, CFD | Public (package via Schneider) |

## Notes

- No vendor publishes a public Helios rack installation manual as of
  2027-01-01; deployment is services-led (HPE/Dell/Supermicro/Lenovo) with
  facility guidance in Schneider RD120/RD121.
- AMD/HPE PDF links are indexed and resolve in a browser; both vendors block
  scripted fetches, so link checks used search-index evidence plus browser
  resolution, not curl status alone.
