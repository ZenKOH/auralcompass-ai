# Delivery roadmap

## Definition of completion

AuralCompass is not “complete” when an audio player works. Completion means a released product has reproducible stimulation, verified safety controls, interpretable outcomes, validated claims, secure data operations and a sustainable maintenance process.

## Phase 0 — product foundation

Status: **complete in v0.1.0**

- [x] Evidence-led product boundary
- [x] Product requirements and architecture
- [x] Versioned protocol schema
- [x] GitHub quality and issue templates
- [x] Safety and claims policy

## Phase 1 — research MVP

Status: **implementation complete; device validation pending**

- [x] Phone-first installable web experience
- [x] Deterministic stereo audio engine
- [x] Left/right calibration
- [x] Two binaural and two control conditions
- [x] Balanced condition selection by goal
- [x] Pre/post measures and discomfort capture
- [x] Blinded evidence dashboard
- [x] Local export and deletion
- [x] Automated CI
- [ ] Safari, Chrome and Android device matrix
- [ ] Offline spectral verification of every protocol
- [ ] Accessibility audit with VoiceOver and TalkBack
- [ ] Supervised usability test

Exit gate: audio fidelity, blinding and core usability accepted.

## Phase 2 — native iOS and personalisation

- SwiftUI application and AVAudioEngine implementation
- shared protocol conformance test vectors
- HealthKit integration with granular permission
- contextual feature capture
- transparent baseline personalisation model
- encrypted account and sync service if justified
- TestFlight release and feedback programme

Exit gate: native audio parity, privacy review and prospective algorithm evaluation.

## Phase 3 — Android and research platform

- Kotlin/Compose app
- Health Connect integration
- Auditory Intervention Trial OS
- protocol authoring and locked versions
- participant enrolment, consent, randomisation and audit logs
- researcher export and data dictionary
- multi-site access controls

Exit gate: research governance, security testing and site acceptance.

## Phase 4 — formal validation

- preregistered feasibility trial
- active controls and blinding assessment
- one primary endpoint
- independent statistical analysis
- publication and transparent null results
- regulatory classification review in launch jurisdictions

Exit gate: claims authorised by evidence and regulatory strategy.

## Phase 5 — production launch

- app-store releases
- production monitoring without behavioural advertising
- incident and vulnerability response
- support, deletion and retention service levels
- post-market evidence plan
- annual claims and protocol review

## GitHub milestone structure

1. `M0 Foundation` — repository, documentation and CI
2. `M1 Research MVP` — browser product and protocol fidelity
3. `M2 iOS Alpha` — native audio and HealthKit
4. `M3 Field Study` — consented personalisation trial
5. `M4 Research OS` — clinical/research operations
6. `M5 Validated Launch` — authorised claims and production release

Every issue must belong to a milestone, state an observable outcome and identify safety, evidence and privacy implications.
