import { getDict, getLang } from './i18n.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const STEP_MS = [450, 900, 350];

let selected = 0;
let runToken = 0;
let els;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function clock(date) {
  return date.toLocaleTimeString(getLang() === 'en' ? 'en-GB' : 'de-DE', { hour12: false });
}

function seconds(ms) {
  return (ms / 1000).toLocaleString(getLang() === 'en' ? 'en-GB' : 'de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function logLine(time, text, ok = false) {
  const li = document.createElement('li');
  const t = document.createElement('time');
  t.textContent = clock(time);
  const s = document.createElement('span');
  s.textContent = text;
  if (ok) s.className = 'ok';
  li.append(t, s);
  els.log.append(li);
}

function renderInputs(f) {
  els.inputs.replaceChildren(
    ...f.mails.map((m, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'mailpick';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(i === selected));
      b.tabIndex = i === selected ? 0 : -1;
      b.dataset.index = i;
      const subj = document.createElement('span');
      subj.className = 'mailpick__subject';
      subj.textContent = m.subject;
      const from = document.createElement('span');
      from.className = 'mailpick__from';
      from.textContent = m.from;
      b.append(subj, from);
      return b;
    }),
  );
}

function renderBranches(f) {
  els.branches.replaceChildren(
    ...f.branches.map((br) => {
      const d = document.createElement('div');
      d.className = 'branch';
      const n = document.createElement('p');
      n.className = 'branch__name';
      n.textContent = br.name;
      const a = document.createElement('p');
      a.className = 'branch__action';
      a.textContent = br.action;
      d.append(n, a);
      return d;
    }),
  );
}

function reset() {
  els.flow.classList.remove('has-result');
  els.nodes.forEach((n) => n.classList.remove('is-running', 'is-done'));
  [...els.branches.children].forEach((b) => b.classList.remove('is-hit'));
  els.log.replaceChildren();
}

function finish(mail, f, start, total) {
  els.nodes.forEach((n) => { n.classList.remove('is-running'); n.classList.add('is-done'); });
  els.branches.children[mail.branch].classList.add('is-hit');
  els.flow.classList.add('has-result');
  logLine(new Date(start.getTime() + total), f.branches[mail.branch].log, true);
  logLine(new Date(start.getTime() + total), `${f.done} ${seconds(total)} ${f.seconds}`, true);
}

async function run(animate) {
  const token = ++runToken;
  const f = getDict().flow;
  const mail = f.mails[selected];
  const start = new Date();
  reset();

  if (!animate || reduced.matches) {
    logLine(start, `${f.received} ${mail.from}`);
    logLine(new Date(start.getTime() + STEP_MS[0] + STEP_MS[1]), `${f.classified}: ${f.branches[mail.branch].name} (${mail.conf})`);
    finish(mail, f, start, STEP_MS.reduce((a, b) => a + b, 0));
    return;
  }

  let elapsed = 0;
  for (let i = 0; i < els.nodes.length; i++) {
    els.nodes[i].classList.add('is-running');
    await wait(STEP_MS[i]);
    if (token !== runToken) return;
    elapsed += STEP_MS[i];
    els.nodes[i].classList.replace('is-running', 'is-done');
    if (i === 0) logLine(new Date(start.getTime() + elapsed), `${f.received} ${mail.from}`);
    if (i === 1) logLine(new Date(start.getTime() + elapsed), `${f.classified}: ${f.branches[mail.branch].name} (${mail.conf})`);
  }
  finish(mail, f, start, elapsed);
}

function select(i, animate = true) {
  selected = (i + els.inputs.children.length) % els.inputs.children.length;
  [...els.inputs.children].forEach((b, j) => {
    b.setAttribute('aria-checked', String(j === selected));
    b.tabIndex = j === selected ? 0 : -1;
  });
  run(animate);
}

function render(animate) {
  const f = getDict().flow;
  renderInputs(f);
  renderBranches(f);
  run(animate);
}

export function init() {
  const flow = document.getElementById('flow');
  if (!flow) return;
  els = {
    flow,
    inputs: document.getElementById('flow-inputs'),
    branches: document.getElementById('flow-branches'),
    log: document.getElementById('flow-log'),
    nodes: [...flow.querySelectorAll('.node')],
  };

  els.inputs.addEventListener('click', (e) => {
    const b = e.target.closest('.mailpick');
    if (b) select(Number(b.dataset.index));
  });
  els.inputs.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    select(selected + step);
    els.inputs.children[selected].focus();
  });
  document.addEventListener('langchange', () => render(false));

  render(false);
}
