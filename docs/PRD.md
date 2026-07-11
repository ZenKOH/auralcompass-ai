# Product requirements document

## 1. Product thesis

The unresolved scientific question is not whether the binaural auditory illusion exists. It is whether a specific audio protocol produces a useful, repeatable effect for a specific person and context beyond matched audio and expectancy.

AuralCompass converts that uncertainty into a product: repeated, controlled personal experiments with honest interpretation.

## 2. Initial users

### Primary

Adults who want to test sound as support for:

- short-term relaxation; or
- readiness before exercise, therapy or rehabilitation activity.

### Secondary

- therapists evaluating non-clinical preparation routines;
- researchers designing auditory-intervention feasibility studies;
- rehabilitation organisations studying engagement and adherence.

The public MVP is not designed for unsupervised paediatric use or for people seeking treatment of a diagnosed condition.

## 3. Jobs to be done

1. Help me use sound safely without exaggerated claims.
2. Tell me whether binaural audio adds value beyond ordinary audio for me.
3. Preserve the parameters and context of each session.
4. Let me export or delete my data.
5. Make uncertainty understandable rather than hiding it behind a proprietary score.

## 4. V0.1 functional requirements

| Requirement | Acceptance condition |
|---|---|
| Safety onboarding | User acknowledges the wellness boundary and listening precautions before accessing sessions. |
| Goal selection | Relaxation and therapy readiness have distinct, directionally correct outcome scales. |
| Stereo calibration | User can test left and right channels independently. |
| Protocol delivery | Separate left/right oscillator frequencies and controls are generated deterministically. |
| Blinded allocation | The next condition is drawn only from conditions with the current minimum count for that goal. |
| Outcome capture | Pre, post, helpfulness, discomfort, duration and protocol version are recorded. |
| Evidence reveal | Condition labels remain hidden until all four are represented. |
| Interpretation | The system can report positive, null, negative or insufficient evidence. |
| Data control | User can export or delete all locally stored data. |
| Quality | Lint, type check, tests and production build pass in CI. |

## 5. Explicit non-goals

- Diagnosing or treating disease
- Claiming global brainwave entrainment
- Prescribing a frequency from an EEG-band label
- Replacing psychological, medical or rehabilitation care
- Inferring pain, anxiety or readiness from a wearable without user confirmation
- Generating clinical recommendations with a language model
- Collecting identifiable health information in V0.1

## 6. Success criteria

### Product feasibility

- ≥80% onboarding-to-first-session completion in supervised usability testing
- ≥90% successful stereo calibration on supported devices
- ≥70% of users who start a balanced block complete all four conditions
- <2% sessions reporting an audio-route or channel-integrity fault
- 100% ability to export and delete local data

### Scientific feasibility

- Protocol adherence can be reconstructed from records
- Active and matched-control conditions remain perceptually credible enough for blinding
- Outcome measures show sufficient within-person variation for repeated-measures analysis
- Null and control-favouring results are displayed correctly

## 7. Open decisions

- Whether therapy readiness or everyday relaxation should be the first formal validation endpoint
- Whether the two binaural conditions remain in the first study or one is removed to increase power
- Minimum washout period between sessions
- Whether production accounts are needed before the native iOS build
- Jurisdiction and regulatory strategy for any future clinical claim
