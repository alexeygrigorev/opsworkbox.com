"use strict";

function parseAmount(value) {
  const match = /^\$?((?:\d{1,15}|\d{1,3}(?:,\d{3}){1,4}))(?:\.(\d{1,2}))?$/.exec(value.trim());
  if (!match) throw new RangeError("Enter a nonnegative USD amount, such as 300 or 1,250.50.");
  return BigInt(match[1].replaceAll(",", "")) * 100n + BigInt((match[2] || "").padEnd(2, "0"));
}

function formatAmount(amount) {
  const absolute = amount < 0n ? -amount : amount;
  const dollars = (absolute / 100n).toLocaleString("en-US");
  return `${amount < 0n ? "-" : ""}$${dollars}.${String(absolute % 100n).padStart(2, "0")}`;
}

function evaluateCredit(claimed, approved, posted) {
  const claimDifference = claimed - posted;
  if (approved === null) {
    return {
      claimDifference,
      approvalDifference: null,
      approvedBalance: null,
      notes: [claimDifference === 0n
        ? "Credits match the claim. Check the approval before closing the record."
        : "Check the approval to see how much of this difference is still open."],
    };
  }
  const approvalDifference = claimed - approved;
  const approvedBalance = approved - posted;
  const notes = [];
  if (approvalDifference < 0n) notes.push("Approval exceeds the claim. Check the claim and approval records.");
  if (approvedBalance < 0n) notes.push("Posted credits exceed approval. Check the memos matched to this claim.");
  if (approvedBalance > 0n) notes.push("Posted credits cover only part of the approval.");
  if (approvedBalance === 0n) notes.push("Posted credits match the approval.");
  return { claimDifference, approvalDifference, approvedBalance, notes };
}

if (typeof module !== "undefined") module.exports = { parseAmount, formatAmount, evaluateCredit };

if (typeof document !== "undefined") {
  const form = document.querySelector("#credit-form");
  const result = document.querySelector("#marine-credit-result");
  const claimed = document.querySelector("#claimed");
  const approved = document.querySelector("#approved");
  const posted = document.querySelector("#posted");
  const fields = [claimed, approved, posted];

  let edited = false;

  function calculate() {
    result.hidden = true;
    const amounts = [];
    for (const field of fields) {
      field.setCustomValidity("");
      try {
        amounts.push(field === approved && field.value.trim() === "" ? null : parseAmount(field.value));
      } catch (error) {
        field.setCustomValidity(error.message);
        field.reportValidity();
        return;
      }
    }
    const credit = evaluateCredit(...amounts);
    const heading = document.createElement("h3");
    heading.textContent = "Credit check";
    const list = document.createElement("dl");
    const rows = [
      ["Claim minus posted credits", credit.claimDifference],
      ["Claim minus approval", credit.approvalDifference],
      ["Approval minus posted credits", credit.approvedBalance],
    ];
    for (const [label, amount] of rows) {
      const term = document.createElement("dt");
      const value = document.createElement("dd");
      term.textContent = label;
      value.textContent = amount === null ? "Approval unknown" : formatAmount(amount);
      list.append(term, value);
    }
    const note = document.createElement("p");
    note.textContent = credit.notes.join(" ");
    const details = document.createElement("div");
    details.append(heading, list, note);
    result.replaceChildren(details);
    result.hidden = false;
    if (edited) document.dispatchEvent(new Event('opsworkbox:tool-completed'));
  }

  for (const field of fields) {
    field.addEventListener("input", () => {
      edited = true;
      field.setCustomValidity("");
      result.hidden = true;
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });
  document.querySelector("#sample").addEventListener("click", () => {
    claimed.value = "480";
    approved.value = "";
    posted.value = "300";
    edited = false;
    calculate();
  });
  form.hidden = false;
}
