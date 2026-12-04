const unresolved = new Set(['', '?', '-', 'UNKNOWN', 'TBD', 'N/A']);
const supportedSupplierStates = new Set(['not-needed', 'waiting', 'received']);

export function hasRfqInputs(requested, received, outsidePrice) {
  return [requested, received].every((label) => !unresolved.has(label.trim().toUpperCase()))
    && supportedSupplierStates.has(outsidePrice);
}

export function checkRfq(requested, received, outsidePrice) {
  const revision = (input) => String(input ?? '').trim();
  const target = revision(requested);
  const actual = revision(received);
  const holds = [];

  if (unresolved.has(target.toUpperCase()) || unresolved.has(actual.toUpperCase())) {
    holds.push(['Intake', 'Confirm the requested revision and check it on the drawing.']);
  } else if (target !== actual) {
    holds.push(['Intake', 'Ask the buyer for the requested drawing or written approval of the one attached.']);
  }

  if (!supportedSupplierStates.has(outsidePrice)) {
    holds.push(['Purchasing', 'Confirm whether the job needs an outside price.']);
  } else if (outsidePrice === 'waiting') {
    holds.push(['Purchasing', 'Request the outside price.']);
  }

  return holds;
}
