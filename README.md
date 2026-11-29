# Cyber Academy V9
Expo Android prototype: 60 populated introductory lessons. Content is condensed or reconstructed, not the complete original curriculum. Lessons 51-60 include synthetic Python exercises verified on the build host, not Android. No APK or Android runtime verification.

Run npm install then npx expo start on a supported development machine. Configure EAS for standalone Android builds.

V10: local favorites, per-lesson notes, favorites filter and storage error message. Static syntax and curriculum validation only; Android runtime not tested.

V11: adds offline IPv4, MAC, ARP, gateway, DORA, DHCP pool, DNS resolution and TTL teaching widgets. Pool calculator intentionally supports a single /24 only. Lesson text remains preliminary; Android runtime not tested.

V12: Added ten offline educational StudyLab simulations. JSX syntax and nine logic assertions checked; Android runtime not tested.

V13: 12 offline web security scenario panels; data tests passed. Android runtime not tested.

V14: ten offline infrastructure scenario panels, lessons 41-50. Data and logic tests only; no Android runtime verification.

V15: Offline forensic and incident response scenario widgets for lessons 51–60. Synthetic data only. Android runtime not tested.

V16: Added five reconstructed professional labs P01-P05, separate catalog and progress. Android runtime not tested.

V17: Added reconstructed P06-P15 local ethical security exercises; data validated, Android and Termux runtime not tested.

V18: P16-P25 defensive local Python models, tested with Python on development host; Android/Termux not tested.

V19: P26-P35 defensive and forensic training; ten Python examples executed locally. Android runtime not tested.

V20: P36-P40 added; 5 Python examples executed; 100 entries, 287 questions validated. Android runtime and APK not tested.

V21: Added two supplementary pages to each of lessons 1-9; corrected professional catalog count. Android runtime not tested.

V22: Added 18 Linux study pages and 9 quiz questions to lessons 10-18. Android runtime not tested.

V23: Expanded lessons 19-30 with 24 pages and 12 questions. Python examples passed on development host; Android not tested.

V24: Expanded lessons 31-40 with 20 pages and 10 quiz items. Ten Python examples executed successfully in development environment. Android not tested.

V25: Expanded lessons 41-50 with 20 pages, 10 local Python examples and 10 quiz questions. Examples executed on development Python, not Android.

V26: Expanded lessons 51-60 with 20 pages, 10 tested Python examples and 10 quiz questions. Android runtime not tested.

V27: refreshed header, progress cards, search result count and empty state, reading progress, larger buttons and storage error feedback. Font remains system default; Android runtime not tested.

V28: reading size toggle, page index, selectable prose and light status bar. Alexandria dependency lookup blocked by DNS; no font bundled. Android runtime not tested.

V29: shared scenario component for 20 infrastructure/forensic labs, exploration progress and reset, improved HTTP flow diagram for 12 web labs. Android runtime not tested.

V30: version 0.1.30, Android versionCode 30; npm test validates curriculum and build profiles. Install dependencies with npm install, authenticate with eas login, then npm run build:preview. EAS project linking may be required. No build performed.

## V31 build handoff
Registry DNS failed in the current environment (EAI_AGAIN). No dependencies installed and no APK built. On a network-enabled computer run npm install, npm test, npx expo-doctor, npx eas-cli@latest login, npx eas-cli@latest build:configure, then npx eas-cli@latest build --platform android --profile preview. Alternatively use the included manual GitHub Actions workflow after linking the Expo project and configuring Android credentials interactively; add EXPO_TOKEN as a repository secret, never commit it. Workflow not executed here.

## V32 checkpoint
Expanded draft pages P01–P10, retaining V31 pages and original quiz questions. P01–P04 reconstructed from available summaries; P05–P10 condensed from conversation. Not a verbatim transfer; full scripts, diagrams and interactive labs remain pending. Original professional curriculum preserved in professional-v31-backup.json.

V33: Additional explanations, flow pages, verification commands and 10 questions for P01-P10. Not a verbatim full transcript; Android runtime untested.

V34: Added ten offline professional simulations with colored flow diagrams and temporary homework checklists. Corrected P01 shell quoting. Data checks passed; JSX and Android runtime not tested. Full original lesson transcription remains incomplete.

## V35
Persistent per-training homework using AsyncStorage; simulation reset no longer clears homework. Read/write errors shown. Android runtime not tested.

V36: Added standalone P05 correlation example and P06 scope policy/checker, embedded in lesson pages. Python examples tested locally; Android runtime not tested.

V37: P09 local HTTP server and four response checks; P10 weak/secure hash examples and audit commands. Five new pages. Android runtime and Bandit audit not verified.

V38: Added five practical pages and local-only P07/P08/P09 collectors and P10 reporting. Seven unit tests use mocked network connections; no live Android or HTTP test. Run from lab-examples: python -m unittest test_p38 -v (requests required).

V39: Added P01 inventory and P02 loopback training service, embedded in lesson pages. P02 dashboard still pending. Tests use Flask test client and mocked inventory; no Android runtime test.

V40: P02 local CLI controller and five mocked unit tests. Not the full web dashboard. Flask and Android runtime not tested.

V41: P02 local browser dashboard, five policy assertions passed; live Flask services and Android not tested.

## V42
P03: offline SQLite booking model and ten passing unit tests. No HTTP authentication or Android runtime verification.

V43: P03 local standard-library HTTP API and direct handler test (12 assertions). In-memory data, no live HTTP test or Android build.

V44: P23-P26 expanded exams (50 questions replacing 8; legacy quizzes retained as data). Full lessons and simulations not yet integrated.

## V45
Expanded reconstructed quizzes P11, P12, P17, P18 (50 questions replacing 8). Titles aligned; old pages retained in professional-v44-backup.json, not active for these four units pending full rewrite. Other P11-P22 units unchanged. Android runtime not tested.

## V46
Expanded P13-P16 and P19-P22 to 10 reconstructed review questions each. Prior content retained in professional-v45-backup.json. Full lesson integration and Android runtime testing pending.

V47: P27-P30 rewritten, 40 new questions replacing 8, four local Python examples, eight unit tests. Android not built.

V48: P31-P34 expanded with 40 replacement questions and four synthetic local examples; eight unit tests. No live forensic acquisition or Android build.

## V49
Expanded P35-P40 to ten review questions each; retained previous practical pages. Data validation only; Android runtime not tested.

V50: Added 30 local interactive policy/checklist simulations to ProLab (P11-P40), using existing homework storage. These are simplified educational gates, not actual network or Python execution. Android runtime not tested.

## V51
P11-P14: four local Python labs, twelve additional lesson pages, nine unit tests. No Android runtime verification.

## V52
P15-P18: four standalone Python labs, twelve additional pages, eleven unit tests. Synthetic HTTP metadata only; no live interception or Android runtime test.

## V53
P19-P22: four standalone Python examples, twelve lesson pages, fifteen unit tests. No live HTTP, file storage, or Android runtime test.

## V54
P23-P26: four standalone Python labs, twelve lesson pages, eleven unit tests. No live outbound HTTP, process sandbox, real authentication or Android runtime verification.

## V55
P27-P30: expanded local Python labs and twelve pages; ten unit tests. Synthetic data only. Android runtime not tested.

## V56
P31-P34: four standalone Python labs, twelve pages, eleven passing unit tests. Synthetic snapshots only; no live memory acquisition or Android runtime verification.

## V57
P35-P38: four standalone policy labs, twelve pages, eleven passing unit tests. Synthetic policy review only; no live RouterOS, container, cloud or Android testing.

## V58
P39-P40: two standalone Python labs, six additional pages, ten unit tests. Synthetic policy and manual evidence review only. Android runtime not tested.

V59: audit, lesson 1 page index fix, quiz option keys, Flask requirements and handoff. 127 passing tests; one import error (Flask unavailable). Android untested.

V60: explicit quiz submission, delayed feedback, local best score and attempt count. See HANDOFF.md for pending Android checks.

## V61
Added nine supplementary network explanation pages (lessons 1-9), with text diagrams. Existing quizzes and labs retained. No Android build or Codespaces changes.

V62: added nine Linux/Termux/Bash/Python practice pages (lessons 10-18), preserving existing quizzes and simulations. Android runtime and Termux-specific commands remain untested. Codespaces deferred.

V63: appended 12 security foundation pages (19-30); nine Python examples executed successfully. DNS and local Nmap commands not executed. Android runtime, Codespaces and Expo deferred.

V64: ten supplementary defensive web security pages (31-40), all ten standalone Python examples executed successfully. Existing quizzes and simulations retained. No live HTTP interception, Android runtime, Codespaces or Expo build.

V65: added ten infrastructure security practice pages (41-50). All ten standalone Python examples executed successfully. Synthetic data and policy checks only; no real router, VPN, Docker or cloud configuration. Android, Codespaces and Expo deferred.

V66: added ten supplementary pages for lessons 51-60; all ten standalone Python examples passed. All 60 basic lessons now have supplementary pages from V61-V66. Examples use synthetic data, not actual forensic acquisition or security certification. Android runtime, Codespaces and Expo remain deferred.

## V67
Final exams: first existing question per unit, 60 basic and 40 professional; results by blocks of ten, missed units and ten self-assessment skills. Final exam state is temporary; no Android runtime test. Run node test-final.cjs.

## V68
Random question per unit, stable during attempt; separate local final exam histories (latest 50 each), best score within retained history, missed units. Runtime AsyncStorage and Android QA pending. No Codespaces or Expo build performed.

## V69
Student dashboard: completion, attempted units, mean best quiz scores, next incomplete unit and review links based on lesson results and latest final exam. Theoretical indicators only. Android runtime and persistence integration remain untested. Codespaces/Expo deferred.

V70: dashboard reads existing professional homework records, shows separate self-reported task progress and nine derived milestones. No Android runtime test.

## V71
Offline searchable library: 60 entries (35 terms, 15 commands, 10 tools), linked to basic lessons. Native screen added; Android runtime and JSX validation pending. Commands are reference examples, not automatically executed.

## V72
Added searchable offline lab center: 94 existing lab entries, including 40 professional labs. Direct navigation opens the original lesson page. Ten index assertions and 41 prior assertions passed; Android navigation not tested. No Codespaces or Expo build performed.

## V73
Offline code center indexes 330 existing page examples (190 Python, 100 terminal, 40 other; heuristic classification). Long-press native text selection for copying; no automatic execution. Ten new assertions passed, 61 cumulative V68-V73 assertions. Android UI and native copy/navigation remain untested.

V74: Local resume, manual review list, review recommendations and daily unique unit visits. Quiz answers are not resumed. Native persistence/navigation untested.

V75: Added Notebook.js and notebook.js, cross-track search, note editing and favorites. Existing storage keys retained. 11 new assertions passed; Android UI and persistence not tested. Empty saved note removes it.

V76: persistent reading size; local plaintext JSON backup/restore of 49 allowlisted storage keys. Restore merges supplied keys, not a full reset. Android persistence and storage failure recovery require device testing.


## V77
Home navigation grouped into learning and student sections, two-column tiles, resume before catalog. Existing actions retained. Android layout not tested.

V78: audited 618 quiz entries; replaced three repeated questions within units 21, 44 and 106 using existing lesson content. Balanced correct option positions separately by track and option count. Existing correct answer text preserved for all other questions. Cross-unit reinforcement questions retained; semantic accuracy of every answer not independently verified. Historical scores retained; Android runtime untested. See quiz-audit-v78.json and test-v78.cjs.

V79: added cross-reference and curriculum order checks, content-audit-v79.json, and consolidated handoff checklist. No educational content rewritten; scientific review, Android runtime, Codespaces and Expo deferred.

## V80
Targeted quiz review: 41 updated questions in lessons 41-60. See HANDOFF.md for remaining release checks.

## V80 Android preparation
Alexandria regular and bold fonts are bundled locally through `@expo-google-fonts/alexandria`. All application `Text` and `TextInput` components use the bundled font by default; explicit monospace code panels remain LTR. This keeps the font available offline. Run `npm test`, `npx expo-doctor`, and `npx expo export --platform android` before an EAS preview build.
