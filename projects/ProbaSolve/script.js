/* ---------------------- script.js (cleaned) ---------------------- */
/* Utilities */
const $ = id => document.getElementById(id);

//random generator helper
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// For probabilities between 0 and 1 with decimals
function randomProb() {
  return Math.random().toFixed(2); // returns 0.00 → 1.00
}

/* Small helpers */
function clamp(x, lo = 0, hi = 1) { if (x === null || isNaN(x)) return null; return Math.max(lo, Math.min(hi, x)); }
function roundNum(n, p = 6) { if (n === null || n === undefined || isNaN(n)) return '—'; return Number(Math.round(n * Math.pow(10, p)) / Math.pow(10, p)); }
function roundStr(n, p = 6) { const r = roundNum(n, p); return r === '—' ? '—' : r.toString(); }

/* parse input: decimal, fraction "a/b", percent "25%" */
function parseProbInput(raw) {
  if (raw === undefined || raw === null) return null;
  raw = String(raw).trim();
  if (raw === '') return null;
  if (raw.endsWith('%')) {
    const n = parseFloat(raw.slice(0, -1));
    return isNaN(n) ? null : clamp(n / 100, 0, 1);
  }
  if (raw.includes('/')) {
    const parts = raw.split('/');
    if (parts.length === 2) {
      const a = parseFloat(parts[0].trim()), b = parseFloat(parts[1].trim());
      if (!isNaN(a) && !isNaN(b) && b !== 0) return clamp(a / b, 0, 1);
    }
    return null;
  }
  const n = parseFloat(raw);
  return isNaN(n) ? null : clamp(n, 0, 1);
}

/* decimal -> near fraction (mediant approximation) */
function decimalToFraction(x, maxDen = 1000) {
  if (x === null || isNaN(x)) return null;
  if (x === 0) return [0, 1];
  let sign = x < 0 ? -1 : 1;
  x = Math.abs(x);
  let lower_n = 0, lower_d = 1, upper_n = 1, upper_d = 0;
  while (true) {
    const mediant_n = lower_n + upper_n, mediant_d = lower_d + upper_d;
    if (mediant_d > maxDen) break;
    if (mediant_n / mediant_d < x) { lower_n = mediant_n; lower_d = mediant_d; }
    else { upper_n = mediant_n; upper_d = mediant_d; }
  }
  const lower = lower_n / lower_d, upper = upper_n / upper_d;
  const pick = (Math.abs(x - lower) < Math.abs(upper - x)) ? [lower_n, lower_d] : [upper_n, upper_d];
  return [pick[0] * sign, pick[1]];
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function friendlyFrac(x) {
  if (x === null || x === '—' || isNaN(Number(x))) return '—';
  const res = decimalToFraction(Number(x), 500);
  if (!res) return '—';
  let [n, d] = res;
  const g = gcd(Math.abs(n), Math.abs(d));
  n = n / g; d = d / g;
  return `${n}/${d}`;
}
function fmt(val) {
  if (val === null || val === undefined || isNaN(Number(val))) return '—';
  const dec = roundNum(Number(val), 6);
  const frac = friendlyFrac(dec);
  return `${dec} (${frac})`;
}

/* ---------------------- Tabs & theme ---------------------- */
const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
const panels = Array.from(document.querySelectorAll('.panel'));
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    panels.forEach(p => p.classList.remove('active'));
    const el = document.getElementById(target);
    if (el) el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const home = $('home');
  if (home) home.classList.add('active');
});

/* Theme toggle (simple) */
const themeToggle = $('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => document.body.classList.toggle('light'));
}
/* ---------------------- LESSON 1 (Discrete Probability) ---------------------- */
const l1_compute_btn = $('l1_compute');
const l1_clear_btn = $('l1_clear');
// Lesson 1: Discrete Probability
const l1_generate_btn = $('l1_generate');
if (l1_generate_btn) {
  l1_generate_btn.addEventListener('click', () => {
    const nS = randomInt(2, 100);         // total outcomes 2–20
    const nE = randomInt(1, nS);         // favorable outcomes ≤ nS

    $('l1_nS').value = nS;
    $('l1_nE').value = nE;

    l1_compute_btn.click(); // auto-compute
  });
}
if (l1_compute_btn) {
  l1_compute_btn.addEventListener('click', () => {
    const nE_raw = $('l1_nE')?.value || '';
    const nS_raw = $('l1_nS')?.value || '';

    let nE = nE_raw.trim() !== '' ? Number(nE_raw) : null;
    let nS = nS_raw.trim() !== '' ? Number(nS_raw) : null;

    const steps = [];
    let resultText = '';

    // Compute P(E)
    let pE = null;
    if (!isNaN(nE) && !isNaN(nS) && nS > 0) {
      pE = clamp(nE / nS, 0, 1);
      steps.push(`P(E) = n(E)/n(S) = ${nE}/${nS} = ${fmt(pE)}`);
    }

    // Compute complement P(E')
    let pEcomp = null;
    if (pE !== null) {
      pEcomp = clamp(1 - pE, 0, 1);
      steps.push(`P(E') = 1 − P(E) = 1 − ${roundStr(pE)} = ${fmt(pEcomp)}`);
    }

    // Combine results (show decimal, percent, fraction)
// Lesson 1
if (pE !== null) {
  $('l1_out_value').innerHTML = `
    Decimal: ${roundStr(pE)} <br>
    Percent: ${(pE*100).toFixed(2)}% <br>
    Fraction: ${friendlyFrac(pE)}
  `;
}




    // Write steps
    const ol = $('l1_out_steps');
    ol.innerHTML = '';
    if (steps.length) {
      steps.forEach(step => {
        const li = document.createElement('li');
        li.innerHTML = step;
        ol.appendChild(li);
      });
    } else {
      const li = document.createElement('li');
      li.textContent = 'Error: Input not valid'
      ol.appendChild(li);
    }
  });
}

if (l1_clear_btn) {
  l1_clear_btn.addEventListener('click', () => {
    ['l1_nE', 'l1_nS'].forEach(id => { if ($(id)) $(id).value = ''; });
    $('l1_out_value').textContent = '—';
    $('l1_out_steps').innerHTML = '';
  });
}

/* ---------------------- LESSON 2 (Conditional Probability) ---------------------- */
const l2_compute_btn = $('l2_compute');
const l2_clear_btn = $('l2_clear');

// Lesson 2: Conditional Probability
const l2_generate_btn = $('l2_generate');
if (l2_generate_btn) {
  l2_generate_btn.addEventListener('click', () => {
    const pE = parseFloat(randomProb());
    const pF = parseFloat(randomProb());
    const maxEF = Math.min(pE, pF);
    const pEF = parseFloat((Math.random() * maxEF).toFixed(2));

    $('l2_input1').value = roundStr(pE);
    $('l2_input2').value = roundStr(pF);
    $('l2_input3').value = roundStr(pEF);

    l2_compute_btn.click(); // auto-compute
  });
}

if (l2_compute_btn) {
  l2_compute_btn.addEventListener('click', () => {
    const pE = parseProbInput($('l2_input1')?.value);     // P(E)
    const pF = parseProbInput($('l2_input2')?.value);     // P(F)
    let pEF = parseProbInput($('l2_input3')?.value);      // P(E ∩ F)

    const steps = [];
    let result = null;

    if (pE !== null && pF !== null) {
      // If intersection is not provided, ask user to enter P(E ∪ F) to calculate it
      if (pEF === null) {
        steps.push("P(E ∩ F) not provided. Use formula: P(E ∩ F) = P(E) + P(F) - P(E ∪ F)");
        const pEUF_raw = prompt("Enter P(E ∪ F) to compute P(E ∩ F):");
        const pEUF = parseProbInput(pEUF_raw);
        if (pEUF !== null) {
          pEF = pE + pF - pEUF;
          steps.push(`P(E ∩ F) = P(E) + P(F) - P(E ∪ F) = ${roundStr(pE)} + ${roundStr(pF)} - ${roundStr(pEUF)} = ${roundStr(pEF)}`);
        }
      }

      if (pEF !== null && pF !== 0) {
        result = pEF / pF;
        steps.push(`Conditional Probability: P(E|F) = P(E ∩ F) / P(F)`);
        steps.push(`P(E|F) = ${roundStr(pEF)} / ${roundStr(pF)} = ${fmt(result)}`);
      } else {
        steps.push("Error: Invalid inputs or P(F) = 0.");
      }
    } else {
      steps.push("Error: Please input valid probabilities for P(E) and P(F).");
    }

    // Output result
    $('l2_out_value').innerHTML = result !== null ? `
      Decimal: ${roundStr(result)} <br>
      Percent: ${(result*100).toFixed(2)}% <br>
      Fraction: ${friendlyFrac(result)}
    ` : '—';

    // Output steps
    const ol = $('l2_out_steps');
    ol.innerHTML = '';
    steps.forEach(step => {
      const li = document.createElement('li');
      li.innerHTML = step;
      ol.appendChild(li);
    });
  });
}

if (l2_clear_btn) {
  l2_clear_btn.addEventListener('click', () => {
    ['l2_input1','l2_input2','l2_input3'].forEach(id => { if ($(id)) $(id).value = ''; });
    $('l2_out_value').textContent = '—';
    $('l2_out_steps').innerHTML = '';
  });
}




/* ---------------------- LESSON 3 (Bayesian Probability) ---------------------- */
const l3_compute_btn = $('l3_compute');
const l3_clear_btn = $('l3_clear');

if (l3_compute_btn) {
  l3_compute_btn.addEventListener('click', () => {
    // Read inputs
    const pF = parseProbInput($('l3_input1')?.value);       // P(F)
    const pE_given_F = parseProbInput($('l3_input2')?.value); // P(E|F)
    const pE_given_Fc = parseProbInput($('l3_input3')?.value); // P(E|F')

    const steps = [];
    let result = null;

    if (pF !== null && pE_given_F !== null && pE_given_Fc !== null) {
      const pFc = 1 - pF;   // P(F')

      // Bayes formula: P(F|E) = [P(F) * P(E|F)] / [P(F)*P(E|F) + P(F')*P(E|F')]
      const numerator = pF * pE_given_F;
      const denominator = (pF * pE_given_F) + (pFc * pE_given_Fc);
      result = numerator / denominator;

      // Step-by-step explanation
      steps.push(`Step 1: P(F') = 1 - P(F) = ${roundStr(pFc)}`);
      steps.push(`Step 2: Numerator = P(F) × P(E|F) = ${roundStr(pF)} × ${roundStr(pE_given_F)} = ${roundStr(numerator)}`);
      steps.push(`Step 3: Denominator = P(F)×P(E|F) + P(F')×P(E|F')`);
      steps.push(`        = ${roundStr(pF)}×${roundStr(pE_given_F)} + ${roundStr(pFc)}×${roundStr(pE_given_Fc)}`);
      steps.push(`        = ${roundStr(denominator)}`);
      steps.push(`Step 4: P(F|E) = Numerator / Denominator = ${fmt(result)}`);
    } else {
      steps.push("Error: Please input valid probabilities.");
    }

    // Output result in decimal, percent, fraction
    $('l3_out_value').innerHTML = result !== null ? `
      Decimal: ${roundStr(result)} <br>
      Percent: ${(result*100).toFixed(2)}% <br>
      Fraction: ${friendlyFrac(result)}
    ` : '—';

    // Output step-by-step explanation
    const ol = $('l3_out_steps');
    ol.innerHTML = '';
    steps.forEach(step => {
      const li = document.createElement('li');
      li.innerHTML = step;
      ol.appendChild(li);
    });
  });
}

if (l3_clear_btn) {
  l3_clear_btn.addEventListener('click', () => {
    ['l3_input1','l3_input2','l3_input3'].forEach(id => { if ($(id)) $(id).value = ''; });
    $('l3_out_value').textContent = '—';
    $('l3_out_steps').innerHTML = '';
  });
}

/* ---------------------- Random Problem Generator ---------------------- */
const l3_generate_btn = $('l3_generate');
if (l3_generate_btn) {
  l3_generate_btn.addEventListener('click', () => {
    $('l3_input1').value = randomProb();  // P(F)
    $('l3_input2').value = randomProb();  // P(E|F)
    $('l3_input3').value = randomProb();  // P(E|F')

    // Auto-compute after generating
    l3_compute_btn.click();
  });
}

/* ---------------------- Notes ---------------------- */
// Inputs for Lesson 3:
//   l3_input1 -> P(F)
//   l3_input2 -> P(E|F)
//   l3_input3 -> P(E|F')
// Outputs:
//   l3_out_value -> result in decimal, percent, fraction
//   l3_out_steps -> detailed calculation steps
// Helper functions $(), parseProbInput(), roundStr(), fmt(), friendlyFrac() should already exist.


// Make home cards clickable like tabs
document.querySelectorAll('.info-card.clickable').forEach(card => {
  card.addEventListener('click', () => {
    const target = card.dataset.target;
    if (!target) return;
    // Hide all panels
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    // Show target panel
    const el = document.getElementById(target);
    if (el) el.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});












