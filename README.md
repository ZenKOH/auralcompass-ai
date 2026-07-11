# AuralCompass AI

**AuralCompass AI is a personal auditory-response laboratory.** It runs safe, blinded N-of-1 sound experiments to learn whether binaural audio, matched control audio or an ambient soundscape is associated with better relaxation or therapy readiness for an individual.

The product is intentionally different from a binaural-beat catalogue. It does not assume that a named frequency produces a universal mental state. A valid result may be that binaural audio helps, that ordinary audio works just as well, or that no condition has a clear advantage.

> Status: `v0.1.0` research MVP. General wellness only; not a medical device or substitute for professional care.

## What works now

- Installable, responsive phone-first web app
- Deterministic stereo Web Audio engine
- 10 Hz and 6 Hz binaural protocols
- Matched stereo-tone and ambient controls
- Balanced condition allocation for each goal
- Blinding until all four conditions are represented
- Pre/post relaxation and therapy-readiness ratings
- Personal evidence summary after repeated observations
- Local-first browser storage, JSON export and deletion
- Stereo channel test, conservative gain and explicit safety gate
- Versioned protocols and reproducible session records
- Automated linting, type checking, unit tests and production build

## Product boundary

AuralCompass supports general-wellness routines and research. The MVP does **not** claim to diagnose, treat or prevent anxiety, pain, insomnia, cognitive impairment or a neurological condition. It does not claim to improve motor recovery.

Rhythmic auditory stimulation for movement and neurologic music therapy are distinct interventions and are not represented as binaural-beat effects.

## Run locally

Requirements: Node.js 22 or later.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Use stereo headphones for channel calibration and audio sessions.

Run the complete verification suite:

```bash
npm run check
```

## How an experiment works

1. Select relaxation or therapy readiness.
2. Record a pre-session rating.
3. Verify left/right headphone channels and a comfortable level.
4. Listen to an undisclosed condition.
5. Record the post-session outcome, helpfulness and any discomfort.
6. Repeat until each condition is represented.
7. Review the revealed within-person comparison.

Allocation is balanced independently by goal. This is not yet a formal clinical randomisation system; see the research protocol before using it in a study.

## Repository map

```text
app/                 Next.js routes, PWA manifest and visual system
components/          Product workflow and service-worker registration
lib/                 Audio, allocation, storage, statistics and safety logic
tests/               Unit tests for protocol and inference invariants
docs/                Product, architecture, safety and research decisions
.github/              CI, issue templates and contribution workflow
public/               Icon and service worker
```

## Evidence position

The binaural phenomenon is real, but beneficial effects are conditional and the evidence is heterogeneous.

- A 2019 meta-analysis reported a medium pooled effect across cognition, anxiety and pain, but combined heterogeneous studies: [Garcia-Argibay et al.](https://link.springer.com/article/10.1007/s00426-018-1066-8)
- A 2023 systematic review found five EEG studies supporting entrainment, eight contradicting it and one with mixed findings: [Ingendoh et al.](https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0286023)
- A 2024 pain review rated much of the evidence low or very low certainty: [Shamsi et al.](https://link.springer.com/article/10.1186/s12906-024-04339-y)
- A 2023 home study found poorer fluid-intelligence performance under 5 Hz and 15 Hz binaural conditions: [Klichowski et al.](https://www.nature.com/articles/s41598-023-38313-4)

See [docs/RESEARCH_PROTOCOL.md](docs/RESEARCH_PROTOCOL.md) for the validation design.

## Documentation

- [Product requirements](docs/PRD.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [Safety and claims](docs/SAFETY_AND_CLAIMS.md)
- [Research protocol](docs/RESEARCH_PROTOCOL.md)
- [Delivery roadmap](docs/ROADMAP.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)

## Ownership

Copyright © 2026 Zen KOH. All rights reserved. No licence is granted for copying, distribution or commercial use unless stated in writing.
