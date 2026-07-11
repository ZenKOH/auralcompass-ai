"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AudioSessionEngine, playChannelTest } from "@/lib/audio-engine";
import { chooseNextCondition, ratingPrompt } from "@/lib/experiment";
import {
  PROTOCOLS,
  PROTOCOL_VERSION,
  PUBLIC_CONDITION_LABELS,
} from "@/lib/protocols";
import { SAFETY_POINTS, clampDuration, clampRating } from "@/lib/safety";
import { analyseSessions } from "@/lib/statistics";
import {
  EMPTY_STATE,
  appendSession,
  exportState,
  loadState,
  saveState,
} from "@/lib/storage";
import type {
  AppState,
  ConditionId,
  Goal,
  SessionRecord,
} from "@/lib/types";
import { RegisterServiceWorker } from "./RegisterServiceWorker";

type View =
  | "home"
  | "prepare"
  | "calibrate"
  | "session"
  | "reflect"
  | "evidence"
  | "science";

function makeId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `session-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function formatClock(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, "0")}`;
}

function goalLabel(goal: Goal): string {
  return goal === "relaxation" ? "Relaxation" : "Therapy readiness";
}

function Scale({
  value,
  onChange,
  low,
  high,
}: {
  value: number;
  onChange: (value: number) => void;
  low: string;
  high: string;
}) {
  return (
    <div className="scale-wrap">
      <div className="scale-value" aria-live="polite">
        {value}<span>/10</span>
      </div>
      <input
        className="range"
        type="range"
        min="0"
        max="10"
        value={value}
        onChange={(event) => onChange(clampRating(Number(event.target.value)))}
        aria-label={`${low} to ${high}`}
      />
      <div className="range-labels"><span>{low}</span><span>{high}</span></div>
    </div>
  );
}

function Brand() {
  return (
    <button className="brand" onClick={() => window.location.assign("/")}>
      <span className="brand-mark" aria-hidden="true">✦</span>
      <span><strong>AuralCompass</strong><small>AI</small></span>
    </button>
  );
}

export function AuralCompassApp() {
  const [state, setState] = useState<AppState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [view, setView] = useState<View>("home");
  const [goal, setGoal] = useState<Goal>("relaxation");
  const [evidenceGoal, setEvidenceGoal] = useState<Goal>("relaxation");
  const [durationMinutes, setDurationMinutes] = useState(5);
  const [preRating, setPreRating] = useState(5);
  const [postRating, setPostRating] = useState(5);
  const [helpfulness, setHelpfulness] = useState(5);
  const [discomfort, setDiscomfort] = useState(false);
  const [notes, setNotes] = useState("");
  const [volume, setVolume] = useState(0.22);
  const [safePlace, setSafePlace] = useState(false);
  const [conditionId, setConditionId] = useState<ConditionId | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [audioError, setAudioError] = useState("");
  const engineRef = useRef<AudioSessionEngine | null>(null);
  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    const hydration = window.setTimeout(() => {
      setState(loadState());
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(hydration);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [hydrated, state]);

  useEffect(() => {
    if (view !== "session" || remaining <= 0) return;
    const timer = window.setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view, remaining]);

  const finishAudio = useCallback(async () => {
    await engineRef.current?.stop();
    engineRef.current = null;
    setPostRating(preRating);
    setView("reflect");
  }, [preRating]);

  useEffect(() => {
    if (view === "session" && remaining === 0 && startedAtRef.current !== null) {
      void finishAudio();
    }
  }, [finishAudio, remaining, view]);

  useEffect(() => {
    return () => {
      void engineRef.current?.stop();
    };
  }, []);

  const evidenceSessions = useMemo(
    () => state.sessions.filter((session) => session.goal === evidenceGoal),
    [evidenceGoal, state.sessions],
  );
  const evidence = useMemo(
    () => analyseSessions(evidenceSessions),
    [evidenceSessions],
  );

  function acceptSafety() {
    setState((current) => ({ ...current, onboarded: true }));
  }

  function beginPreparation() {
    setPreRating(5);
    setPostRating(5);
    setHelpfulness(5);
    setDiscomfort(false);
    setNotes("");
    setSafePlace(false);
    setAudioError("");
    setView("prepare");
  }

  async function beginAudioSession() {
    setAudioError("");
    if (!safePlace) {
      setAudioError("Confirm that you are in a safe place before starting.");
      return;
    }
    const next = chooseNextCondition(state.sessions, goal);
    const engine = new AudioSessionEngine();
    try {
      await engine.start(PROTOCOLS[next], volume);
      engineRef.current = engine;
      setConditionId(next);
      setRemaining(clampDuration(durationMinutes) * 60);
      startedAtRef.current = Date.now();
      setView("session");
    } catch (error) {
      setAudioError(error instanceof Error ? error.message : "Audio could not start.");
    }
  }

  async function cancelSession() {
    startedAtRef.current = null;
    await engineRef.current?.stop();
    engineRef.current = null;
    setRemaining(0);
    setConditionId(null);
    setView("home");
  }

  function saveCompletedSession() {
    if (!conditionId || startedAtRef.current === null) return;
    const completedAt = new Date();
    const plannedSeconds = clampDuration(durationMinutes) * 60;
    const elapsedSeconds = Math.min(
      plannedSeconds,
      Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000)),
    );
    const session: SessionRecord = {
      id: makeId(),
      createdAt: new Date(startedAtRef.current).toISOString(),
      completedAt: completedAt.toISOString(),
      goal,
      conditionId,
      protocolVersion: PROTOCOL_VERSION,
      durationSeconds: plannedSeconds,
      listenedSeconds: elapsedSeconds,
      preRating,
      postRating,
      helpfulness,
      discomfort,
      notes: notes.trim() || undefined,
    };
    setState((current) => appendSession(current, session));
    startedAtRef.current = null;
    setConditionId(null);
    setView("home");
  }

  function downloadData() {
    const blob = new Blob([exportState(state)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `auralcompass-export-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  function resetData() {
    if (window.confirm("Delete all local AuralCompass data on this device?")) {
      setState({ ...EMPTY_STATE, onboarded: true });
    }
  }

  if (!hydrated) {
    return <main className="loading"><div className="pulse-mark">✦</div></main>;
  }

  if (!state.onboarded) {
    return (
      <main className="onboarding-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />
        <section className="onboarding-card">
          <div className="eyebrow">PERSONAL AUDITORY RESPONSE LAB</div>
          <div className="hero-mark">✦</div>
          <h1>Find the sound that<br /><em>actually helps you.</em></h1>
          <p className="lead">
            AuralCompass runs controlled personal experiments. It can conclude that
            binaural audio helps, that ordinary audio is enough, or that there is no
            clear difference.
          </p>
          <div className="safety-list">
            {SAFETY_POINTS.map((point) => (
              <div key={point}><span>✓</span><p>{point}</p></div>
            ))}
          </div>
          <button className="primary wide" onClick={acceptSafety}>
            I understand — begin safely <span>→</span>
          </button>
          <p className="fine-print">Your MVP data stays in this browser unless you export it.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <RegisterServiceWorker />
      <header className="topbar">
        <Brand />
        <nav>
          <button className={view === "home" ? "active" : ""} onClick={() => setView("home")}>Today</button>
          <button className={view === "evidence" ? "active" : ""} onClick={() => setView("evidence")}>Evidence</button>
          <button className={view === "science" ? "active" : ""} onClick={() => setView("science")}>Science</button>
        </nav>
        <span className="local-pill"><i /> Private MVP</span>
      </header>

      {view === "home" && (
        <div className="page home-page">
          <section className="home-hero">
            <div>
              <div className="eyebrow">YOUR NEXT EXPERIMENT</div>
              <h1>Listen with purpose.<br /><em>Learn from your response.</em></h1>
              <p>
                Each session adds one controlled observation. Conditions remain
                hidden until you complete a balanced block.
              </p>
              <button className="primary" onClick={beginPreparation}>Start a session <span>→</span></button>
            </div>
            <div className="compass-orbit" aria-hidden="true">
              <div className="orbit orbit-a" />
              <div className="orbit orbit-b" />
              <div className="orbit-core">✦</div>
            </div>
          </section>

          <section className="metric-grid">
            <article><small>SESSIONS</small><strong>{state.sessions.length}</strong><p>stored on this device</p></article>
            <article><small>BALANCED BLOCK</small><strong>{Math.min(4, state.sessions.length % 4 || (state.sessions.length ? 4 : 0))}<span>/4</span></strong><p>conditions represented</p></article>
            <article><small>PROTOCOL</small><strong className="protocol-text">{PROTOCOL_VERSION}</strong><p>fully reproducible</p></article>
          </section>

          <section className="two-column">
            <article className="panel">
              <div className="panel-heading"><div><small>HOW IT WORKS</small><h2>One person. Better evidence.</h2></div><span className="step-pill">N-of-1</span></div>
              <ol className="process-list">
                <li><span>01</span><div><strong>Measure before</strong><p>Record tension or therapy readiness.</p></div></li>
                <li><span>02</span><div><strong>Listen blind</strong><p>The app balances binaural and matched control audio.</p></div></li>
                <li><span>03</span><div><strong>Measure after</strong><p>Build a personal response history, including null results.</p></div></li>
              </ol>
            </article>
            <article className="panel recent-panel">
              <div className="panel-heading"><div><small>RECENT</small><h2>Your observations</h2></div></div>
              {state.sessions.length === 0 ? (
                <div className="empty-state"><span>◌</span><p>No completed sessions yet.</p></div>
              ) : (
                <div className="recent-list">
                  {state.sessions.slice(-3).reverse().map((session) => (
                    <div key={session.id}>
                      <span className="session-dot" />
                      <div><strong>{goalLabel(session.goal)}</strong><small>{new Date(session.completedAt).toLocaleDateString()}</small></div>
                      <b>{session.goal === "relaxation" ? session.preRating - session.postRating : session.postRating - session.preRating} pts</b>
                    </div>
                  ))}
                </div>
              )}
            </article>
          </section>
        </div>
      )}

      {view === "prepare" && (
        <div className="page narrow-page">
          <button className="back" onClick={() => setView("home")}>← Back</button>
          <div className="eyebrow">STEP 1 OF 3 · BEFORE</div>
          <h1>What do you want to support?</h1>
          <div className="choice-grid">
            <button className={goal === "relaxation" ? "choice selected" : "choice"} onClick={() => setGoal("relaxation")}>
              <span>≈</span><strong>Relaxation</strong><small>Measure change in present tension</small>
            </button>
            <button className={goal === "therapy_readiness" ? "choice selected" : "choice"} onClick={() => setGoal("therapy_readiness")}>
              <span>↗</span><strong>Therapy readiness</strong><small>Prepare for exercise or rehabilitation</small>
            </button>
          </div>
          <section className="question-card">
            <h2>{ratingPrompt(goal, "pre")}</h2>
            <Scale value={preRating} onChange={setPreRating} low={goal === "relaxation" ? "Completely calm" : "Not ready"} high={goal === "relaxation" ? "Extremely tense" : "Fully ready"} />
          </section>
          <div className="duration-row"><div><strong>Session length</strong><small>Short sessions support repeatable experiments.</small></div><select value={durationMinutes} onChange={(event) => setDurationMinutes(clampDuration(Number(event.target.value)))}><option value="1">1 min · test</option><option value="3">3 min</option><option value="5">5 min</option><option value="10">10 min</option></select></div>
          <button className="primary wide" onClick={() => setView("calibrate")}>Check headphones <span>→</span></button>
        </div>
      )}

      {view === "calibrate" && (
        <div className="page narrow-page">
          <button className="back" onClick={() => setView("prepare")}>← Back</button>
          <div className="eyebrow">STEP 2 OF 3 · CALIBRATE</div>
          <h1>Confirm stereo and comfort.</h1>
          <p className="page-intro">Use headphones. Keep your device volume low, then set this in-app level to a quiet, comfortable sound.</p>
          <div className="headphone-test">
            <div className="headphones" aria-hidden="true"><span>L</span><b>⌒</b><span>R</span></div>
            <div className="test-buttons">
              <button onClick={() => void playChannelTest("left", volume)}>Play left</button>
              <button onClick={() => void playChannelTest("right", volume)}>Play right</button>
            </div>
          </div>
          <section className="question-card volume-card">
            <div className="volume-heading"><strong>In-app level</strong><span>{Math.round(volume * 100)}%</span></div>
            <input className="range" type="range" min="0.05" max="0.5" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} />
            <p>This control cannot measure headphone dB. Your device volume must also remain comfortable.</p>
          </section>
          <label className="attention-check"><input type="checkbox" checked={safePlace} onChange={(event) => setSafePlace(event.target.checked)} /><span>I am in a safe place and do not need to monitor traffic or equipment.</span></label>
          {audioError && <div className="error-box">{audioError}</div>}
          <button className="primary wide" disabled={!safePlace} onClick={() => void beginAudioSession()}>Begin blinded session <span>→</span></button>
        </div>
      )}

      {view === "session" && conditionId && (
        <div className="session-page">
          <div className="session-top"><Brand /><span>BLINDED CONDITION · {PROTOCOL_VERSION}</span></div>
          <div className="sound-visual" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, index) => <i key={index} style={{ animationDelay: `${index * -0.08}s` }} />)}
          </div>
          <div className="timer">{formatClock(remaining)}</div>
          <h1>{goal === "relaxation" ? "Let the sound be present." : "Prepare gently for what comes next."}</h1>
          <p>No need to force a particular feeling. Your honest response is the useful result.</p>
          <button className="stop-button" onClick={() => void cancelSession()}>End without saving</button>
        </div>
      )}

      {view === "reflect" && (
        <div className="page narrow-page">
          <div className="eyebrow">STEP 3 OF 3 · AFTER</div>
          <h1>Record what changed.</h1>
          <section className="question-card">
            <h2>{ratingPrompt(goal, "post")}</h2>
            <Scale value={postRating} onChange={setPostRating} low={goal === "relaxation" ? "Completely calm" : "Not ready"} high={goal === "relaxation" ? "Extremely tense" : "Fully ready"} />
          </section>
          <section className="question-card compact-question">
            <h2>How helpful did the session feel?</h2>
            <Scale value={helpfulness} onChange={setHelpfulness} low="Not helpful" high="Very helpful" />
          </section>
          <label className="attention-check"><input type="checkbox" checked={discomfort} onChange={(event) => setDiscomfort(event.target.checked)} /><span>I experienced discomfort or an unwanted response.</span></label>
          <label className="notes-field"><span>Optional note</span><textarea value={notes} maxLength={280} onChange={(event) => setNotes(event.target.value)} placeholder="Context that may have affected this session…" /></label>
          <button className="primary wide" onClick={saveCompletedSession}>Save observation <span>✓</span></button>
        </div>
      )}

      {view === "evidence" && (
        <div className="page evidence-page">
          <div className="page-title-row"><div><div className="eyebrow">PERSONAL EVIDENCE</div><h1>What your responses show.</h1></div><div className="segmented"><button className={evidenceGoal === "relaxation" ? "selected" : ""} onClick={() => setEvidenceGoal("relaxation")}>Relaxation</button><button className={evidenceGoal === "therapy_readiness" ? "selected" : ""} onClick={() => setEvidenceGoal("therapy_readiness")}>Readiness</button></div></div>
          <section className="evidence-summary">
            <div className="evidence-compass"><span>✦</span><b>{evidence.totalSessions}</b><small>sessions</small></div>
            <div><small>CURRENT INTERPRETATION</small><h2>{evidence.headline}</h2><p>{evidence.detail}</p></div>
          </section>
          {!evidence.blockComplete ? (
            <section className="blind-panel"><div className="lock">◇</div><h2>Conditions remain blinded</h2><p>Complete at least one session in each of the four conditions. This protects your result from expectation bias.</p><div className="block-progress">{[0,1,2,3].map((index) => <i key={index} className={index < evidence.results.filter((result) => result.count > 0).length ? "done" : ""} />)}</div></section>
          ) : (
            <section className="results-panel">
              <div className="result-header"><span>CONDITION</span><span>SESSIONS</span><span>MEAN IMPROVEMENT</span></div>
              {evidence.results.map((result) => (
                <div className="result-row" key={result.conditionId}>
                  <strong>{PUBLIC_CONDITION_LABELS[result.conditionId]}</strong>
                  <span>{result.count}</span>
                  <div className="result-bar"><i style={{ width: `${Math.min(100, Math.max(4, (result.meanChange + 5) * 10))}%` }} /><b>{result.meanChange > 0 ? "+" : ""}{result.meanChange.toFixed(1)}</b></div>
                </div>
              ))}
              <p className="result-note">Positive values indicate improvement in the selected outcome. These are personal observations, not clinical effect estimates.</p>
            </section>
          )}
          <div className="data-actions"><button onClick={downloadData}>Export my data</button><button className="danger-link" onClick={resetData}>Delete local data</button></div>
        </div>
      )}

      {view === "science" && (
        <div className="page science-page">
          <div className="eyebrow">PRODUCT BOUNDARIES</div>
          <h1>Evidence before frequency folklore.</h1>
          <p className="science-lead">AuralCompass does not assume that an EEG-band label is a consumer prescription. It tests whether an audio condition changes a defined outcome for one person.</p>
          <section className="principle-grid">
            <article><span>01</span><h2>Blinded controls</h2><p>Matched audio helps separate a binaural contribution from quiet listening, masking and expectation.</p></article>
            <article><span>02</span><h2>Null results count</h2><p>The system may conclude that ordinary audio works equally well or that no condition has a clear advantage.</p></article>
            <article><span>03</span><h2>Reproducible sound</h2><p>Carrier, beat, gain, masking, duration and protocol version are recorded for every session.</p></article>
            <article><span>04</span><h2>Wellness, not treatment</h2><p>The MVP supports relaxation and therapy readiness. It does not diagnose or claim to treat a condition.</p></article>
          </section>
          <section className="citation-card"><small>RESEARCH POSITION</small><h2>The auditory phenomenon is real. Reliable beneficial outcomes remain conditional.</h2><p>Positive, null and negative results exist across anxiety, pain, sleep and cognition research. AuralCompass is designed around that uncertainty rather than hiding it.</p></section>
        </div>
      )}

      <footer><span>© 2026 AuralCompass AI</span><span>General-wellness research prototype · Not medical advice</span></footer>
    </main>
  );
}
