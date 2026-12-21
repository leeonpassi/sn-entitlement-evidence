import React from "react";
import sample from "./sample.json";
export const title = "Entitlement Evidence",
  role = "Support specialist",
  question =
    "A customer requests priority support. Do the contract and billing records confirm their service tier?",
  icon = "M3 4h18v16H3z M3 9h18 M7 14h3 M13 14l2 2 3-4",
  endpoint = "/api/x_snc_lp_entitle/decisions/run";
const contract = (id) => ({ ...sample, contract: id });
export const examples = [
  ["Conflicting tiers", sample],
  ["Matching records", contract("C1")],
  ["Outdated billing", contract("C3")],
  ["Missing data", contract("C4")],
  ["South account", { tenant: "south", contract: "C1" }],
];
export function Workspace({ input, select, result, time }) {
  return (
    <>
      <h2>Contract check</h2>
      <p>
        Choose an account and contract. Both systems must agree using records no
        more than 24 hours old.
      </p>
      <div className="line block">
        <label>
          Account
          <select
            value={input.tenant}
            onChange={(e) => select({ ...input, tenant: e.target.value })}
          >
            <option value="north">North</option>
            <option value="south">South</option>
          </select>
        </label>
        <label>
          Contract
          <select
            value={input.contract}
            onChange={(e) => select({ ...input, contract: e.target.value })}
          >
            {[...new Set(["C1", "C2", "C3", "C4", input.contract])].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <small>Evidence comparison</small>
      {["Customer record (CRM)", "Billing record"].map((label, i) => {
        const row = result.evidence.sources[i],
          age = row && (time - Date.parse(row.observedAt)) / 3600000;
        return (
          <div className="spread row" key={label}>
            <div>
              <strong>{label}</strong>
              <p>
                {row
                  ? age + " h ago · " + (age > 24 ? "Outdated" : "Current")
                  : "No paired observation"}
              </p>
            </div>
            <b
              className={
                row && age <= 24 && row.tier !== "expired" ? "pass" : "warn"
              }
            >
              {row ? row.tier.toUpperCase() : "UNKNOWN"}
            </b>
          </div>
        );
      })}
    </>
  );
}
export function explain(input, { decision, evidence: e }) {
  const [title, next] = {
    MATCH: [
      "Route to support",
      "Use the verified " + e.tier + " tier for the review.",
    ],
    DISPUTED: [
      "Confirm the contract",
      "Ask contract operations to reconcile billing with CRM before promising priority support. Try Matching records to compare.",
    ],
    STALE: [
      "Refresh billing",
      "Request a current billing record before confirming service.",
    ],
    UNKNOWN: [
      "Find both records",
      "Check the account and contract ID. Request paired evidence from contract operations.",
    ],
  }[decision];
  return [
    title,
    e.reason,
    next,
    [
      ["Contract", input.tenant + " / " + input.contract],
      ["Verified tier", e.tier || "Withheld"],
      [
        "Suggested queue",
        e.route === "support" ? "Support" : "Contract review",
      ],
    ],
  ];
}
