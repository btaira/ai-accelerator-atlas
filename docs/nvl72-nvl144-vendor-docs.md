# NVIDIA NVL72 / NVL144 vendor documents

Checked 2027-01-01. Official vendor sources only. Links and summaries only —
no vendor PDFs are redistributed in this repository. "None found" means no
public document was found on the vendor's official site on the check date; it
does not prove none exists behind a portal or under NDA.

NVL72 = 72 GPU packages in one NVLink domain (18 compute trays × 4 GPUs,
9 NVLink switch trays, 48U MGX rack in most OEM builds). Three generations:
GB200 (Blackwell), GB300 (Blackwell Ultra), Vera Rubin. Unlike Helios,
NVL72 vendors publish real install/maintenance documentation — Lenovo's is
fully public.

## Rack power figures — nominal vs peak vs provisioning

All vendor-stated, none independently measured. Do not average them; the
boundary differs by vendor and generation.

| Figure | Source | Boundary |
|---|---|---|
| ~120 kW | NVIDIA DGX GB200 user guide | GB200 rack consumption estimate; 8 power shelves, N+N |
| 132 kW (115 liquid + 17 air) | HPE GB200 NVL72 datasheet | HPE rack consumption; 6–8× 33 kW shelves, 50 V DC busbar |
| 132 kW total | Supermicro SRS-GB200-NVL72 / SRS-GB300-NVL72 | Stated total power, 8× 1U 33 kW shelves (shelf capacity 264 kW, N+N redundant — not the load) |
| 132–140 kW | HPE GB300 NVL72 datasheet | HPE GB300 rack consumption range; 8× 33 kW shelves |
| 135 kW TDP, up to 155 kW peak | Lenovo GB300 NVL72 Product Guide | Nominal TDP vs peak under workload/EDP behavior; 6 or 8× 33 kW shelves |
| ~192 kW busway provisioning | HPE QuickSpecs guidance (via facility summaries of HPE docs) | What to provision upstream for peaks — not rack draw |
| 132 kW/rack (GB200), 142 kW/rack (GB300) | Schneider RD108/RD109, RD110/RD111 | Facility design density: 7.4 MW GB200 hall, 7.5 MW GB300 hall |
| 227 kW MaxP / 187 kW MaxQ | NVIDIA Vera Rubin NVL72 reference architecture | Rack thermal design power by mode (existing Atlas figure) |
| Not stated | Dell XE9712 / IR9048 spec sheet | Dell publishes shelf (33 kW PS33), dims and wet weight, no rack kW |

The Atlas keeps DGX GB200 at 120 kW (NVIDIA) and Vera Rubin NVL72 at
227 kW MaxP; GB300 has no separate Atlas rack entry — use 135 kW TDP /
155 kW peak (Lenovo) for planning.

## Documents by vendor

| Vendor | Document | Type | Date/version | URL | Covers | Access |
|---|---|---|---|---|---|---|
| Lenovo | GB300 NVL72 docs portal (rack views, specs) | Install/service docs (HTML) | Live 2026-12 | https://pubs.lenovo.com/gb300-nvl72/rack_front_view | Rack front/rear views, components, specifications, water requirements | Public |
| Lenovo | GB300 NVL72 Hardware Maintenance Guide (MT 7DJV) | Maintenance manual | 2nd ed. 2026-08 | https://pubs.lenovo.com/gb300-nvl72/gb300-nvl72_hardware_maintenance_guide.pdf | Installation guidelines, safety checklist, tray/busbar/manifold/power-shelf replacement, specs | Public PDF |
| Lenovo | GB300 NVL72 Rack Scale AI Product Guide (LP2357) | Product guide | 2026-03-16, upd. 2026-08-30 | https://lenovopress.lenovo.com/lp2357-lenovo-nvidia-gb300-nvl72-rack-scale-ai | 135 kW TDP / 155 kW peak, 6–8 shelves, configuration | Public |
| Lenovo | GB300 NVL72 datasheet (DS0207) | Datasheet | 2026-03-16 | https://lenovopress.lenovo.com/ds0207.pdf | Tray/rack specs, up to 8× 33 kW shelves, hybrid cooling | Public PDF |
| Lenovo | Vera Rubin NVL72 Product Guide (LP2527) | Product guide | 2026-11-10, upd. 2026-12-10 | https://lenovopress.lenovo.com/lp2527-lenovo-nvidia-vera-rubin-nvl72 | Rubin tray/rack specs, 2,300 W GPU figure used in Atlas | Public |
| Lenovo | GB200 NVL72 rack product guide / maintenance guide | — | — | — | None found public; Lenovo's public NVL72 set is GB300 (GB200-NVL4 board docs exist for SC777 V4, a different system) | — |
| HPE | GB200 NVL72 QuickSpecs (a50009224enw) | QuickSpecs | v6, 2026 | https://www.hpe.com/psnow/downloadDoc/NVIDIA GB200 NVL72 by HPE QuickSpecs-a50009224enw.pdf?id=a50009224enw.pdf&isFutureVersion=true&ver=6&form=false&preview=false&print=&hf=regular&r=§ion=&prelaunchSection=&softrollSection=&deepLink=&utm_source=&utm_medium=&utm_campaign=&utm_content=&utm_term=&originalObjectName=&isLinearized=false&contentDisposition=attachment | SKUs, 18 trays, 6/8× 33 kW shelves, 50 V busbar, dims | Public PDF |
| HPE | GB200 NVL72 data sheet | Datasheet | ©2026 | https://www.hpe.com/psnow/generateDDS/NVIDIA%20GB200%20NVL72%20by%20HPE%20data%20sheet-PSN1014890104WWEN.pdf?oid=1014890104&cc=WW&lc=EN&softroll=0&prelaunch=false&print&section&prelaunchSection&softrollSection&deepLink&utm_source&utm_medium&utm_campaign&utm_content&utm_term | 132 kW rack (115 liquid + 17 air) | Public PDF |
| HPE | GB300 NVL72 QuickSpecs (a50009244enw) | QuickSpecs | v3, 2026 | https://www.hpe.com/psnow/downloadDoc/NVIDIA GB300 NVL72 by HPE QuickSpecs-a50009244enw.pdf?id=a50009244enw.pdf&isFutureVersion=true&ver=3&form=false&preview=false&print=&hf=regular&r=§ion=&prelaunchSection=&softrollSection=&deepLink=&utm_source=&utm_medium=&utm_campaign=&utm_content=&utm_term=&originalObjectName= | SKUs, 8× 33 kW shelves, ConnectX-8, manifold | Public PDF |
| HPE | GB300 NVL72 data sheet | Datasheet | ©2026 | https://www.hpe.com/psnow/generateDDS/NVIDIA GB300 NVL72 by HPE data sheet-PSN1014890105WWEN.pdf?oid=1014890105&cc=WW&lc=EN&softroll=0&prelaunch=false&print=§ion=&prelaunchSection=&softrollSection=&deepLink=&utm_source=&utm_medium=&utm_campaign=&utm_content=&utm_term= | 132–140 kW rack consumption | Public PDF |
| Supermicro | SRS-GB200-NVL72 product page | Product page / spec table | Undated, live 2026-12 | https://www.supermicro.com/en/products/rack/srs-gb200-nvl72 | 18× ARS-121GL-NBO, 8× 33 kW shelves, 132 kW total, 250 kW in-rack CDU | Public |
| Supermicro | SRS-GB300-NVL72 product page | Product page / spec table | Undated, live 2026-12 | https://www.supermicro.com/en/products/rack/srs-gb300-nvl72 | 72× B300, 36 Grace, 132 kW total, CDU options to 1.8 MW in-row, 600×1068×2236 mm | Public |
| Supermicro | NVL72 install/maintenance manual | — | — | — | None found public; deployment via Supermicro DCBBS services | — |
| Dell | PowerEdge XE9712 spec sheet (GB300 NVL72 sled + IR9048 rack) | Spec sheet | 2026 | https://www.delltechnologies.com/asset/pl-pl/products/servers/technical-support/poweredge-xe9712-spec-sheet.pdf | 1RU sled (2 Grace + 4 B300), IR9048 48RU ORv3, 2294×750×1200 mm, 1,590 kg wet, PS33 33 kW shelves; no rack kW stated | Public PDF |
| Dell | PowerEdge XE9712 product page | Product page | Live 2026-12 | https://www.dell.com/en-us/shop/ipovw/poweredge-xe9712 | Sled specs, IR9048 form factor, wet weight | Public |
| Dell | Integrated Rack Scalable Systems (IR7000 family) | Product page | Live 2026-12 | https://www.dell.com/en-us/shop/storage-servers-and-networking-for-business/sf/integrated-rack-scalable-systems | XE9712 GB300 NVL72 in ORv3 racks, up to 504 kW/rack infrastructure claim | Public |
| Dell | XE9680L | — | — | — | Not NVL72: 4U 8-GPU HGX server (H200/B200). Listed here only to prevent confusion; Dell's NVL72 sled is XE9712 | — |
| NVIDIA | DGX GB200 user guide (hardware) | User guide | Live 2026-12 | https://docs.nvidia.com/dgx/dgxgb200-user-guide/hardware.html | Rack composition, ~120 kW, cooling split | Public |
| NVIDIA | Mission Control GB200/GB300 deployment + rack bring-up guides | Install/deployment guides | v2.3–2.5, 2026-12 | https://docs.nvidia.com/mission-control/docs/2.5.0/ext-north-south-network-gb200-deploy-guide/ext-north-south-network-gb200-intro | North-south networking, rack power-on/bring-up, provisioning | Public |
| NVIDIA | DGX Vera Rubin NVL72 product page + specs | Product page | Live 2026-12 | https://www.nvidia.com/en-us/data-center/dgx-vera-rubin-nvl72/ | 72 Rubin + 36 Vera, 20.7 TB HBM4, NVLink switches | Public |
| NVIDIA | Vera Rubin NVL72 platform page | Product page | Live 2026-12 | https://www.nvidia.com/en-us/data-center/vera-rubin-nvl72/ | Platform specs, partner systems | Public |
| Schneider Electric | AI Factory Reference Designs index | Reference designs | Live 2026-12 | https://www.se.com/us/en/work/solutions/ai-factory/reference-designs | RD108/RD109 GB200 7.392 MW, RD110/RD111 GB300 7.536 MW, Vera Rubin 10–12.4 MW | Public (packages via Schneider) |
| Schneider Electric | Reference Design 109 datasheet (GB200, ANSI) | Reference design datasheet | 2026-03-14, upd. 2026-11-15 | https://www.se.com/sa/en/download/document/RD109DSR0_EN/ | 7,392 kW Tier III hall, liquid-to-liquid CDUs, 132 kW/rack | Public |
| Schneider Electric | AI Reference Designs executive report (with NVIDIA) | Report | v3, 2025-09 | https://download.se.com/files?p_enDocType=Executive+report&p_File_Name=EB1_V3_EN.pdf&p_Doc_Ref=SPD_EB1_EN | Six scenarios incl. GB200 132 / GB300 142 kW/rack design density | Public PDF |

## NVL144 — three different things, no vendor datasheet

No vendor datasheet or install guide for any "NVL144" was found as of
2027-01-01. The name has meant three things:

1. **Vera Rubin NVL144 → renamed Vera Rubin NVL72.** NVIDIA originally
   counted compute dies (72 packages × 2 dies = 144), then reverted to
   counting GPU packages. Same rack. Official record: editor's note on
   NVIDIA's OCP blog, "branding change from Vera Rubin NVL144 to Vera Rubin
   NVL72" — https://blogs.nvidia.com/blog/gigawatt-ai-factories-ocp-vera-rubin
   (2025-10-13, updated 2026-01-07). Use the NVL72 docs above.
2. **Vera Rubin NVL144 CPX** (roadmap): 144 Rubin CPX prefill chips + 144
   Rubin GPUs + 36 Vera CPUs for disaggregated inference; NVIDIA claims
   8 EF NVFP4, 100 TB fast memory, 1.7 PB/s. Announced 2025-09; no OEM
   datasheet/install guide found; shipping status unconfirmed in official
   vendor docs checked.
3. **Kyber / Rubin Ultra NVL144** (roadmap): next rack generation, 144
   Rubin Ultra packages per rack (576-GPU domains across racks), 800 VDC
   power. NVIDIA OCP blog above describes Kyber housing 576 Rubin Ultra
   GPUs "by 2027"; treat dates/power as roadmap claims, not datasheet
   figures. No HPE/Dell/Supermicro/Lenovo datasheet found.

## Notes

- Install/maintenance depth varies: Lenovo publishes a full public
  maintenance manual; NVIDIA publishes deployment/bring-up guides; HPE,
  Supermicro and Dell publish QuickSpecs/spec sheets with services-led
  deployment.
- Supermicro, Dell and Schneider block scripted fetches (403); those links
  are search-index verified and resolve in a browser, same caveat as the
  Helios index. Lenovo/NVIDIA links returned HTTP 200 on 2027-01-01.
- Dell rack kW is an honest gap: spec sheet gives shelf rating, dims and
  wet weight only. Do not back-fill from other vendors — Dell's cabinet is
  wider/deeper (750×1200 mm) than the 600×1068 mm MGX reference.
