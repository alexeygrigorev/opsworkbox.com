import { checkRfq, hasRfqInputs } from './cnc-rfq-checks.mjs';

const tool = document.querySelector('[data-cnc-rfq-tool]');
const form = tool.querySelector('#cnc-rfq-form');
const requested = tool.querySelector('#cnc-rfq-requested');
const received = tool.querySelector('#cnc-rfq-received');
const price = tool.querySelector('#cnc-rfq-price');
const result = tool.querySelector('#cnc-rfq-result');
const status = tool.querySelector('#cnc-rfq-status');
const owners = tool.querySelector('#cnc-rfq-owners');

let edited = false;

const examples = {
  bracket: ['C', 'B', 'not-needed'],
  plate: ['A', 'A', 'waiting'],
};

for (const button of tool.querySelectorAll('[data-example]')) {
  button.addEventListener('click', () => {
    [requested.value, received.value, price.value] = examples[button.dataset.example];
    edited = false;
    form.requestSubmit();
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const holds = checkRfq(requested.value, received.value, price.value);
  status.textContent = holds.length ? 'Keep the request open' : 'Ready for estimator review';
  owners.replaceChildren(...holds.map(([owner, action]) => {
    const item = document.createElement('li');
    const label = document.createElement('strong');
    label.textContent = owner + '.';
    item.append(label, ' ' + action);
    return item;
  }));
  owners.hidden = !holds.length;
  result.hidden = false;
  status.focus({ preventScroll: true });
  if (edited && hasRfqInputs(requested.value, received.value, price.value)) {
    document.dispatchEvent(new Event('opsworkbox:tool-completed'));
  }
});

form.addEventListener('input', () => {
  edited = true;
  result.hidden = true;
});

result.hidden = true;
form.hidden = false;
