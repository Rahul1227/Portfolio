# Content review and evidence boundaries

Prepared from the parent workspace's `information.md` on 3 December 2026. This file is an internal implementation note, not a public asset or a case-study page. Do not place this file or the parent evidence directories in `public/`.

## Public content choices

- Eleven canonical project records: Aarambh, TrackMyVehicle, HealthBridge, TokenMaster, SahayBot, ScoreResume / ResumeIE, Drishya, ResearchBuddy, BookLens, RankProp, and Food Panda. Cross-category tags point to the same case study. The homepage lists every published record once under its primary category.
- Short profile, university education, technical skill groups, and three professional engagements are based on the consolidated source document.
- IIT Roorkee CGPA omitted because supplied versions disagree. KIIT 9.63/10 is supported by the reviewed transcript.
- Timechain is described as the 2024 Summer of Code program. Rookie Phase completion and Coding Phase qualification are stated; completion of the entire coding phase is not inferred.
- Nethermind and EPAM use certificate-supported month ranges and explicit internship wording. No current-employment or availability claim is inferred.
- No public phone number, personal application identifiers, addresses, financial/medical declarations, or third-party contact details are included.

## Project evidence

The case studies synthesize documented project behavior and technical implications. They do not represent a new repository audit or independent performance validation. Architecture nodes are documented component summaries, not a claim of a verified detailed production deployment topology.

| Project | Consolidated source IDs | Caveats preserved |
| --- | --- | --- |
| Aarambh | S18, S19, S28, S34 | No production payment volume or uptime claim; payment/registration separation is documented. |
| TrackMyVehicle | S02, S16, S18, S19, S28 | Rule-based event handling is not called ML; no fleet-scale or safety guarantee. |
| HealthBridge | S15, S21, S22, S26, S27, S29, S30, S32, S33 | Testnets only; no clinical deployment, compliance certification, verified security audit, or ZK implementation. |
| TokenMaster | S15, S26, S27, S29, S30, S32, S33 | Sepolia testnet; omit coverage/success/uptime percentages without reports. |
| SahayBot | S02, S16, S18, S19, S28 | Limited configured scheme collection; chatbot languages do not imply Rahul's spoken-language proficiency. |
| ScoreResume | S15, S17, S26, S30, S31 | One extraction project record; no separately counted ResumeIE, validated ranking, or hiring-fairness claim. |
| Drishya | S23, S29, S34 | Year range avoids disputed start month; no performance improvement percentages without reproducible measurement. |
| ResearchBuddy | S15, S17, S18, S19, S26, S30, S31; current repository | Current README, `core/pipeline.py`, and `requirements.txt` inspected on 4 December 2026: six stages using LangChain, Mistral/NVIDIA NIM, Tavily, BeautifulSoup, and Streamlit. Do not merge the earlier Gemini variant into this implementation. Model-generated critique is not independent factual verification. |
| BookLens | S17, S31 | Four recommendation strategies and an ECLAT/TF-IDF ensemble; no unverified runtime advantage, production deployment, or invented repository link. |
| RankProp | S17, S31 | Preserve the finding that tabular features outperformed multimodal fusion. Omit headline evaluation metrics without a documented split and reproducible report. No repository link supplied. |
| Food Panda | S23 | Personal application, not employment or affiliation with the company. Omit unsupported conversion, uptime, and loading-time improvements. |

ResearchBuddy implementation references: [README](https://github.com/Rahul1227/ResearchBuddy/blob/main/README.md), [pipeline](https://github.com/Rahul1227/ResearchBuddy/blob/main/core/pipeline.py), [dependencies](https://github.com/Rahul1227/ResearchBuddy/blob/main/requirements.txt).

The project `role` values describe contribution scope, not employment titles. Descriptions of design decisions explain the implications of documented features and avoid asserting undocumented experiments or guarantees.

## Excluded or deferred

- ScoreResume/ResumeIE: matching descriptions are grouped as one project; relationship requires confirmation before creating another route.
- Smart Hiring Assistant: supplied description is proposed work, not a completed implementation.
- Research section contains interests, not claimed publications or an invented thesis. Third-party GAIED paper and Manuel Gomez Rodriguez's research statement are excluded from personal research achievements.
- Scholarship/fee-waiver documents are not used as evidence of a confirmed award.

## Résumé mapping to verify before public deployment

The configuration expects these curated public filenames. Originals are not modified by this content task:

| Public file | Existing candidate source |
| --- | --- |
| `rahul-yadav-software-engineering.pdf` | `Resume/New Resumes/Rahul_s_SDE Resume.pdf` |
| `rahul-yadav-full-stack.pdf` | `Resume/Rahul_s_FullStack_MERN_ Updated.pdf` |
| `rahul-yadav-blockchain.pdf` | `Resume/New Resumes/Rahul's Blockchain + AI.pdf` |
| `rahul-yadav-ai-ml.pdf` | `Resume/New Resumes/Rahul_s_Ai_resume.pdf` |

Rahul should confirm final versions, public phone/address choices within PDFs, disputed grades/dates/metrics, and any desired content revisions before public release. Website content is deliberately more conservative than the unmodified source PDFs.

## Outstanding external checks

Repository and demo destinations were extracted from supplied documents. This content preparation did not confirm their current HTTP availability or inspect their implementation. A deployment audit should review destination availability and remove or correct inactive external demos. Videos and screenshots are not invented; the site may use clearly abstract project illustrations until genuine captures are supplied.
