# Validation protocol outline

This document is a development protocol, not a final ethics submission.

## Primary question

Does an adaptive or fixed binaural audio condition improve a defined short-term outcome more than acoustically matched non-binaural audio within individuals?

## Recommended first endpoint

**Therapy readiness** is strategically aligned with rehabilitation, but **present-state relaxation** is easier to validate outside clinical workflows. The first formal study should choose one primary endpoint and treat the other as exploratory.

## Phase A: audio and usability verification

- 20–30 adults
- repeated headphone-route and channel checks
- perceptual comfort and blinding assessment
- browser/device compatibility matrix
- protocol fidelity recorded through offline audio capture and spectral analysis
- no efficacy claim

## Phase B: randomised crossover feasibility study

- 40–80 adults
- preregistered primary outcome
- four within-person conditions
- computer-generated balanced order
- active matched controls
- outcome assessor blinded where applicable
- adverse-experience capture
- predefined missing-data handling

Conditions:

1. 10 Hz binaural plus soundscape
2. 6 Hz binaural plus the same soundscape
3. matched stereo tone plus the same soundscape
4. soundscape-only control

The two binaural arms may be reduced to one after Phase A if perceptual blinding or statistical efficiency is poor.

## Phase C: micro-randomised field trial

- several hundred consented users
- repeated randomisation over natural use contexts
- contextual variables such as time, goal, recent activity, audio route and prior response
- explicit separation of confirmatory and model-training datasets
- held-out prospective validation of the personalisation policy

## Outcomes

### Relaxation

- present tension rating
- state-relaxation rating
- optional heart rate and HRV with signal-quality rules

### Therapy readiness

- pre/post readiness
- subsequent session initiation and completion
- perceived effort and tolerance
- therapist-rated engagement in a clinical substudy

Wearable measures must not replace the primary self-reported outcome until their validity for the intended use is established.

## Analysis principles

- analyse by prespecified intention-to-treat and per-protocol populations;
- report individual trajectories as well as group averages;
- compare binaural conditions with active controls, not only silence;
- preserve null and negative effects;
- assess blinding credibility;
- adjust for repeated testing and declared multiple outcomes;
- publish protocol parameters and analysis code;
- disclose commercial interests and protocol changes.

## Personalisation model

Begin with transparent Bayesian hierarchical modelling or a constrained contextual bandit. Candidate context features must be defined before training. The model may recommend a control condition or no session.

Do not use an unconstrained language model to infer stimulation parameters from conversational mood descriptions.

## Progression criteria

Progress beyond feasibility only if:

- channel integrity is reliable;
- the active control is credible;
- retention supports balanced blocks;
- adverse experiences are acceptably low;
- the effect estimate or response heterogeneity justifies further study;
- data governance and regulatory positioning are approved.
