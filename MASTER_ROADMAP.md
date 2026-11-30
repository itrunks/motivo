# Motivo master roadmap

## Owner scope change — 2026-11-30

Owner directs that all further OEM audits and OEM checks across every brand/model be deferred. Preserve existing evidence and unresolved gaps; do not mark incomplete audits as verified. Proceed to Stage 3 using existing evidence and eligible alternative sources, with validation and publication safeguards unchanged. Stage 1/2 OEM gaps are deferred rather than resolved. No Firebase production writes authorized by this scope change.

Owner direction (2026-11-28): full India passenger-car catalogue before public launch; no pending audits. Firebase access only after stages 1–5. This roadmap supersedes earlier launch sequencing.

| Stage | Gate | Status |
|---|---|---|
| 1 | Current OEM brand/model/exact variant inventory reconciled | Deferred (owner scope change) |
| 2 | All audits resolved; unknown fields explicitly documented | Deferred (no further OEM checks) |
| 3 | Source approvals, normalized production catalogue, validation | In progress |
| 4 | Website search, filters, recommendations, comparison and local QA | Implementation in development branch; CI and QA pending |
| 5 | Ads code disabled by default, privacy, terms, consent, hosting eligibility | Pending |
| 6 | Firebase import, API, rules, backup and rollback | On hold |
| 7 | End-to-end QA and owner acceptance; zero release blockers | Pending |
| 8 | Public launch and monitoring; ads only after approval | Pending |

## Stage 1 baseline

Recovered historical inventory: 251 model rows, 35 brands. This is not a current OEM-verified inventory. Historical model status: 60 complete, 33 partial, 157 pending, 1 blocked. Exact SKU count remains unknown.

| Brand | Historical model rows | OEM reconciliation |
|---|---:|---|
| Maruti Suzuki | 17 | Nameplates matched; SKU pending |
| Hyundai | 14 | Nameplates matched; SKU and Tucson exception pending |
| Mahindra | 13 | Initial lineup checked; Neo Plus candidate and orderability open |
| Kia | 9 | Initial lineup checked; two new candidates and EV9 exception |
| Toyota | 13 | Nameplates matched; SKU and generation conflict pending |
| MG Motor | 10 | Nameplates matched; Windsor Pro and Gloster exceptions |
| Tata Motors | 16 | 15 matched; Tigor ICE exception; Aeris candidate |
| MINI | 5 | Nameplates matched; Cooper SE and Stardust candidates |
| Force Motors | 1 | Gurkha 3-door and 5-door confirmed; exact SKUs pending |
| Tesla | 1 | Model Y matched; Y L configuration candidate |
| VinFast | 3 | All three matched; exact SKUs pending |
| Audi | 9 | Eight matched; Q3 Sportback exception |
| BMW | 22 | 19 matched; i4, iX, XM exceptions |
| BYD | 4 | 4 matched; 13 regional configuration leads |
| Citroën | 5 | 4 confirmed; C5 Aircross unresolved |
| Honda | 5 | 5 matched; ALPHA future only |
| Jeep | 4 | 4 matched; exact SKUs pending |
| Lamborghini | 3 | Global OEM and India secondary evidence; local OEM range pending |
| Land Rover | 7 | All seven matched; Defender body configurations pending |
| Lexus | 5 | Dealer and historical OEM evidence; current national OEM check pending |
| Maserati | 7 | All seven matched; MY2026/2027 configuration conflict |
| Aston Martin | 4 | Global OEM matched; India orderability pending |
| Bentley | 5 | India OEM confirms three; two unresolved |
| Ferrari | 7 | Global OEM evidence partial; India lineup pending |
| McLaren | 3 | Secondary India evidence; OEM pending |
| Mercedes-Benz | 24 | 24 matched across India navigation and model listings; SKU pending |
| Nissan | 3 | 3 matched; Gravite CNG and SKU reconciliation pending |
| Porsche | 5 | 5 matched; 20 configurator entries |
| Renault | 4 | 4 matched; Duster hybrid configuration |
| Rolls-Royce | 4 | Four India dealer new-purchase names confirmed; derivatives pending |
| Škoda | 6 | 6 matched; generation and orderability pending |
| Volkswagen | 4 | 4 matched; Virtus generation transition |
| Volvo Cars | 5 | 5 matched; exact SKUs pending |
| Isuzu | 1 | mu-X confirmed; pickup scope pending |
| Lotus | 3 | 3 matched; Evija candidate orderability pending |

No Firebase writes or production publication authorized. Do not mark a brand complete without dated OEM lineup evidence and explicit disposition of each historical model.

## Stage 1 — Maruti Suzuki checkpoint (2026-11-28)

OEM passenger retail lineup matched all 17 historical nameplates: Arena 10, Nexa 7. Sources: https://www.marutisuzuki.com/arena and https://www.nexaexperience.com/ ; corroborating configurators https://www.marutisuzuki.com/arena/configurator and https://www.nexaexperience.com/configurator . Tour commercial range excluded under passenger retail scope, not claimed discontinued. Exact SKU inventory and dealer orderability remain open. Arena comparison and landing page show inconsistent price references; no price imported. This is nameplate reconciliation only.

## Stage 1 — Hyundai checkpoint (2026-11-28)

All 14 historical passenger nameplates match the current India retail finder: Verna, Aura, Venue, Venue N Line, Creta, Creta N Line, Exter, Alcazar, Grand i10 NIOS, i20, i20 N Line, IONIQ 5, Creta Electric, Bayon. Sources checked: https://www.hyundai.com/in/en/find-a-car and https://www.hyundai.com/in/en.html . Prime-HB and Prime-SD explicitly classified as taxis in the finder, outside passenger retail scope. Tucson and Kona Electric occur in the sitemap/owner support but not current retail finder; do not infer discontinuation or dealer stock. Tucson also appears in corporate about page, so retain orderability as an open exception. Exact SKU inventory pending. No price or production data imported.

## Stage 1 — Mahindra and Kia checkpoints (2026-11-28)

Mahindra: all 13 historical nameplates have OEM listing or launch evidence. Thar is now labelled Thar OG. Bolero Neo Plus is an additional SUV listing missing from legacy inventory; retain as candidate pending passenger vs fleet configuration classification. XUV400 remains in navigation but current orderability unresolved. BE 6, XEV 9e and XEV 9S have OEM evidence; electric configurator and exact SKU check pending. Sources https://auto.mahindra.com/ , https://auto.mahindra.com/suv , https://www.mahindra.com/annual-report-FY2026/171/ .

Kia: all nine legacy nameplates appear on OEM homepage, including EV9; EV9 absent from current buy navigation, so orderability unresolved. Two additional nameplates appear on OEM homepage and buy navigation: Sorento and Syros EV. Add as candidates; exact launch/retail availability and variants to confirm. Sources https://www.kia.com/in/home.html and https://www.kia.com/in/buy/kid.html . Do not add Carnival HEV solely from investor plans. No production prices imported.

## Stage 1 — Toyota checkpoint (2026-11-28)

All 13 legacy nameplates match Toyota India's current product navigation: Glanza, Taisor, Rumion, Hyryder, Ebella, Innova Crysta, Innova Hycross, Hilux, Fortuner, Legender, Camry, Vellfire, Land Cruiser 300. Sources https://www.toyotabharat.com/ and https://www.toyotabharat.com/brochure/?model=29 . Retain Hilux in existing scope pending consistent pickup scope decision. October 14 Glanza release https://www.toyotabharat.com/news/2026/tkm-introduces-the-new-toyota-glanza.html identifies new three-cylinder engine and CNG AMT, while https://www.toyotabharat.com/showroom/glanza/ still exposes four-cylinder specifications. Record generation conflict; do not join old features to new variants. October 9 Fortuner Leader Edition announcement indexed at https://www.toyotabharat.com/news/index.html requires exact edition mapping. No prices imported. Exact SKU/orderability and source publication review pending.

## Stage 1 — MG Motor checkpoint (2026-11-28)

All ten legacy records have current OEM homepage evidence: Comet EV, Windsor EV, ZS EV, Hector, Astor, Hector Tomahawk EV and PHEV, Majestor, Cyberster, M9. Windsor Pro is separately presented in the configurator; retain as configuration candidate rather than automatically creating a new model. Gloster appears in service navigation but not current retail product lineup; orderability unresolved. Majestor homepage starting reference INR 43.49L differs from configurator INR 40.99L and May 27 launch release for 4x2 automatic; resolve variant and effective-date scope before publication. Separate BaaS from outright battery-inclusive purchase prices. Sources checked: https://www.mgmotor.co.in/ ; https://cars.mgmotor.co.in/ ; https://www.mgmotor.co.in/tools/brochures ; https://www.mgmotor.co.in/media-center/newsroom/mg-majestor-4x2-automatic-top-trim-launched-at-inr-40-99-lakhs-e . Exact SKU inventory pending. No production data imported.

## Stage 1 — MINI, Force and Tata access checkpoint (2026-11-28)

MINI: all five historical entries appear on https://www.mini.in/en_IN/home/range.html . Additional Cooper SE EV listing requires separate powertrain/model classification; footer also links Convertible Stardust Edition, exact edition availability pending. Range page contains generic German VAT and European consumption disclaimers; do not import India prices or mileage from those disclaimers. Exact SKUs pending.

Force: Gurkha nameplate confirmed at https://forcegurkha.co.in/ . Homepage mixes 2021 imagery and updated equipment claims; current 3-door/5-door configuration evidence and full passenger range inventory remain pending. No historical specs promoted.

Tata: https://cars.tatamotors.com/ returned HTTP 403 in this inspection; full lineup not verified. Existing Punch and Nexon research remains evidence, not brand reconciliation. Retry accessible official catalogue or authorized alternate evidence; do not bypass access restrictions.

## Stage 1 — Tata, Tesla, VinFast, Audi and BMW checkpoint (2026-11-28)

- Tata: accessible indexed official catalogue https://tatamotors-prod.adobecqms.net/ and EV range https://ev.tatamotors.com/product-compare.html resolve prior access blocker for lineup research. Eight historical ICE names and seven EV names matched. Tigor ICE absent from current retail navigation; do not declare discontinued. Aeris is a new listed candidate; XPRES requires fleet scope classification. Sierra Dark is an edition candidate.
- Tesla: https://www.tesla.com/en_in/modely lists five-seat Premium RWD and six-seat L Premium AWD; preserve as separate configurations pending exact order selector. https://www.tesla.com/en_IN/model3 explicitly excludes India orders.
- VinFast: https://vinfastauto.in/en/press-release/vinfast-india-named-ev-manufacturer-of-the-year-at-ht-auto-leaderboard-awards-2026 confirms three India models. https://vinfastauto.in/en/vf6 lists Earth, Wind, Wind Infinity; https://vinfastauto.in/en/vf7 and https://vinfastauto.in/en/mpv7 provide further SKU leads. Global-spec disclaimers require India-specific verification.
- Audi: https://www.audi.in/en/models/ lists eight historical names; Q3 Sportback absent, orderability unresolved.
- BMW: https://www.bmw.in/en/all-models.html matches 19 of 22 historical nameplates (including X1 diesel and X1 LWB petrol as separate legacy records pending taxonomy). i4, iX and XM absent from current listing; do not infer discontinuation. Separate X3 petrol grades and X7 diesel grades. No concept or protection vehicle added to retail scope. Some price disclaimers reference German VAT; no prices promoted.

All five initial inspections complete; exact SKU verification and exceptions remain open. No production imports.

## Stage 1 — BYD, Citroën, Honda and Jeep checkpoint (2026-11-28)

- BYD: all four historical models confirmed at https://bydautoindia.com/car-dealer/byd-car-price . Regional table https://www.bydautoindia.com/car-dealer/electric-car-price/telangana identifies 13 configuration leads: ATTO 3 Dynamic/Premium/Superior; eMAX 7 Comfort/Superior each six/seven seats; SEAL Dynamic/Premium/Performance; SEALION 7 Dynamic/Premium/Performance. National starting price for SEALION 7 conflicts with regional Dynamic listing; verify effective date and market before pricing publication. Exact orderability pending.
- Citroën: https://www.citroen.in/about-citroen/news/citroen-variants-extended.html confirms AircrossX, BasaltX, ë-C3X and new September 7 configurations; https://www.citroen.in/models/c3.html confirms C3X but mixes Basalt copy. C5 Aircross current retail status unresolved; no discontinuation inference. Separate BaaS from outright EV pricing.
- Honda: https://www.hondacarindia.com/?pr_id=306 matches New City, New Amaze, Amaze 2nd Gen, ZR-V and New Elevate. ALPHA explicitly future, excluded from current retail. https://www.hondacarindia.com/download-brochure provides generation-specific leads; City petrol and hybrid taxonomy pending.
- Jeep: https://www.jeep-india.com/ confirms Compass, Meridian, Wrangler and Grand Cherokee. Exact powertrain/edition/orderability inventory pending.

No production records or prices imported. All four initial inspections performed; open exceptions retained.

## Stage 1 — Maserati checkpoint (2026-11-28)

India range https://www.maserati.com/in/en/models and configurator https://www.maserati.com/in/en/shopping-tools/configurator match all seven historical records. Configurator lists 13 MY2026/2027 configurations across Grecale (4), GranTurismo (3), GranCabrio (3), MCPURA, MCPURA Cielo and GT2 Stradale. Grecale Folgore is a powertrain within Grecale; preserve legacy mapping. Current India homepage https://www.maserati.com/in/en shows five new Grecale configurations including Modena V6. MY2027 Modena starting price differs from MY2026 configurator; keep model years separate, do not import prices. GranTurismo and GranCabrio Folgore are configuration leads. MC20 and MC20 Cielo remain on older range page but not configurator; orderability unresolved. Track-only GT2 and MCXtrema excluded. India debut of updated range confirmed by https://www.maserati.com/gb/en/brand/stories-of-audacity/maserati-partnership-navnit-india . Exact current orderability and SKU completeness pending. Other brands searched in this batch yielded insufficient market-specific evidence; no completion marks assigned.

## Stage 1 — Luxury lineup evidence checkpoint (2026-11-28)

- Land Rover: India OEM brochure index https://www.landrover.in/download-a-brochure/index.html matches all seven legacy nameplates. Defender 90/110/130 are body configuration leads, not automatically separate models. Current exact orderable SKUs pending.
- Lexus: https://www.toyotabharat.com/documents/toyota-in-india/environment/tkm-sustainability-report-2024.pdf confirms historical five-nameplate portfolio. Current dealer https://lexusmumbai.co.in/ lists ES, NX, RX, LX, LM, including ES 500e electric candidate. Dealer figures not approved as national OEM prices; current national OEM lineup confirmation pending.
- Lamborghini: global OEM https://www.lamborghini.com/en-en includes all three legacy names and additional global candidates Temerario Spyder, Revuelto SV, Urus SE Performante; no India orderability inferred. India corporate release https://skoda-vw.co.in/lamborghini/lamborghini-conquers-new-heights-with-the-inaugural-esperienza-terra-india/ confirms Urus SE India activity. Secondary corroboration https://www.autocarindia.com/cars/lamborghini supports three local models, but India-specific OEM evidence for remaining models and completeness is pending.

No production imports. Only Land Rover reaches initial India OEM lineup reconciliation in this batch.

## Stage 1 — Aston Martin, Bentley, Ferrari checkpoint (2026-11-28)

Aston Martin: https://media.astonmartin.com/section/current-models/?lang=eng confirms all four global core nameplates. https://www.astonmartin.com/en/models and June 29 2026 Goodwood OEM announcement identify S and Volante derivatives; India availability not established. Bentley: https://www.bentleymotors.com/in/en.html explicitly promotes Bentayga EWB, Flying Spur and Continental GT in India. Standard Bentayga and Continental GT Convertible not confirmed by this page; retain as unresolved. Ferrari: https://cdn.ferrari.com/cms/network/media/pdf/2.%20Ferrari%20Capital%20Markets%20Day%202025%20-%20Unique%20Proposition%2C%20Clients%20and%20Experiences.pdf confirms six historical global records and additional 296 GTS and 849 Testarossa Spider candidates. Amalfi Spider and current India orderability not established by this source. McLaren search did not yield sufficient official India evidence; status unchanged. No new brand marked fully initially reconciled, no production data imported.

## Stage 1 — Additional India evidence checkpoint (2026-11-28)

- Mercedes-Benz: https://www.mercedes-benz.co.in/ and https://www.mercedes-benz.co.in/passengercars/models.html?showOnly=new together cover all 24 legacy model labels. EQS sedan/SUV differentiated by body; GLC Electric separate from ICE. Listing counts are configuration cards, not exact SKUs.
- Volkswagen: https://www.volkswagen.co.in/en/models.html covers Taigun, Tayron, Virtus and Golf GTI. New Virtus explicitly coming soon; Virtus Sport and Chrome listed separately. Preserve generation and edition distinctions.
- Lotus: https://www.lotuscars.com/en-IN lists Eletre, Emeya, Emira and additional limited-production Evija candidate; India orderability not inferred for Evija. Emira 420 Sport derivative lead.
- Isuzu: https://www.isuzu.in/mux confirms mu-X, 4x2/4x4 configuration leads; pickup scope and exact SKU pending.
- McLaren: https://www.autocarindia.com/cars/mclaren/ supports Artura, GTS and 750S; secondary only, OEM India verification outstanding.
- Rolls-Royce: https://newsroom.rolls-roycemotorcars.com/all-products/ confirms four global names plus Extended and Black Badge derivatives; India-specific evidence pending.
- Nissan, Porsche, Renault, Skoda and Volvo: no sufficient results returned in this search batch; status unchanged. No production imports or prices approved.

## Stage 1 — Nissan, Porsche, Renault, Skoda, Volvo and Force checkpoint (2026-11-28)

- Nissan https://www.nissan.in/index.html confirms Tekton, Gravite and Magnite. Gravite CNG promoted; https://www.nissan.in/prices-list.html exposes 12 Tekton and 18 Magnite transmission/trim rows plus Gravite rows; CNG retrofit pack must not be treated as factory SKU without evidence. Exact completeness pending.
- Porsche https://www.porsche.com/middle-east/_india_/models/ confirms all five with 20 configurations (4/3/1/4/8 respectively for 911/Taycan/Panamera/Macan/Cayenne). India homepage explicitly excludes current 718 availability. European specification disclaimer requires local homologation review.
- Renault https://www.renault.co.in/all-renault-cars.html?type=0 confirms four; Duster strong hybrid E-Tech 160 is a powertrain lead. City-specific pricing not imported.
- Skoda https://www.skoda-auto.co.in/models/range confirms six. https://www.skoda-auto.co.in/news/news-detail/the-new-slavia-a-new-chapter-in-skoda-sedan-legacy documents new Slavia generation with 8-speed torque converter; do not mix old specs. https://www.skoda-auto.co.in/models/kylaq/kylaq yields 13 trim/transmission leads. Superb and Octavia RS exact orderability pending.
- Volvo https://www.volvocars.com/in/cars/family-cars/ confirms five; EX90 also listed with INR price in recent indexed version. Generic saloon copy not evidence of local availability.
- Force https://forcegurkha.co.in/shop/ and https://forcegurkha.co.in/faqs/ confirm both Gurkha body configurations. Initial passenger SUV lineup check accepted; fleet vehicles excluded provisionally. Exact variants pending.

Progress: 28 initial brand inspections, seven partial; zero untouched. All exact SKU and production approvals remain open. No prices or production records imported.

## Stage 1 — Luxury evidence follow-up (2026-11-28)

Rolls-Royce manufacturer-hosted New Delhi ownership page https://www.rolls-roycemotorcars.com/newdelhi/en_GB/ownership-services.html explicitly covers new purchases of Phantom, Ghost, Cullinan and Spectre. Accept initial local nameplate evidence, not current allocation or exact SKU confirmation. Global https://newsroom.rolls-roycemotorcars.com/all-products/ identifies nine configuration leads: Phantom/Extended, Ghost/Extended/Black Badge, Cullinan/Black Badge, Spectre/Black Badge. India derivative availability remains unverified; bespoke options are not enumerated as SKUs. Bentley India https://www.bentleymotors.com/in/en.html?newsid=1127253 still confirms three names only; global https://www.bentleymotors.com/en/pages/sitemap.html adds Torcal and Supersports candidates, India status unknown. Lamborghini global https://www.lamborghini.com/en-en explicitly marks Temerario Spyder under approval and not available for sale; do not include as current SKU. Searches for other four partial brands did not return sufficient new India evidence. Initial checks 29/35, six partial. No production imports.

## Stage 1 — Dealer follow-up and structured SKU inventory (2026-11-28)

Aston Martin New Delhi authorization confirmed at https://www.astonmartin.com/en/dealers/aston-martin-new-delhi but no local model roster. Bentley India https://www.bentleymotors.com/in/en.html confirms three existing names and authorized dealers, not remaining two. McLaren dealer https://www.infinity-group.in/mclaren/750s-test-drive/ confirms 750S locally and claims full range but does not enumerate Artura/GTS; secondary https://www.autocarindia.com/cars/mclaren/ corroborates all three. Lamborghini https://www.lamborghini.com/en-en confirms global range, explicitly excludes Temerario Spyder and Revuelto SV from current sale. Lexus and Ferrari searches yielded no sufficient new primary local roster. Six partial brands retained; 29/35 initial checks. Structured BYD inventory: research/india/byd/variant-inventory-2026-11-28.csv contains 13 distinct regional listed configurations, corroborated by https://bydautoindia.com/car-dealer/electric-car-price . Orderability, drivetrain, model years and price conflicts not resolved; no production import.

## Structured inventory checkpoint

78 prior audit combinations normalized in `research/india/variant-inventory-four-models-2026-11-22.csv`: Baleno 13, Fronx 13, Venue 23, Creta 29. Unique brand/model/engine/fuel/trim/normalized transmission keys: 78; four mapped OEM URLs. Evidence date retained from prior audit, not a fresh live verification. Together with BYD 13, 91 structured research rows. Creta price-matrix discrepancy, model years, orderability and publication rights remain open. Mahindra and Kia exact SKU extraction remains pending. No production imports.

## XUV 3XO and Sonet structured evidence (2026-11-28)

Added 47 unique research rows in `research/india/variant-inventory-xuv3xo-sonet-2026-11-28.csv`: 15 Sonet brochure combinations and 32 XUV 3XO selector listings (10 petrol MT, 8 petrol AT, 6 diesel MT, 4 diesel AutoSHIFT+, 4 CNG with transmission unresolved). Sonet brochure extraction has surprising omissions; compare rendered matrix and current selector before completeness approval. Mahindra selector snapshots differ by date; preserve evidence URLs, unknown engine fields and CNG transmission blanks. No inference from ambiguous repeated variation codes. Readback and unique key check passed. Total research rows 138; not exact approved SKU count. No production imports. Six luxury brand gaps unchanged.

## Tata structured inventory checkpoint

Added 24 Punch and six explicit Nexon combinations from existing repository audit evidence, not a fresh OEM capture. File `research/india/variant-inventory-tata-punch-nexon-2026-11-28.csv`. 30 unique keys and GitHub readback passed. Nexon remains partial; 60+/70+/80 counts are not reconciled. Total research rows 168, not approved SKUs. Scorpio N, Thar ROXX, XUV 7XO, Seltos and Syros pending fresh source extraction. No production import.

## Mahindra selector checkpoint (2026-11-28)

55 unique indexed selector codes (Scorpio N 27, Thar ROXX 28) in research/india/variant-inventory-scorpio-n-thar-roxx-2026-11-28.csv. Removed repeated selected values, preserved raw labels, E suffix and Mocha/STAR distinctions; seats blank, unspecified drive blank, RWD not collapsed. Indexed pages retrieved today, not live order confirmation. Total research rows 223; not production SKUs. Kia and Nexon follow-up pending. Publication review pending.

## Kia matrix checkpoint (2026-11-28)

59 unique rows in research/india/variant-inventory-kia-seltos-syros-2026-11-28.csv: Seltos 42, Syros 17. Kia indexed specs trim order matched to powertrain groups; Syros comparison table corroborates 2026 brochure. Seltos positional mapping requires rendered comparison cross-check. Cached sources, not live dealer orderability. Total research rows 282. Nexon search did not yield new exact evidence in this batch. No production import.

## OEM brochure checkpoint (2026-11-28)

Added 36 unique brochure candidate rows in research/india/variant-inventory-xuv7xo-glanza-2026-11-28.csv: XUV 7XO 27, Glanza 9 (2025 brochure, not current generation confirmation). XUV 7XO brochure explicitly marks AWD only for selected seven-seat diesel AT; other drive labels left blank. Current orderability and source publication clearance pending. Nexon current specifications selector was located but remaining raw labels require reconciliation against six existing records; no additional Nexon rows committed in this batch. Cumulative research rows 318, not production SKU count. No production import.

## Fresh OEM matrix checkpoint (2026-11-28)

51 research rows added in `research/india/variant-inventory-i20-exter-dzire-hycross-2026-11-28.csv`: i20 12, Exter 19, Dzire 11, Hycross 9 (grade/seating only; engine/transmission blank). OEM search extracts explicitly support these mappings; cached Hyundai pages are two months old, current orderability and rights remain pending. 51 unique keys and readback passed. Cumulative nominal research rows 369, not global unique approved SKUs. Nexon search returned historical 2024 brochure only; no new raw selector evidence. Hyryder, Taisor, Swift, Brezza remain pending. No production import.

## Continuous execution: Nexon and Maruti evidence

Nexon 82 distinct raw labels, six potential prior overlaps, 76 additional candidates; no exact SKU count asserted. Brezza 10 and Swift 15 brochure candidates, three Swift CNG AMT dealer-only. Both CSVs readback passed. Prior 369 rows not independently verified; nominal non-overlap research count 470. Toyota follow-up pending. Continue alternative official pages, preserve uncertainty, validate before publication, show completed/pending/blocked checklist at each checkpoint. No Firebase or production changes.

## Toyota evidence correction (2026-11-28)

Replaced nine erroneous/partial Hycross rows with 12 OEM-listed grade/seat rows (G-SLF fleet scope pending). Added nine explicit Hyryder configurator rows and ten Taisor dealer-listed candidates, national OEM matrix pending. AWD Hyryder price N/A. Readback passed. Nominal research count 492, not globally verified. Earlier batches require independent source verification; no production import. Remaining Toyota, Maruti and Hyundai pending.

## Independent OEM verification checkpoint

Opened Toyota Rumion and Taisor model pages and followed their linked PDF brochures. Rumion PDF page 6 supports eight rows; Taisor 2025 PDF page 12 corroborates ten previous candidates. Hyryder official specifications explicitly show S/G CNG 5MT 2WD (one additional row; refined existing G). Hyryder marketing brochure says 6-speed manual generically, so exact specification controls for CNG. Legender alternate official page and Feb 2025 spec sheet support three conventional diesel combinations; newer 48V variant not yet reconciled. Fortuner direct page 403, alternate combined brochure located but exact mapping pending. Readback passed. Nominal research count 504, earlier rows not independently certified. No production or Firebase changes.

## Owner policy amendment — non-blocking missing evidence (2026-11-28)

Supersedes earlier requirements to resolve every missing OEM field before advancing. Make a bounded reasonable attempt using official model/specification/price pages, brochures and authorized dealer alternatives. Record source, attempt date and reason; mark unavailable information `not_available`, inaccessible sources `source_inaccessible`, conflicting facts `conflicting_data`, and unconfirmed applicability `unverified`. Never equate unknown with feature absent, invent variants, or promote unverified candidates to verified facts. Missing optional data does not block audit closure or roadmap advancement; close attempted audits as `completed_with_gaps` and keep a deferred enrichment backlog. Display unavailable information and recommend manufacturer/authorized local dealer confirmation. Request owner browser assistance only when materially useful, without stopping unrelated tasks. Continue next pending model automatically within execution and show actual completed/pending/deferred status. Preserve mandatory production integrity, legal, security, testing and owner Firebase approval gates. No public deployment before required launch gates.

## Directly observed OEM matrices checkpoint

25 new rows: Hilux 3, Grand i10 Nios 15, Aura 7. Official pages opened and exact engine/trim tables observed; unique batch keys and readback passed. Hilux includes 4x2 (corrects model-level 4WD impression). Fortuner 403, Vellfire grade matrix unavailable from linked brochure endpoint, Camry grade applicability unverified; recorded in deferred-enrichment-2026-11-28.csv. Nominal research count 529, earlier candidates not independently verified. Remaining brands and Toyota gaps not all processed. No production import.

## Owner decision: post-launch enrichment

Track unresolved optional model/variant gaps in `research/india/POST_GO_LIVE_VERIFICATION.md`. After bounded attempts, close with gaps and advance. Post-launch enrichment is not a launch gate. Unattempted models remain active; unsupported facts must not enter production. Initial brand reconciliation percentage is not Stage 1 completion percentage.

## Consolidated inventory checkpoint

251 unique historical model identities across 35 brands, 535 raw candidate rows from 13 files, all linked after explicit Toyota aliases and Unicode-preserving normalization. 31 models have structured candidates; 220 lack structured candidates (not necessarily unattempted historically). All candidates remain unverified pending actual source evidence. Missing variant information is `not_available`. Stage 1 remains open: remaining source attempts and candidate evidence review not performed in this checkpoint. No production changes.

## Historical evidence recovery and missing-data report

All 251 legacy variant audit rows matched to the 251 master model identities. Historical notes are retained, not independently verified. Fresh official source attempts: Verna exact 12 engine/trim/gearbox combinations observed, Fortuner HTTP 403 deferred. Master missing-data report contains 252 field rows, including 250 models with unavailable verified variant data, plus Verna price and current orderability. 249 historical evidence reviews remain pending; not all are fresh source attempts. Stage 1 open; no production import or Firebase changes.

## Stage 1 closure with gaps / Stage 2 entry

Latest authoritative checkpoint supersedes earlier progress counts. All 251 historical model identities have dated source URLs and audit notes. Under owner non-blocking policy, inventory scope is closed with gaps, not verified current retail completeness. 535 raw candidates retained, zero independently verified in this checkpoint. All 251 variant information fields remain not_available; previous unconfirmed Verna matrix and Fortuner access claim preserved as unconfirmed history, not fresh evidence. Missing-data export covers 251 identities. Stage 2 queue initialized; zero completed feature audits in this checkpoint. No production import, Firebase or deployment.

## Stage 2 first overview batch

Four Maruti models (Alto K10, Celerio, Eeco, Ertiga) reviewed on actual OEM overview pages. 28 scoped observations and 44 deferred field records in `research/india/stage2-maruti-overview-2026-11-28.json`. Four partial reviews, zero full variant feature audits. Publication review pending. Next: bounded brochure/price review then remaining Maruti models.

## Stage 2 Maruti bounded pass

17/17 Maruti models dispositioned with gaps; 12 of 13 newly attempted models have retrieved OEM observations, Wagon R inaccessible. Four earlier models have unconfirmed historical claims only. Full variant feature audits remain zero. Hyundai next; production publication review pending.

## Hyundai bounded selected-feature checkpoint

14/14 Hyundai identities dispositioned; 13 feature pages retrieved, IONIQ 5 URL inaccessible via tool. Selected facts only, 112 gaps. 31/251 model bounded passes closed including prior Maruti records (Maruti source claims not independently checked here). Tata selected next; no fresh Tata evidence yet. No fully verified variant catalogue or production import.

## Tata bounded checkpoint

16 existing Tata models dispositioned with gaps using actual retrieved OEM catalogue and EV support archive. 47/251 bounded closures; prior brand claims not reverified. Aeris new listing requires scope review; denominator unchanged pending reconciliation. Mahindra next. No production changes.

## Mahindra bounded review checkpoint

60/251 existing models marked bounded closure (includes previous 47 dispositions, not independently reverified). Mahindra 13/13: 10 navigation identity checks and 3 electric SUV FAQ reviews. No full variant audits asserted. Bolero Neo Plus scope lead pending. Kia queued. No production changes.

## Kia checkpoint and evidence integrity correction

Kia 9/9 bounded dispositions based on actual indexed OEM excerpts. Earlier 60 model closures reset to review_required because source verification claims cannot be substantiated from available execution records. 9/251 supported bounded closures; 60 review_required; 182 pending. Toyota next. No production import. Existing earlier evidence files retained as unverified candidates, not verified facts.

## Toyota checkpoint and evidence correction

13/251 bounded catalogue closures, not full variant audits. 69 review_required (Maruti, Hyundai, Tata, Mahindra, Kia), 169 pending. All prior unsupported observations excluded from publication. MG Motor next; review_required models remain in verification queue. No production changes.

## MG evidence checkpoint

10/251 bounded catalogue reviews supported by actual retrieved MG homepage and dated press release. 82 review_required including Toyota, 159 pending. No complete variant audits. MINI next. No production changes.

## MINI Tesla VinFast checkpoint

9 supported bounded closures, 92 review_required (including MG), 150 pending of 251. No full variant audits. Audi next. Actual OEM excerpts support this batch; prior unsupported claims excluded from production. No production changes.

## Audi bounded lineup checkpoint

Eight names observed in current India OEM navigation; Q3 Sportback not listed, orderability unverified, retained. Price reckoner landing page contains no numeric prices in retrieved text. Nine bounded dispositions, 82 gap rows, 18 completed_with_gaps, 92 review_required unchanged, 141 pending. No full variant audit or production import. BMW next.

## BMW bounded lineup checkpoint

22 identities dispositioned; 19 listed, i4/iX/XM orderability unverified. 201 deferred gaps. 40 completed_with_gaps, 92 review_required preserved, 119 pending. BYD next. No production changes. Standing reporting preference: show master roadmap, actual model counts, completed/pending/review queue, validation and commit at each batch; proceed to next pending brand within available execution without requesting routine confirmation.

## BYD bounded checkpoint

Four models, 13 observed price rows, 36 deferred gaps including SEALION 7 conflicting starting price. 44 completed_with_gaps, 92 review_required, 115 pending. Citroën next. No production changes.

## Citroën bounded checkpoint

Five models listed; four selected introductory variant prices, maintenance plan MSRPs, EV extended BaaS and range captured. Starting price conflicts for AircrossX and BasaltX quarantined. 45 gap rows. 49 completed_with_gaps, 92 review_required, 110 pending. Honda next. No production changes.

## Honda bounded checkpoint

Five model identities listed in OEM price and booking pages. Elevate and ZR-V price differences recorded; older Amaze brochure and Elevate specs not promoted to current model claims. 45 gap rows. 54 completed_with_gaps, 92 review_required, 105 pending. Jeep next. No production changes.

## Jeep bounded checkpoint

Four OEM listings; three comparator starting prices; historical maintenance MRP and Meridian 2026 press release observations. 36 gap rows. 58 completed_with_gaps, 92 review_required, 101 pending. Force Motors next. No production changes.

## Force Motors bounded checkpoint

Gurkha 3/5-door OEM technical and price observations; price and phone projection conflicts retained. Nine gaps. 59 completed_with_gaps, 92 review_required, 100 pending. Lamborghini next. No production changes.

## Lamborghini bounded checkpoint

Three global OEM technical excerpts recorded, India prices and orderability unverified; three global scope candidates noted without adding identities. 27 gaps. 62 completed_with_gaps, 92 review_required, 97 pending. Land Rover next. No production changes.

## Land Rover bounded checkpoint

Seven brochure-index identities, six model-level price observations across catalogue and older finance pages, three differences, 63 gaps. 69 completed_with_gaps, 92 review_required, 90 pending. Lexus next. No production changes.

## Lexus bounded checkpoint

Five dated India OEM brochure excerpts retrieved; 45 unresolved fields. 74 completed_with_gaps, 92 review_required, 85 pending. Maserati next. Earlier batch evidence provenance requires re-review before publication; repository disposition is not verification. No production changes.

## Maserati bounded checkpoint

Seven inventory identities matched to actual India OEM configurator results. Model-year 2026 versus newer homepage Grecale prices kept separate; five scope candidates not added to inventory. 63 unresolved fields. 81 completed_with_gaps, 92 review_required, 78 pending. Aston Martin next. Prior evidence provenance review remains required. No production changes.

## Aston Martin bounded checkpoint

Four historical inventory identities audited against global OEM listing and technical excerpts; variant and historical scopes retained. 36 unresolved fields. 85 completed_with_gaps, 92 review_required, 74 pending. Bentley next. Prior evidence provenance review remains required. No production changes.

## Bentley bounded checkpoint

Five model families matched to retrieved OEM catalogue. India landing-page powertrain observations and global/historical evidence separated. 45 unresolved fields. 90 completed_with_gaps, 92 review_required, 69 pending. Ferrari next. Prior evidence provenance review remains required. No production changes.

## Ferrari bounded checkpoint

Six identities supported by retrieved global OEM documents; Amalfi Spider remains pending exact identity evidence. 64 unresolved fields, 96 completed_with_gaps, 92 review_required, 63 pending. McLaren next; Ferrari residual pending. Prior evidence provenance review required. No production changes.

## McLaren bounded checkpoint

Three model identities supported by actual indexed global OEM sources. Direct Mumbai retrieval returned navigation shell. 27 unresolved India fields; 788 HS and Spider scope candidates only. 99 completed_with_gaps, 92 review_required, 60 pending. Mercedes-Benz next; Ferrari Amalfi Spider residual pending. Earlier evidence provenance re-review required. No production changes.

## Mercedes-Benz bounded checkpoint

24 model identities matched to retrieved India OEM catalogue and configurator; older/newer price observations separated. Brochure index retrieved, individual PDFs pending. 216 unresolved fields. 123 completed_with_gaps, 92 review_required, 36 pending. Nissan next; Ferrari Amalfi Spider residual pending. Prior evidence provenance re-review required. No production changes.

## Nissan bounded checkpoint

Three inventory identities matched to actual India OEM excerpts; 42 published price rows including KURO, 27 unresolved fields. Magnite warranty conflict and price snapshot differences retained. 126 completed_with_gaps, 92 review_required, 33 pending. Porsche next; Ferrari residual pending. Prior batches require independent evidence provenance review before publication. No production changes.

## Porsche bounded checkpoint

Five families and 20 configurations supported by retrieved India OEM configurator. 45 unresolved fields; 131 completed_with_gaps, 92 review_required, 28 pending. Renault next; Ferrari residual pending. Prior evidence provenance review required. No production changes.

## Renault bounded checkpoint and Porsche correction

Renault four registered identities audited against actual indexed India OEM pages; 17 grade price observations and 36 unresolved fields. Duster hybrid catalogue listing retained within Duster scope; exact SKUs and individual brochures pending. Porsche 911 combined power labels corrected and drivetrain/top speed added from India configurator. 135 completed_with_gaps, 92 review_required, 24 pending. Rolls-Royce next; Ferrari residual pending. No production changes.

## Rolls-Royce bounded checkpoint

Four global OEM model identities reviewed; 36 India applicability gaps retained. No India price approval. 139 completed_with_gaps, 92 review_required, 20 pending. Škoda next; Ferrari residual pending. Separate Stage 2 registry and crosswalk created for Porsche, Renault and Rolls-Royce: 14 unique sources, 27 mappings, 13 models; generated mapping integrity checked. Legacy registry/crosswalk unchanged. Rights pending; prior Porsche/Renault evidence not independently reverified in this checkpoint. No production changes.


## 2026-11-30 Stage 2 checkpoint

158 completed_with_gaps, 92 review_required, 1 pending (Ferrari Amalfi Spider). Škoda, Volkswagen, Volvo Cars, Isuzu and Lotus bounded records closed after successful Stage 2 lineage CI on 9796225df77e06230c53068070ff08476068abb4 (run 46155392902); TypeScript and Pages also passed. Structural validation is not independent OEM factual or rights verification. Ferrari corporate Q2 2025 presentation lists Amalfi, not Spider; Spider-specific evidence remains unresolved. No production import approval.


## Owner-approved optional evidence policy (2026-11-30)
Optional fields unavailable after bounded review are `not_available`, never `not_supported` unless explicitly confirmed by OEM. Preserve conflicting observations as `conflicting_data`. Close bounded reviews as `completed_with_gaps`; defer optional enrichment until after launch. Model identity and market availability must not be inferred from missing evidence. Structural validation does not certify factual accuracy. Security, legal/source rights, production validation and explicit Firebase approval remain mandatory gates. No fabricated facts or production import.


## Stage 2 disposition closure (2026-11-30)
251/251 registered model dispositions closed with gaps. This is administrative closure, not factual certification. Kia/Toyota/MG prior records await independent verification. Ferrari Amalfi Spider identity and India availability not established: exclude from publication. Tata/Mahindra bounded identity sources registered; retail availability and variant details unresolved. Stage 3 must quarantine unsupported facts, verify publication eligibility and source rights. Production Firebase import remains prohibited pending mandatory gates. Final CI pending.


## Stage 3 dry-run checkpoint (2026-11-30)
251 unique normalized inventory identities; all quarantined pending independent identity/fact verification and publication rights. Optional fields null/not_available; original research observations retained. Dry-run only, zero publishable records, no Firebase writes. Stage 2 lineage CI passed; Stage 3 validator CI pending. Next: verify provenance and rights, promote only eligible records, validate import contract.


## Stage 3 eligibility checkpoint
Stage 2 and Stage 3 CI passed at 90943a6. Reviewed repository registries: 53 Stage 2 entries and 23 central entries, zero approved factual-publication sources. No independent OEM fact verification established in this checkpoint; 251 quarantined, zero promoted. Existing catalogue schema and Firestore API reviewed; offline import plan contains zero documents across six catalogue collections. New import contract CI pending. No Firebase writes. Source factual-use approval and verified identity remain mandatory before promotion.


## Stage 3 source review checkpoint
Import contract CI passed at 537ff24. Independently observed Fronx and Venue OEM product identities; NEXA terms do not establish commercial reuse permission, Hyundai terms restrict use and copying. Both remain quarantined pending legal eligibility; no other sources independently reviewed in this checkpoint. Added isolated populated synthetic catalogue test and negative pending-source test; CI pending. Zero production documents or Firebase writes.


## Stage 3 alternative source checkpoint
All four CI workflows passed at ce0b33d. Wikidata structured data CC0 verified; three global identity matches (Venue, i20, Fronx) recorded, not current India availability. NHTSA vPIC US scope, OGD India dataset-specific review pending, VAHAN authorization constraints, existing provider contract unverified. Zero promotions; 251 quarantined. No Firebase writes. See stage3-alternative-sources-2026-11-30.json.


## Wikidata ingestion checkpoint
Bounded cached Action API adapter implemented. Live execution environment DNS resolution failed; zero new matched identities, 251 queued, no availability inferred. OGD catalogue search found aggregate vehicle registration reports, not suitable model-level evidence. Adapter execution and tests pending. No Firebase writes.

## Stage 3 research integration checkpoint — 2026-11-30

Workflow run 46361863460, artifact 15351186940: 251 normalized research identities, 79 matched, 10 ambiguous, 162 unmatched. Integrated global Wikidata identity references in dry-run catalogue (commit 54376614e2b8e0867508eb1304a1d8051dc3729c). All 251 remain quarantined; zero production approvals or writes. Existing alternative-source policy permits Wikidata structured identity references only; other sources remain restricted or unverified. No further OEM checks. Stage 4 development may proceed against safe local data contracts and unknown-value states, without public promotion. Stage 3 production gate remains open.

## Stage 4 development checkpoint — 2026-11-30

Branch stage4-website: search, unknown-aware filters, approved-only recommendation scoring, and up to three-car comparison implemented. Eight recommendation assertions added to CI. No eligible production records currently available; no research data promoted. No Firebase deployment. Main merge and public release remain gated on CI and local UI QA.

### Stage 4 feature checkpoint

Prior checkpoint 283ec7d passed TypeScript, Stage 2 lineage and Stage 3 dry-run CI (runs 46397616290, 46397616440, 46397616445). Added 20 tri-state feature filters and comparison fields, accessible selection state and 14 recommendation assertions. New CI and rendered browser QA remain pending; no production records promoted, no Firebase deployment.

### Stage 4 browser validation gate

Added isolated Chromium smoke workflow on stage4-website with Expo export, local HTTP server, mobile (390px) and desktop (1280px) checks, search and feature control interaction, empty catalogue and comparison state, page-error assertions and screenshots. No deployment. Latest feature CI lineage and dry run passed; TypeScript and browser smoke results must be verified before Stage 4 closure. Populated comparison rendering remains unverified because no eligible records exist. Stage 5 transition and main merge remain gated.

## Stage 5 parallel development checkpoint

Draft privacy, terms, source attribution and monetization notices; session-only opt-in controls and reset; deny-by-default provider gate; CI assertions added on stage5-privacy. Stage 4 browser QA remains open. Operator identity, legal review, persistent consent, actual provider integration and backend deletion remain launch gates. No deployment or OEM checks.

### Persistent consent checkpoint

Versioned browser-local consent storage, fail-closed decoding, revocation and storage failure feedback implemented. Draft privacy notice updated; persistence and malformed-storage tests added. Prior Stage 5 CI passed (46399300599). New CI and browser validation pending. Operator identity, legal review, backend rights requests and provider approval remain launch gates. No deployment.

### Stage 5 browser consent and Stage 6 preparation

Added reload/revocation browser assertions and legal launch gate document. Stage 6 architecture proposal documents versioned approved snapshots, deny-by-default rules, inactive import and rollback. No provisioning, deployment or production writes. Stage 4 locator-fix TypeScript and lineage/dry-run CI passed; browser screenshots and latest Stage 5 CI remain pending.

### Stage 6 local implementation checkpoint

Separate stage6-firebase-local branch: proposed rules and demo-project emulator configuration (production rules unchanged), anonymous/authenticated boundary tests, offline import and rollback planner and unit tests, local-only CI. Planner cannot activate or write production. Full normalized schema and source approval verification remain gates; no production eligible records. Stage 4/5 browser QA remains open. No OEM checks or deployment.

### Stage 6 normalized validation checkpoint

Reuses normalized catalogue validator with actual source registry, requires published lineage, exact collection structure and safety variant/model consistency; emits offline checksum and no activation. Rollback validates current version and integer target count. Browser selected-state test identifiers added across branches after repeated assertion failures. CI pending; production rules unchanged. No OEM checks or deployment.

### E2E checkpoint

Stage 4 Chromium smoke passed (46400321882). Stage 6 integrated local validation passed (46400442054). Stage 5 consent browser fix awaits CI. Stage 7 isolated synthetic fixture matrix implemented on stage7-e2e; production data unchanged. Chromium, Firefox and WebKit results pending. No deployment.

### Stage 7/8 checkpoint

Consent browser CI 46400973536 and emulator retest 46400957961 passed. Stage 7 synthetic build passed; browser execution pending. Accessibility and offline smoke assertions added. Stage 8 checklist prepared. No deployment.

### Release readiness assessment

NO GO for production. Stage 7 run 46401495323 still running; screenshots pending. Readiness report at docs/RELEASE_READINESS_REPORT.md. Verified Stage 4–6 local gates retained. No deployment.

Verified follow-up: populated cross-browser baseline run 46401170819 passed; artifact 15368859335 contains all six screenshots. Enhanced accessibility/offline run 46401495323 remains pending. NO GO decision unchanged.

### Verified enhanced local QA — 2026-11-30

Run 46401495323 completed successfully, including populated cross-browser tests, accessible control/focus and offline interaction assertions. Artifact 15370335872 retrieved; ZIP verified to contain six PNGs (Chromium, Firefox, WebKit at 390 and 1280 px). Implemented local smoke suite passes. Full accessibility conformance, live API failure handling, approved production data, legal/operator approval, actual snapshot integrity and atomic rollback, infrastructure approval and owner acceptance remain open. NO GO for production. No OEM checks, production writes, main merge or deployment.

### Local catalogue integration checkpoint

Injected read-only Firestore repository, bounded timeout/retry, active pointer consistency check, canonical snapshot checksum and emulator-only transactional rollback pointer implemented. Demo emulator tests cover empty/populated reads, transient and permanent errors, timeout, checksum rejection and stale rollback. CI pending. UI wiring and full schema validation remain open; rollback assumes immutable target snapshot. No production writes or deployment.

### Local UI integration checkpoint

Baseline repository/emulator CI 46402619447 passed. Opt-in loopback web loader and loading/error/retry states added; strict vehicle field validation and sealed rollback manifest checks added. Browser regression and emulator CI pending. Browser regression uses isolated static fixtures, not live emulator UI; dedicated browser/emulator integration still needed. Sealed manifest is not enforcement against privileged writers. No production deployment.

### Browser emulator checkpoint

CI 46403046987 and 46403047153 passed; static regression artifact 15371131924 retrieved. Local refresh and real browser/emulator tests for empty, populated, invalid pointer, retry and rollback refresh added; CI pending. Server immutability architecture documented, not deployed. Loading-state timing assertion remains pending. No OEM checks or production writes.

### Local publisher QA checkpoint

At commit 872ba37, normalized validation and offline planner tests passed in run 46403819440. Emulator publisher tests and live browser run 46403819357 are pending. No new screenshots available at inspection. Create-only publisher and overwrite rejection test are implemented but not yet verified. Production launch remains NO GO.

### Verified local publisher checkpoint

Run 46403819440 at 872ba37 passed all job steps, including repository, security rules, create-only publisher overwrite rejection and original row preservation. Extended live browser run 46403819357 reached browser/emulator execution after successful build and browser installation; artifacts pending at inspection. Production remains NO GO; privileged writer immutability, approved data and legal/infrastructure gates remain open.

### Final implemented local QA sign-off — 2026-11-30

At code commit 872ba377, live browser run 46403819357 and publisher run 46403819440 both succeeded. Chromium, Firefox and WebKit at 390/1280 px passed loading, empty, populated, invalid pointer, retry and rollback refresh assertions. Artifact 15371747350 contains all 18 expected PNGs; ZIP integrity and SHA-256 4ccb4121e03e8e8f180595572e073c25a6ac1c24f00590e511af7c0653f507a5 verified. Implemented local integration suite PASS. Production NO GO: zero approved production catalogue, legal and infrastructure approval, privileged writer immutability, full accessibility audit and production acceptance remain open. No OEM checks, production writes, main merge or deployment. Documentation-only checkpoint.

### Production catalogue preparation

Existing inventory reconciled: 35 brands, 251 models, 535 candidates; Wikidata 79 matched, 10 ambiguous, 162 unmatched; 3263 unknown fields retained as null. All 251 models quarantined. Separate empty normalized production candidate and preparation report created; offline validation CI added, result pending. No source rights promoted, no OEM checks or deployment. Production NO GO.

### Alternative dataset discovery

CI 46404651622 failed on missing CSV approval value; null-safe fix pushed, rerun pending. GODL India licence and dataset-specific terms reviewed; registration aggregates and third-party datasets identified but no eligible variant records retrieved. See alternative-dataset-discovery-2026-11-30.json. Candidate remains empty, no OEM audits or production writes.

### Alternative source eligibility checkpoint

Fixed preparation CI 46404828224 passed. TCO card declares CC0 facts and CC-BY compilation but also non-commercial research notice; upstream CarDekho/CarWale provenance requires clarification. Parquet tree/viewer inaccessible. OGD Karnataka catalogue describes aggregate registration counts, not variant specs; portal sandbox/maintenance notice observed. No records retrieved or promoted, mappings pending. See tco-ogd-eligibility-2026-11-30.json. Production NO GO.

### Isolated alternative research workflow

Read-only CI added for free public TCO dataset metadata/file listing and OGD catalogue discovery. Existing rights holds prevent raw downloads; report includes existing identity counts and per-field null coverage, not new mappings. No eligible resource yet established. CI result pending. No OEM audits, paid APIs, production writes or deployment.

### Verified alternative metadata execution

Run 46405612717 passed; artifact 15371084291 inspected. TCO public metadata and eight car Parquet file entries retrieved, revision c52432a; declared CC-BY-4.0, upstream rights hold remains. OGD returned HTTP 503; bounded retry added, rerun pending. No raw records or new mappings, all 251 models quarantined, 3263 null fields retained. Production NO GO.

### Independent database identity integration

Pinned VehiclesDB v2026.11.16 actual JSON retrieved (16442 models); exact car identity matching across 251 inventory rows: {"unmatched":142,"matched":109}. CC BY attribution retained; India specifications and availability null, all quarantined. Vehicle Makes & Models README confirms Autoevolution upstream and ODbL; India coverage and rights unresolved. Separate research source registry created; production unchanged. Offline CI validation not yet run.

### Combined identity mapping

251 inventory rows reconciled: 57 both, 22 Wikidata only, 52 VehiclesDB only, 120 neither; 131 unique matches. Cross-source entity equivalence not independently verified. Collision report: {"wikidata":[],"vehiclesdb":[]}. India fields null, all quarantined. Reproducible offline validator and CI added; execution pending. No production changes.

### Normalization candidate checkpoint

Combined CI 46406674494 passed. All 120 unmatched rows analyzed against pinned VehiclesDB; candidate counts {"unmatched":112,"candidate":8}. Alias hypothesis is not verified equivalence; no promotion, exact coverage remains 131/251. Candidate report stored; independent candidate CI pending. No production changes.

### Manufacturer relationship evidence and normalization CI

Wikidata Q963718 (CC0 structured facts) and independent CCI/PIB 2019-11-26 corroborate Maruti Suzuki subsidiary relationship. This supports candidate discovery, not identity or variant equivalence. Registry and deterministic validator added; 120 rows / 8 candidates / 112 unmatched expected, exact coverage 131/251 unchanged. CI pending; validator checks stored candidates, not exhaustive regeneration from upstream. No production changes.

### Exhaustive identity regeneration

Alias CI 46407680280 passed. Actual pinned upstream retrieval and exhaustive regeneration matched all 120 stored rows exactly; 8 candidates, 112 unmatched. Brand gaps recorded in identity-regeneration-report.json. Git blob checksum verification and independent regeneration CI implemented; execution pending. Exact coverage 131/251 unchanged; no production changes.

### Extended name candidate research

Regeneration CI 46408212805 passed including checksum step. All 112 remaining rows scanned against pinned CC BY VehiclesDB with explicit manufacturer-name hypotheses; {"analyzed":112,"newCandidates":8,"remaining":104,"exact":131,"allCandidates":16}. No alias equivalence or India variants approved. New independent source retrieval and independent validation pending. No production changes.

### India variant source priority

Extended candidate reproducibility validator and CI added; execution pending. New discovery: MotorKhoj, Auto+ sample, Apex DB; India applicability or explicit redistribution rights remain unresolved. TCO remains on hold. Zero eligible records retrieved, zero approved. Stop further global-only identity expansion in favor of India variant rights and provenance. No production changes.

### India variant licence review

Extended candidates CI 46408894216 passed. Auto+ public five-row sample declares Apache-2.0, but field source URLs absent from viewer and file tree inaccessible in this review. MotorKhoj privacy policy does not grant catalogue redistribution; source register retrieval failed. Apex licence expressly restricts customer-facing embedding and redistribution absent enterprise unlock; India-specific coverage not established. Research registry records review URLs and holds. Zero eligible records retrieved or approved; no production changes.

### Government variant source review

Auto+ public metadata web retrieval inaccessible. BEE and FAME regulatory context, VAHAN registration filters and OGD catalogue reviewed; no eligible model-level specifications retrieved. Source review JSON, unsent permission drafts and structural validator added. Validator execution pending. Zero approved records or production writes.

### Certification research

Isolated Auto+ metadata retry and structural validation workflow added. ARAI/NAB certification services reviewed; public bulk variant records and reuse grant not established. Bharat NCAP actual rating lists and model fact sheets identified; all-rights-reserved disclaimer and visual identity guidelines require separate factual reuse review. PM E-DRIVE categories do not cover general private passenger EVs. Zero eligible records imported. Permission drafts unsent; CI result pending.

### Auto+ metadata and safety applicability

CI 46409464533 passed; downloaded artifact 15372364358 SHA256 verified. Metadata and pinned tree retrieved; Apache-2.0 declared, sample blob identified, file contents and field provenance not verified. Bharat NCAP factual score reuse remains on hold separately from branding; unsent CIRT draft and fail-closed synthetic applicability validator added, CI pending. Zero production imports.

### Pinned sample and offline safety gates

Safety CI 46410890837 failed on explicit null URL; fixed type-safe URL validation, date and duplicate applicability checks. Offline normalized validator now rejects safety rows without explicit variant applicability and approval. Pinned Auto+ README and JSONL checksum/schema inspection workflow added; results pending. Benchmark data not approved; no production writes or emails.
