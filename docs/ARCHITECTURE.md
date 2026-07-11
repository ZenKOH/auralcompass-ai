# Architecture

## Current architecture

```mermaid
flowchart TD
    UI["Phone-first PWA"] --> EXP["Experiment engine"]
    EXP --> AUDIO["Deterministic Web Audio"]
    EXP --> DATA["Local session store"]
    DATA --> STATS["Personal evidence analysis"]
    STATS --> UI
    DATA --> EXPORT["User-controlled JSON export"]
```

V0.1 is deliberately local-first. It has no account, analytics SDK, advertising identifier or remote health-data store.

## Audio graph

For a binaural protocol with carrier (f_c) and beat difference (f_b):

\[
f_L = f_c - \frac{f_b}{2}, \qquad f_R = f_c + \frac{f_b}{2}
\]

The two oscillators are sent to separate channels through a channel merger. Filtered stereo noise is added as a masker. A master gain performs a three-second ramp and is capped in software. This cap cannot determine acoustic dB because device output, headphone sensitivity and operating-system volume remain external variables.

## Data model

Each `SessionRecord` contains:

- non-identifying session ID;
- start and completion timestamps;
- goal;
- concealed condition ID;
- protocol version;
- planned and listened duration;
- pre and post ratings;
- subjective helpfulness;
- discomfort flag;
- optional context note.

The optional note must not be used for names, diagnoses or personal health information in the MVP.

## Inference

Outcome direction is normalised:

- relaxation improvement = pre-tension − post-tension;
- readiness improvement = post-readiness − pre-readiness.

Condition means and standard errors are descriptive. The product does not present a p-value, probability of treatment success or clinical effect. The simple interpretation threshold is a product hypothesis pending validation.

## Native migration

The next architecture stage will use:

- SwiftUI and AVAudioEngine for iOS;
- Kotlin/Compose and Oboe or AudioTrack for Android;
- a shared protocol schema, allocation rules and test vectors;
- HealthKit and Health Connect only with granular consent;
- a consented research backend separate from the consumer identity service.

The audio implementation will be native, but protocol definitions and session records will remain platform-neutral.

## Future services

1. Authentication and consent
2. Encrypted synchronisation
3. Research protocol authoring
4. Participant enrolment and study randomisation
5. Wearable ingestion and data-quality scoring
6. Hierarchical personalisation model
7. Clinician/research dashboard
8. Auditable export and deletion services

No generative model will directly control raw stimulation parameters without deterministic constraints, versioning and validation.
