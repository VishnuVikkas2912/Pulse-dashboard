// ── Config ──────────────────────────────────────────────
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const SOURCES = [
  { name: 'Organic Search', pct: 38, color: '#58A6FF' },
  { name: 'Direct',         pct: 25, color: '#3FB950' },
  { name: 'Social Media',   pct: 19, color: '#BC8CFF' },
  { name: 'Referral',       pct: 11, color: '#FFA657' },
  { name: 'Email',          pct:  7, color: '#D29922' },
];

const EVENTS = [
  { name: 'User Signup',     icon: '👤', bg: 'rgba(88,166,255,.15)',  statuses: ['success', 'info'] },
  { name: 'Plan Upgrade',    icon: '⬆️',  bg: 'rgba(63,185,80,.15)',  statuses: ['success'] },
  { name: 'API Request',     icon: '⚡',  bg: 'rgba(210,153,34,.15)', statuses: ['success', 'warning', 'error'] },
  { name: 'Payment',         icon: '💳',  bg: 'rgba(63,185,80,.15)',  statuses: ['success', 'error'] },
  { name: 'Export',          icon: '📤',  bg: 'rgba(188,140,255,.15)',statuses: ['success', 'info'] },
  { name: 'Login',           icon: '🔑',  bg: 'rgba(88,166,255,.15)', statuses: ['success', 'warning'] },
  { name: 'Password Reset',  icon: '🔒',  bg: 'rgba(248,81,73,.15)',  statuses: ['success', 'info'] },
  { name: 'Data Sync',       icon: '🔄',  bg: 'rgba(210,153,34,.15)', statuses: ['success', 'warning'] },
];

const REGIONS = ['US-West', 'EU-Central', 'AP-Southeast', 'US-East', 'SA-Brazil'];
const USERS   = ['alex_k', 'maria_g', 'john.doe', 'priya_s', 'tom.w', 'chen_l', 'sara_m', 'dev_ops'];

// ── Helpers ──────────────────────────────────────────────
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = arr => arr[rand(0, arr.length - 1)];

function timeAgo(secAgo) {
  if (secAgo < 60)  return `${secAgo}s ago`;
  if (secAgo < 3600) return `${Math.floor(secAgo / 60)}m ago`;
  return `${Math.floor(secAgo / 3600)}h ago`;
}

// ── Animated Counter ──────────────────────────────────────
function animateCounter(el) {
  const target  = parseInt(el.dataset.target, 10);
  const prefix  = el.dataset.prefix  || '';
  const suffix  = el.dataset.suffix  || '';
  const decimal = el.dataset.decimal === 'true';
  const duration = 1400;
  const start    = performance.now();

  const format = n => {
    if (decimal) return (n / 100).toFixed(2);
    return n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n.toString();
  };

  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = prefix + format(Math.round(ease * target)) + suffix;
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = prefix + format(target) + suffix;
  }
  requestAnimationFrame(step);
}

// ── Sparklines ────────────────────────────────────────────
function buildSparkline(containerId, color) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const data = Array.from({ length: 14 }, () => rand(20, 100));
  const max  = Math.max(...data);
  data.forEach(v => {
    const bar = document.createElement('div');
    bar.className = 'spark-bar';
    bar.style.height      = (v / max * 100) + '%';
    bar.style.background  = color;
    bar.style.borderRadius = '2px 2px 0 0';
    el.appendChild(bar);
  });
}

// ── Bar Chart ─────────────────────────────────────────────
let barData = DAYS.map(() => ({
  req: rand(120, 400),
  ok:  rand(80, 300),
}));

function renderBarChart() {
  const chart  = document.getElementById('bar-chart');
  const labels = document.getElementById('bar-labels');
  const maxVal = Math.max(...barData.map(d => d.req));

  chart.innerHTML  = '';
  labels.innerHTML = '';

  barData.forEach((d, i) => {
    const group = document.createElement('div');
    group.className = 'bar-group';

    const b1 = document.createElement('div');
    b1.className = 'bar';
    b1.style.background = '#58A6FF';
    b1.style.height = (d.req / maxVal * 100) + '%';
    b1.title = `Requests: ${d.req}`;

    const b2 = document.createElement('div');
    b2.className = 'bar';
    b2.style.background = '#3FB950';
    b2.style.height = (d.ok / maxVal * 100) + '%';
    b2.title = `Success: ${d.ok}`;

    group.appendChild(b1);
    group.appendChild(b2);
    chart.appendChild(group);

    const lbl = document.createElement('div');
    lbl.className = 'bar-label';
    lbl.textContent = DAYS[i];
    labels.appendChild(lbl);
  });
}

function tickBarChart() {
  const todayIdx = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
  barData[todayIdx].req += rand(1, 8);
  barData[todayIdx].ok  += rand(1, 6);
  renderBarChart();
}

// ── Donut Chart ───────────────────────────────────────────
function renderDonut() {
  const canvas = document.getElementById('donut-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cx = 90, cy = 90, r = 70, inner = 46;
  const TAU = Math.PI * 2;

  let start = -Math.PI / 2;
  ctx.clearRect(0, 0, 180, 180);

  SOURCES.forEach(s => {
    const slice = (s.pct / 100) * TAU;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, start + slice);
    ctx.arc(cx, cy, inner, start + slice, start, true);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    start += slice;
  });

  // Gap lines
  start = -Math.PI / 2;
  SOURCES.forEach(s => {
    const slice = (s.pct / 100) * TAU;
    ctx.beginPath();
    ctx.moveTo(
      cx + inner * Math.cos(start),
      cy + inner * Math.sin(start)
    );
    ctx.lineTo(
      cx + r * Math.cos(start),
      cy + r * Math.sin(start)
    );
    ctx.strokeStyle = '#0D1117';
    ctx.lineWidth = 2;
    ctx.stroke();
    start += slice;
  });

  // Legend
  const legend = document.getElementById('donut-legend');
  legend.innerHTML = '';
  SOURCES.forEach(s => {
    legend.innerHTML += `
      <div class="donut-item">
        <span class="donut-swatch" style="background:${s.color}"></span>
        <span class="donut-name">${s.name}</span>
        <span class="donut-pct">${s.pct}%</span>
      </div>`;
  });
}

// ── Activity Table ────────────────────────────────────────
function buildRow() {
  const evt    = pick(EVENTS);
  const status = pick(evt.statuses);
  const secAgo = rand(2, 3540);
  return { evt, status, region: pick(REGIONS), user: pick(USERS), secAgo };
}

function renderRows(rows) {
  const tbody = document.getElementById('activity-body');
  tbody.innerHTML = '';
  rows.forEach((r, i) => {
    const tr = document.createElement('tr');
    tr.style.animationDelay = `${i * 30}ms`;
    tr.innerHTML = `
      <td>
        <div class="event-name">
          <div class="event-icon" style="background:${r.evt.bg}">${r.evt.icon}</div>
          ${r.evt.name}
        </div>
      </td>
      <td class="td-mono">@${r.user}</td>
      <td>${r.region}</td>
      <td><span class="status-pill ${r.status}">${r.status}</span></td>
      <td class="td-mono">${timeAgo(r.secAgo)}</td>
    `;
    tbody.appendChild(tr);
  });
}

let tableRows = Array.from({ length: 10 }, buildRow);

function refreshTable() {
  // Prepend a fresh row, drop oldest
  tableRows.unshift(buildRow());
  tableRows = tableRows.slice(0, 10);
  renderRows(tableRows);
}

// ── Last Updated ──────────────────────────────────────────
function tickTimestamp() {
  const el = document.getElementById('last-updated');
  if (el) el.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Counters
  document.querySelectorAll('.kpi-value').forEach(el => animateCounter(el));

  // Sparklines
  buildSparkline('spark-revenue', '#58A6FF');
  buildSparkline('spark-users',   '#3FB950');
  buildSparkline('spark-conv',    '#F85149');
  buildSparkline('spark-session', '#BC8CFF');

  // Charts
  renderBarChart();
  renderDonut();

  // Table
  renderRows(tableRows);

  // Refresh button
  document.getElementById('refresh-btn').addEventListener('click', refreshTable);

  // Nav tabs (visual only)
  document.querySelectorAll('.nav-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Live ticks
  tickTimestamp();
  setInterval(tickTimestamp, 1000);
  setInterval(tickBarChart,  4000);
  setInterval(refreshTable,  6000);
});
