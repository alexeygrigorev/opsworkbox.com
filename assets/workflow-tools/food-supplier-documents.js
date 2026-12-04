'use strict';

const unresolved = new Set(['', '?', '-', 'unknown', 'tbd', 'n/a']);
const normalize = (label) => label.trim().replace(/\s+/g, ' ').toLowerCase();

function checks(requiredSite, fileSite, requiredType, fileType) {
  function compare(required, observed, absent, different) {
    const expected = normalize(required);
    const actual = normalize(observed);

    if (unresolved.has(expected) || unresolved.has(actual)) return absent;
    if (expected !== actual) return different;
    return null;
  }

  return [
    compare(
      requiredSite, fileSite,
      'Confirm the approved plant and the plant named on the file.',
      'Keep this file with the register entry and ask the supplier for evidence from the approved plant.',
    ),
    compare(
      requiredType, fileType,
      'Confirm which document is required and identify the document on file.',
      'Ask the supplier for the required document type.',
    ),
  ].filter(Boolean);
}

if (typeof document !== 'undefined') {
  const form = document.getElementById('food-document-form');
  const requiredSite = document.getElementById('required-site');
  const requiredType = document.getElementById('required-type');
  const fileSite = document.getElementById('file-site');
  const fileType = document.getElementById('file-type');
  const result = document.getElementById('food-document-result');
  const decision = document.getElementById('decision');
  const actions = document.getElementById('actions');
  let edited = false;
  const examples = {
    certificate: ['Plant A', 'Site certificate', 'Plant B', 'Site certificate'],
    specification: ['Plant A', 'Product specification', 'Plant A', 'Product specification'],
  };

  for (const button of form.querySelectorAll('[data-sample]')) {
    button.addEventListener('click', () => {
      [requiredSite.value, requiredType.value, fileSite.value, fileType.value] =
        examples[button.dataset.sample];
      edited = false;
      form.requestSubmit();
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const holds = checks(requiredSite.value, fileSite.value, requiredType.value, fileType.value);
    decision.textContent = holds.length ? 'Keep the line open for QA' : 'Ready for QA review';
    const nextSteps = holds.length ? holds : [
      'The plant and document type match. Have QA confirm the revision and applicability to the ingredient.',
    ];
    actions.replaceChildren(...nextSteps.map((step) => {
      const item = document.createElement('li');
      item.textContent = step;
      return item;
    }));
    result.hidden = false;
    decision.focus();
    const evidence = [requiredSite.value, requiredType.value, fileSite.value, fileType.value];
    if (edited && evidence.every((value) => !unresolved.has(normalize(value)))) {
      document.dispatchEvent(new Event('opsworkbox:tool-completed'));
    }
  });

  form.addEventListener('input', () => {
    edited = true;
    result.hidden = true;
  });
  form.hidden = false;
}

if (typeof module !== 'undefined') module.exports = { checks };
