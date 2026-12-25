// Browser port of the behaviour and honeypot layers from
// https://github.com/roshanraundal15/StrixAI (backend/strix/behavioral.py,
// honeypot.py, scorer.py, decision.py). Points, weights and limits match the Python.
// The session and network layers need a server, so they stay at 0 here.

export const WEIGHTS = { honeypot: 0.30, behaviour: 0.35, session: 0.25, network: 0.10 };
const round = n => Math.round(n * 1000) / 1000;
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;

export function behaviour(d) {
  const signals = [];
  let risk = 0;
  const add = (n, text) => { risk += n; signals.push(text); };
  const t = d.time_to_submit;

  if (t == null) add(3, 'No timing data, so this looks like a direct API call');
  else if (t < 1000) add(3, 'Submitted in under 1 second');
  else if (t < 3000) add(2, 'Extremely fast submission');
  else if (t < 5000) add(1, 'Fast submission');

  const k = d.keystroke_intervals;
  if (k.length > 3) {
    const avg = mean(k), diffs = k.map(x => Math.abs(x - avg));
    const spread = mean(diffs), std = Math.sqrt(mean(diffs.map(x => x * x)));
    const quick = k.filter(x => x < 300);
    let quickSpread = spread;
    if (quick.length > 2) { const q = mean(quick); quickSpread = mean(quick.map(x => Math.abs(x - q))); }
    if (spread < 10) add(4, 'Keystrokes are perfectly even');
    else if (spread < 15) add(3, 'Keystrokes are unusually even');
    else if (spread < 25) add(2, 'Keystroke timing varies very little');
    else if (spread < 35 && std < 25) add(1, 'Keystroke pattern looks artificially regular');
    else if (quickSpread < 20 && quick.length >= 3) add(2, 'Fast keystrokes are too consistent');
  } else if (k.length === 0 && t && t < 3000) add(3, 'No keystrokes, so the details were probably pasted');

  const m = d.mouse_move_count;
  if (m === 0) add(3, 'No mouse movement');
  else if (m < 5) add(2, `Very little mouse movement (${m} events)`);
  else if (m < 10) add(1, `Low mouse movement (${m} events)`);

  if (d.password_pasted) add(2, 'Password was pasted');
  if (d.field_focus_count === 0) add(1, 'No field was ever focused');

  return { score: round(risk / 13), signals };
}

export function honeypot(d) {
  const signals = [];
  let risk = 0;
  if (String(d.phone || '').trim()) { risk += 3; signals.push('The hidden field was filled in'); }
  if (d.time_to_submit != null && d.time_to_submit < 800) { risk += 1; signals.push('Submitted faster than a person can'); }
  if (!d.js_enabled) { risk += 1; signals.push('The browser never ran the page script'); }
  return { triggered: risk >= 3, score: round(Math.min(risk / 5, 1)), signals };
}

export function check(d) {
  const b = behaviour(d), h = honeypot(d);
  let raw = h.score * WEIGHTS.honeypot + b.score * WEIGHTS.behaviour;
  if (h.triggered) raw = Math.max(raw, 0.85);
  if (d.password_pasted) raw = Math.max(raw, 0.42);
  const score = round(raw);
  const action = score <= 0.20 ? 'Allow' : score <= 0.59 ? 'Challenge' : 'Block';
  return { score, action, behaviour: b, honeypot: h };
}
