import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { evaluate, policy } from "./policy.js";
import sample from "./sample.json";
import {
  title,
  question,
  role,
  examples,
  Workspace,
  explain,
  icon,
  endpoint,
} from "./scenario.jsx";
import { css } from "./styles.js";

const format = (value) => JSON.stringify(value, null, 2);
function check(input) {
  const time = Date.now();
  const result = evaluate(input, time);
  explain(input, result);
  return { input, result, time };
}
function Records({ input }) {
  const [id, setId] = useState("");
  const [saved, setSaved] = useState(null);
  const [busy, wait] = useState(false);
  const [message, tell] = useState("");
  async function invoke(action) {
    wait(true);
    tell("");
    try {
      const body =
        action === "submit"
          ? { action, key: crypto.randomUUID(), input, source: "simulation" }
          : { action, id, verdict: "reject" };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-UserToken": window.g_ck,
        },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      const run = data.result || data;
      if (!res.ok || !run.id) throw Error(run.error);
      setSaved(run);
      setId(run.id);
      tell(
        action === "submit"
          ? "Simulation saved."
          : action === "review"
            ? "Rejection recorded."
            : "Snapshot retrieved.",
      );
    } catch (e) {
      tell(
        {
          missing: "Check the snapshot ID and your access.",
          denied: "Your role does not allow this action.",
          blocked: "Only another reviewer can reject a pending run.",
        }[e.message] || "Request failed. Check your session and access.",
      );
    } finally {
      wait(false);
    }
  }
  return (
    <section className="records">
      <div className="spread">
        <div>
          <h2>Saved decisions</h2>
          <p>
            Save a copy to ServiceNow for review. Simulations cannot be
            approved.
          </p>
        </div>
        <button
          className="primary"
          disabled={busy}
          onClick={() => invoke("submit")}
        >
          Save simulation
        </button>
      </div>
      <details open={saved ? true : undefined}>
        <summary>Find a saved decision</summary>
        <div className="line">
          <input
            aria-label="Snapshot ID"
            placeholder="Paste a snapshot ID"
            value={id}
            disabled={busy}
            onChange={(e) => {
              setId(e.target.value.trim());
              setSaved(null);
              tell("");
            }}
          />
          <button
            disabled={busy || !/^[a-f0-9]{32}$/.test(id)}
            onClick={() => invoke("read")}
          >
            Retrieve
          </button>
        </div>
        {saved && (
          <>
            <p>
              Saved snapshot · {saved.result.decision} · {saved.result.source} ·{" "}
              {saved.verdict}
            </p>
            {saved.own === false && saved.verdict === "pending" && (
              <button
                disabled={busy}
                onClick={() => {
                  if (window.confirm("Reject this saved decision?"))
                    invoke("review");
                }}
              >
                Reject as reviewer
              </button>
            )}
            <details>
              <summary>Stored evidence</summary>
              <pre>{format(saved)}</pre>
            </details>
          </>
        )}
      </details>
      <div role="status">{busy ? "Contacting ServiceNow…" : message}</div>
    </section>
  );
}
function App() {
  const [history, set] = useState(() => [check(sample)]);
  const [raw, edit] = useState(format(sample));
  const [error, warn] = useState("");
  const { input, result, time } = history[0];
  const [heading, why, next, metrics] = explain(input, result);
  const select = (data) => {
    try {
      const item = check(data);
      set((old) => [item, ...old].slice(0, 10));
      edit(format(data));
      warn("");
    } catch {
      warn(
        "Check the fields and try again. The last valid example is still displayed.",
      );
    }
  };
  const active = examples.findIndex(
    ([, data]) => format(data) === format(input),
  );
  return (
    <>
      <style>{css}</style>
      <header>
        <div className="spread wrap">
          <strong>
            <span className="logo">◈</span> Decision lab
          </strong>
          <span className="mode">● &nbsp; Simulation</span>
        </div>
      </header>
      <main className="wrap">
        <div className="intro">
          <div className="mark">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icon} />
            </svg>
          </div>
          <div>
            <small>{role}</small>
            <h1>{title}</h1>
          </div>
        </div>
        <p className="question">{question}</p>
        <div className="choices" role="group" aria-label="Try a scenario">
          {examples.map(([name, data], i) => (
            <button
              key={name}
              aria-pressed={active === i}
              onClick={() => select(data)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="grid">
          <section>
            <Workspace {...{ input, result, time, select }} />
          </section>
          <aside aria-live="polite">
            <div
              className={"outcome " + (result.eligible ? "good" : "attention")}
            >
              <div className="spread">
                <small>Recommendation</small>
                <b className="badge">{result.decision}</b>
              </div>
              <h2>{heading}</h2>
              <p>{why}</p>
            </div>
            <div className="facts">
              {metrics.map(([name, value]) => (
                <div className="spread row" key={name}>
                  <span>{name}</span>
                  <strong>{value}</strong>
                </div>
              ))}
              <div className="next">
                <small>Next step</small>
                <p>{next}</p>
              </div>
            </div>
          </aside>
        </div>
        <p className="note">
          Changes update the recommendation instantly. This demo uses synthetic
          data and takes no business action.
        </p>
        <Records input={input} />
        <section>
          <details>
            <summary>Recent comparisons ({history.length})</summary>
            {history.map((item, i) => (
              <button key={i} onClick={() => select(item.input)}>
                {examples.find(
                  ([, v]) => format(v) === format(item.input),
                )?.[0] || "Custom"}{" "}
                · {item.result.decision}
              </button>
            ))}
          </details>
          <details>
            <summary>Advanced · Edit JSON and inspect evidence</summary>
            <p>
              Only applied changes appear above or get saved. Use synthetic data
              only.
            </p>
            <textarea
              aria-label="Scenario JSON"
              value={raw}
              onChange={(e) => edit(e.target.value)}
            />
            <button
              className="primary"
              onClick={() => {
                try {
                  select(JSON.parse(raw));
                } catch {
                  warn("Invalid JSON. Fix the syntax or restore the sample.");
                }
              }}
            >
              Apply JSON
            </button>{" "}
            <button onClick={() => select(sample)}>Restore sample</button>
            {error && <p role="alert">{error}</p>}
            <pre>{format(result)}</pre>
            <a href="/x_snc_lp_entitle_request.do?sys_id=-1">
              Open request form ↗
            </a>
          </details>
        </section>
        <footer>
          {policy} · Last ten comparisons stay in this tab until reload.
        </footer>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
