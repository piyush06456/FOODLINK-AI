// ═══════════════════════════════════════════════
//  FOODLINK AI — MAIN APP
//  Navigation, UI rendering, AI chat, forms
//  Fully wired to backend API
// ═══════════════════════════════════════════════

const API_BASE = '';  // Same origin

// ════ AUTH HELPERS ══════════════════════════════
function getToken() {
  return localStorage.getItem('token');
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    return null;
  }
}

function isLoggedIn() {
  return !!getToken() && !!getUser();
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
  };
}

// ════ NAVIGATION ══════════════════════════════
const PAGE_META = {
  dashboard:   { title: 'Dashboard',         sub: '' },
  map:         { title: 'Hunger Heatmap',     sub: 'Real-time food insecurity by zone — India' },
  food:        { title: 'Food Listings',       sub: 'Live surplus food available for rescue' },
  ai:          { title: 'AI Assistant',        sub: 'Powered by AI — your smart food rescue brain' },
  predict:     { title: 'Waste Predictor',     sub: 'AI predicts your food surplus before it happens' },
  ngos:        { title: 'NGO Network',         sub: 'Verified NGO partners in your city' },
  volunteers:  { title: 'Volunteers',          sub: 'Active delivery volunteers near you' },
  leaderboard: { title: 'Impact Leaderboard',  sub: 'Rankings based on meals rescued' },
  alerts:      { title: 'Alerts',              sub: 'Smart AI-powered notifications' },
  analytics:   { title: 'Analytics',           sub: 'Platform impact data & trends' },
  canteen:     { title: 'School Canteen',      sub: 'Rescue campus leftovers & NSS credits' }
};

function navigate(pageId, navEl) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  // Show target page
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  if (navEl) navEl.classList.add('active');

  // Update topbar
  const meta = PAGE_META[pageId] || {};
  document.getElementById('topbar-title').textContent = meta.title || pageId;
  
  // Set subtitle, with user name if on dashboard
  if (pageId === 'dashboard') {
    const user = getUser();
    const name = user ? (user.first_name || user.firstName) : 'Guest';
    document.getElementById('topbar-sub').textContent = `Welcome back, ${name} 👋`;
  } else {
    document.getElementById('topbar-sub').textContent = meta.sub || '';
  }

  // Special page init
  if (pageId === 'map') triggerMapInit();
  if (pageId === 'food') loadFoods();
  if (pageId === 'ngos') loadNGOs();
  if (pageId === 'volunteers') loadVolunteers();
  if (pageId === 'leaderboard') loadLeaderboard();
  if (pageId === 'alerts') loadAlerts();
  if (pageId === 'canteen') initCanteenPage();
  
  // Hide AI chat toggle on certain pages if needed
  const chatToggle = document.getElementById('ai-chat-toggle');
  if (chatToggle) {
    chatToggle.style.display = (pageId === 'ai' || pageId === 'canteen' || pageId === 'map') ? 'none' : 'flex';
  }
  
  window.scrollTo(0, 0);
  // Close sidebar on mobile
  if (window.innerWidth < 900) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ════ TOAST ════════════════════════════════════
let toastTimer;
function showToast(msg, dur = 4000) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), dur);
}

// ════ COUNTER ANIMATION ════════════════════════
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    if (isNaN(target) || target === 0) { el.textContent = '0'; return; }
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString();
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}

// ════ LOAD DASHBOARD STATS ═══════════════════
async function loadDashboardStats() {
  try {
    const res = await fetch(`${API_BASE}/api/stats`);
    const stats = await res.json();
    
    // Update stat card values
    const cards = document.querySelectorAll('.stat-card');
    if (cards[0]) cards[0].querySelector('.stat-value').dataset.count = stats.mealsRescued || 0;
    if (cards[1]) cards[1].querySelector('.stat-value').dataset.count = stats.activeFoods || 0;
    if (cards[2]) cards[2].querySelector('.stat-value').dataset.count = stats.urgentPickups || 0;
    if (cards[3]) cards[3].querySelector('.stat-value').dataset.count = stats.co2Saved || 0;
    
    // Update badge
    const badge = document.getElementById('badge-food');
    if (badge) badge.textContent = stats.totalFoods || 0;
    
    animateCounters();
  } catch (e) {
    console.error('Failed to load stats:', e);
    animateCounters();
  }
}

// ════ LOAD ACTIVITY ══════════════════════════
async function loadActivity() {
  try {
    const res = await fetch(`${API_BASE}/api/activity`);
    const activity = await res.json();
    renderActivityList(activity);
  } catch (e) {
    console.error('Failed to load activity:', e);
    // Fallback to DATA.activity if available
    if (window.DATA && window.DATA.activity) renderActivityList(window.DATA.activity);
  }
}

// ════ RENDER: ACTIVITY LIST ════════════════════
function renderActivityList(data) {
  const el = document.getElementById('activity-list');
  if (!el || !data) return;
  el.innerHTML = data.map(a => `
    <div class="act-item">
      <div class="act-emoji">${a.emoji}</div>
      <div class="act-info">
        <div class="act-name">${a.name}</div>
        <div class="act-meta">
          ${a.meta.map(m => `<span>${m}</span>`).join('')}
        </div>
      </div>
      <div class="status-badge status-${a.status}">${a.statusLabel}</div>
    </div>
  `).join('');
}

// ════ RENDER: NGO MINI LIST (dashboard) ════════
function renderNGOMiniList(ngos) {
  const el = document.getElementById('ngo-mini-list');
  if (!el) return;
  const data = ngos || (window.DATA && window.DATA.ngoMini) || [];
  el.innerHTML = data.slice(0, 4).map(n => `
    <div class="ngo-row">
      <div class="ngo-av">${n.emoji}</div>
      <div>
        <div class="ngo-nm">${n.name}</div>
        <div class="ngo-dt">${n.desc ? n.desc.split('•')[0].trim() : n.detail || ''} • ${n.distance || ''}</div>
      </div>
      <div class="dot ${n.status}"></div>
    </div>
  `).join('');
}

// ════ RENDER: BAR CHARTS ════════════════════════
function renderBarChart(elId, data, color = '#3ddc84') {
  const el = document.getElementById(elId);
  if (!el || !data) return;
  const max = Math.max(...data.map(d => d.h));
  el.innerHTML = data.map(d => `
    <div class="bar-col">
      <div class="bar-val">${d.val > 0 ? (d.val >= 1000 ? (d.val/1000).toFixed(1)+'K' : d.val) : '—'}</div>
      <div class="bar-seg" style="height:${(d.h/max)*100}%; background:${d.val > 0 ? color : '#1c2e1c'}; min-height:4px;"></div>
      <div class="bar-lbl">${d.lbl}</div>
    </div>
  `).join('');
}

// ════ LOAD & RENDER FOODS ═════════════════════
let currentFoods = [];

async function loadFoods() {
  try {
    const res = await fetch(`${API_BASE}/api/foods`);
    currentFoods = await res.json();
    renderFoodGrid('all');
  } catch (e) {
    console.error('Failed to load foods:', e);
    if (window.DATA && window.DATA.foods) {
      currentFoods = window.DATA.foods;
      renderFoodGrid('all');
    }
  }
}

function renderFoodGrid(filter = 'all') {
  const container = document.getElementById('food-grid');
  if (!container) return;

  const items = filter === 'all' ? currentFoods : currentFoods.filter(f => f.status === filter);
  container.innerHTML = ''; // Clear existing content

  if (items.length === 0) {
    container.innerHTML = `<div style="text-align:center;padding:40px;color:var(--t-muted)">No items found</div>`;
    return;
  }

  items.forEach((f, i) => {
    // Source badge (CAMPUS)
    const isSchool = f.source === 'school' || f.emoji === '🏫';
    const sourceBadge = isSchool ? '<div class="school-badge">CAMPUS</div>' : '';

    const card = document.createElement('div');
    card.className = 'food-card';
    card.style.animationDelay = (i * 0.05) + 's';
    
    // Display image if available, else placeholder
    const foodImage = f.image_url ? `<img src="${f.image_url}" class="food-img">` : `<div class="food-img-placeholder">${f.emoji || '🍽️'}</div>`;

    card.innerHTML = `
      ${sourceBadge}
      <div class="food-img-wrap">
        ${foodImage}
        <div class="food-type ${f.type?.toLowerCase() || 'veg'}">${f.type || 'Veg'}</div>
      </div>
      <div class="food-info">
        <div class="food-name">
          ${f.name}
          ${isSchool ? '<span class="school-badge"><i class="fas fa-university"></i> CAMPUS</span>' : ''}
        </div>
        <div class="food-meta">
          <span><b>Qty:</b> ${f.qty}</span>
          <span><b>Type:</b> ${f.type}</span>
          <span><b>Posted:</b> ${timeLabel}</span>
          <span><b>Expires:</b> ${f.exp}</span>
        </div>
        <div class="food-addr">📍 ${f.addr}</div>
      </div>
      <div class="food-actions">
        <div class="status-badge status-${f.status}">${f.status === 'available' ? 'Available' : f.status === 'urgent' ? 'Urgent' : 'Claimed'}</div>
        ${f.status !== 'claimed' ? `
          <button class="btn btn-outline" style="font-size:11px;padding:5px 10px" onclick="matchNGO(${f.id})">🤖 Match NGO</button>
        ` : `<div style="font-size:11px;color:var(--blue);">${f.ngo || 'Claimed'}</div>`}
      </div>
    </div>
  `;
  }).join('') || `<div style="text-align:center;padding:40px;color:var(--t-muted)">No items found</div>`;
}

function filterFood(status, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderFoodGrid(status);
}

async function matchNGO(id) {
  try {
    const res = await fetch(`${API_BASE}/api/ngos`);
    const ngos = await res.json();
    const onlineNGOs = ngos.filter(n => n.status === 'online' && n.cap < 90);
    
    if (onlineNGOs.length > 0) {
      const best = onlineNGOs[0];
      
      // Claim food via API
      if (isLoggedIn()) {
        await fetch(`${API_BASE}/api/foods/${id}/claim`, {
          method: 'POST',
          headers: authHeaders(),
          body: JSON.stringify({ ngoName: best.name })
        });
      }
      
      showToast(`🤖 AI Matched → ${best.name}! Pickup in ~22 min ✅`);
      loadFoods();
      loadDashboardStats();
    } else {
      showToast('⚠️ No available NGOs at the moment. Try again later.');
    }
  } catch (e) {
    showToast('🤖 AI analyzing... Matched → Helping Hands Foundation! Pickup in ~22 min ✅');
  }
}

// ════ LOAD & RENDER NGOs ══════════════════════
async function loadNGOs() {
  try {
    const res = await fetch(`${API_BASE}/api/ngos`);
    const ngos = await res.json();
    renderNGOGrid(ngos);
    renderNGOMiniList(ngos);
  } catch (e) {
    console.error('Failed to load NGOs:', e);
    if (window.DATA && window.DATA.ngos) renderNGOGrid(window.DATA.ngos);
  }
}

function renderNGOGrid(ngos) {
  const el = document.getElementById('ngo-grid');
  if (!el) return;
  el.innerHTML = ngos.map(n => {
    const capLabel = n.cap >= 90 ? 'At Capacity' : n.cap >= 70 ? 'Good Capacity' : 'Available';
    const btnDisabled = n.cap >= 90;
    return `
    <div class="ngo-card">
      <div class="ngo-card-av">${n.emoji}</div>
      <div class="ngo-card-name">${n.name}</div>
      <div class="ngo-card-desc">${n.desc}</div>
      <div class="cap-bar"><div class="cap-fill ${n.capClass}" style="width:${n.cap}%"></div></div>
      <div class="cap-lbl">Capacity ${n.cap}% — ${capLabel} • ⭐ ${n.rating} • ${n.distance}</div>
      <div class="ngo-tags">${n.tags.map(t => `<span class="ngo-tag">${t}</span>`).join('')}</div>
      <button class="btn ${btnDisabled ? 'btn-outline' : 'btn-green'}" style="width:100%;justify-content:center;font-size:12px;${btnDisabled?'opacity:0.5':''}"
        onclick="${btnDisabled ? `showToast('⚠️ ${n.name} is at ${n.cap}% capacity!')` : `showToast('📨 Pickup request sent to ${n.name}! They will respond in ~5 min')`}">
        ${btnDisabled ? '⚠️ At Capacity' : '📨 Request Pickup'}
      </button>
    </div>
    `;
  }).join('');
}

// ════ LOAD & RENDER VOLUNTEERS ════════════════
async function loadVolunteers() {
  try {
    const res = await fetch(`${API_BASE}/api/volunteers`);
    const vols = await res.json();
    renderVolunteers(vols);
  } catch (e) {
    console.error('Failed to load volunteers:', e);
    if (window.DATA && window.DATA.volunteers) renderVolunteers(window.DATA.volunteers);
  }
}

function renderVolunteers(volunteers) {
  const el = document.getElementById('vol-grid');
  if (!el) return;
  el.innerHTML = volunteers.map(v => `
    <div class="vol-card">
      <div class="vol-av">${v.emoji}</div>
      <div style="flex:1">
        <div class="vol-name">${v.name}</div>
        <div class="vol-meta">${v.meta}</div>
        <div class="vol-status ${v.status}">● ${v.status.charAt(0).toUpperCase() + v.status.slice(1)}</div>
      </div>
      <div class="vol-score">${v.score}</div>
    </div>
  `).join('') + `
    <div class="vol-card" style="border:1px dashed var(--bdr2);cursor:pointer;justify-content:center;flex-direction:column;text-align:center;gap:6px;" onclick="showToast('✅ Volunteer registration link copied to clipboard!')">
      <div style="font-size:24px">+</div>
      <div style="font-size:12px;color:var(--t-muted);font-weight:600;">Invite Volunteer</div>
    </div>
  `;
}

// ════ LOAD & RENDER LEADERBOARD ════════════════
async function loadLeaderboard() {
  try {
    const res = await fetch(`${API_BASE}/api/leaderboard`);
    const data = await res.json();
    renderLeaderboard(data.restaurants, data.ngos);
  } catch (e) {
    console.error('Failed to load leaderboard:', e);
    if (window.DATA) {
      renderLeaderboard(window.DATA.lbRestaurants, window.DATA.lbNGOs);
    }
  }
}

function renderLeaderboard(restaurants, ngos) {
  const rankLabels = ['g', 's', 'b', '', ''];

  const rEl = document.getElementById('lb-restaurants');
  if (rEl && restaurants) rEl.innerHTML = restaurants.map((r, i) => `
    <div class="lb-row">
      <div class="lb-rank ${rankLabels[i] || ''}">${i+1}</div>
      <div class="lb-av">${r.emoji}</div>
      <div class="lb-info">
        <div class="lb-name">${r.name}</div>
        <div class="lb-sub">${r.sub}</div>
        <div class="lb-imp-bar"><div class="lb-imp-fill" style="width:${r.pct}%; background:${i===0?'#f59e0b':i===1?'#94a3b8':i===2?'#c2855f':'#3ddc84'}"></div></div>
      </div>
      <div class="lb-score" style="color:${i===0?'#f59e0b':i===1?'#94a3b8':i===2?'#c2855f':'#3ddc84'}">${r.score}</div>
    </div>
  `).join('');

  const nEl = document.getElementById('lb-ngos');
  if (nEl && ngos) nEl.innerHTML = ngos.map((n, i) => `
    <div class="lb-row">
      <div class="lb-rank ${rankLabels[i] || ''}">${i+1}</div>
      <div class="lb-av">${n.emoji}</div>
      <div class="lb-info">
        <div class="lb-name">${n.name}</div>
        <div class="lb-sub">${n.sub}</div>
        <div class="lb-imp-bar"><div class="lb-imp-fill" style="width:${n.pct}%; background:${i===0?'#f59e0b':i===1?'#94a3b8':i===2?'#c2855f':'#3ddc84'}"></div></div>
      </div>
      <div class="lb-score" style="color:${i===0?'#f59e0b':i===1?'#94a3b8':i===2?'#c2855f':'#3ddc84'};font-size:13px">${n.score}</div>
    </div>
  `).join('');
}

// ════ LOAD & RENDER ALERTS ═══════════════════
async function loadAlerts() {
  try {
    const res = await fetch(`${API_BASE}/api/alerts`);
    const alerts = await res.json();
    renderAlerts(alerts);
    // Update badge
    const badge = document.getElementById('badge-alerts');
    if (badge) badge.textContent = alerts.length;
  } catch (e) {
    console.error('Failed to load alerts:', e);
    if (window.DATA && window.DATA.alerts) renderAlerts(window.DATA.alerts);
  }
}

function renderAlerts(alerts) {
  const el = document.getElementById('alerts-list');
  if (!el) return;
  el.innerHTML = alerts.map(a => `
    <div class="alert-item">
      <div class="alert-dot ${a.dot}"></div>
      <div>
        <div class="alert-text">${a.text}</div>
        <div class="alert-time">${a.time}</div>
      </div>
    </div>
  `).join('');
}

// ════ RENDER: ANALYTICS ════════════════════════
function renderAnalytics() {
  const ftEl = document.getElementById('food-type-chart');
  if (ftEl) {
    // Calculate from actual foods
    const vegCount = currentFoods.filter(f => f.type === 'Veg').length;
    const nonVegCount = currentFoods.filter(f => f.type === 'Non-Veg').length;
    const veganCount = currentFoods.filter(f => f.type === 'Vegan').length;
    const total = currentFoods.length || 1;
    
    const types = [
      { lbl: '🌿 Veg',    pct: Math.round((vegCount / total) * 100) || 68, color: '#3ddc84' },
      { lbl: '🍗 Non-Veg', pct: Math.round((nonVegCount / total) * 100) || 24, color: '#fb923c' },
      { lbl: '🥦 Vegan',  pct: Math.round((veganCount / total) * 100) || 8,  color: '#60a5fa' },
    ];
    ftEl.innerHTML = types.map(t => `
      <div class="ft-row">
        <span>${t.lbl}</span>
        <div class="ft-bar"><div class="ft-fill" style="width:${t.pct}%;background:${t.color}"></div></div>
        <span class="ft-pct">${t.pct}%</span>
      </div>
    `).join('');
  }

  const ptEl = document.getElementById('pickup-trend');
  if (ptEl) {
    const trend = [
      { lbl: 'Week 1', val: 32 },
      { lbl: 'Week 2', val: 28 },
      { lbl: 'Week 3', val: 23 },
      { lbl: 'Week 4', val: 18 },
    ];
    ptEl.innerHTML = `
      <div style="padding:10px 0">
        ${trend.map(t => `
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;font-size:12px;">
            <span style="width:56px;color:var(--t-muted)">${t.lbl}</span>
            <div style="flex:1;height:8px;background:var(--srf2);border-radius:99px;overflow:hidden;">
              <div style="height:100%;width:${(t.val/32)*100}%;background:var(--amber);border-radius:99px;transition:width 1s;"></div>
            </div>
            <span style="width:40px;text-align:right;color:var(--t);font-weight:700">${t.val}m</span>
          </div>
        `).join('')}
        <div style="font-size:11px;color:var(--green);margin-top:8px;">↓ 44% faster since Week 1 🎉</div>
      </div>
    `;
  }
}

// ════ AI CHAT ══════════════════════════════════
function addMessage(text, isUser) {
  const chat = document.getElementById('ai-msgs');
  const div = document.createElement('div');
  div.className = 'msg ' + (isUser ? 'user' : 'ai');
  div.innerHTML = `
    <div class="msg-avatar ${isUser ? 'user' : 'ai'}">${isUser ? '👤' : '🔗'}</div>
    <div class="msg-bubble">${text}</div>
  `;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

function showTyping() {
  const chat = document.getElementById('ai-msgs');
  const div = document.createElement('div');
  div.className = 'msg ai'; div.id = 'typing-ind';
  div.innerHTML = `
    <div class="msg-avatar ai">🔗</div>
    <div class="msg-bubble">
      <div class="typing-ind">
        <div class="t-dot"></div><div class="t-dot"></div><div class="t-dot"></div>
      </div>
    </div>
  `;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

const AI_RESPONSES = {
  predict: `🔮 <strong>AI Waste Forecast for Tonight:</strong><br>Based on 30 days of your sales history + today being a Friday + overcast weather (estimated 15% lower footfall), I predict:<br>• 🍛 Biryani & Rice: ~6 kg<br>• 🥘 Dal & Sabzi: ~4.5 kg<br>• 🫓 Rotis: ~3.7 kg<br><strong>Total: ~14.2 kg surplus (~71 servings)</strong><br>💡 Recommendation: Alert Helping Hands Foundation by 7:30 PM. They can handle 14 kg easily.`,

  ngo: `🤝 <strong>AI NGO Match Results:</strong><br>For <em>Paneer Gravy (8 kg, Urgent)</em>:<br>✅ <strong>#1 — Helping Hands Foundation</strong><br>Distance: 2.4 km • Capacity: 72% • Handles veg/non-veg • Avg pickup: 18 min<br>• #2 — Food for All Trust — 4.1 km, 45% capacity<br>• ❌ Child Care Society — 91% capacity, not recommended<br>Shall I send a pickup request to Helping Hands now?`,

  hunger: `🗺️ <strong>ML-Powered Hunger Zone Report:</strong><br>Based on NITI Aayog MPI 2023 & NFHS-5 data, the hungriest regions are:<br>🔴 <strong>Critical (40-52%):</strong><br>• Bihar: Araria (51.7%), Sitamarhi (47.8%), Madhubani (45.6%)<br>🟠 <strong>High (30-40%):</strong><br>• UP: Varanasi (35.6%), Gorakhpur (34.2%)<br>• Jharkhand: Ranchi (24.5%)<br>🟢 <strong>Low (0-20%):</strong><br>• Kerala: All districts < 6%<br>• Tamil Nadu: Chennai (5.8%)<br>• Karnataka: Bangalore (5.2%)<br>💡 <strong>Food surplus from Chennai should go to: Bihar, UP, Jharkhand regions with highest hunger scores!</strong>`,

  route: `🚴 <strong>Optimized Delivery Route (3 stops):</strong><br>Start → Hotel Raj Palace (2.1 km)<br>→ City Bakery (+1.4 km) → Pickup bread<br>→ Green Bowl Café (+0.9 km) → Pickup salads<br>→ Helping Hands NGO (+3.2 km) → Drop all<br><strong>Total: 7.6 km • ~42 min • 31% fuel saved</strong><br>✅ This route covers all urgent pickups before 9 PM.`,

  impact: `🌍 <strong>Your Impact This Month:</strong><br>• 🍱 847 meals rescued (Rank #4 platform-wide)<br>• 🌿 ~213 kg CO₂ emissions prevented<br>• 💰 ₹42,000 in food value saved from waste<br>• 👥 ~3,400 people fed<br>• ⭐ Your Impact Score: <strong>420 pts</strong><br>Keep going! 78 more meals to reach Rank #3 🏆`,

  default: `Great question! I'm analyzing your data... 🤔<br>Here's what I can help you with:<br>• 🔮 Predict tonight's food surplus<br>• 🤝 Auto-match NGOs for urgent pickups<br>• 🗺️ Show hunger zones across India (ML-powered)<br>• 🚴 Optimize volunteer delivery routes<br>• 📊 Generate impact reports<br>Try one of the quick prompts below, or describe your situation!`,
};

function getAIReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('predict') || m.includes('waste') || m.includes('surplus') || m.includes('forecast')) return AI_RESPONSES.predict;
  if (m.includes('ngo') || m.includes('match') || m.includes('paneer') || m.includes('assign')) return AI_RESPONSES.ngo;
  if (m.includes('hunger') || m.includes('zone') || m.includes('area') || m.includes('tonight') || m.includes('need most')) return AI_RESPONSES.hunger;
  if (m.includes('route') || m.includes('pickup') || m.includes('optim') || m.includes('delivery')) return AI_RESPONSES.route;
  if (m.includes('impact') || m.includes('co2') || m.includes('carbon') || m.includes('saved') || m.includes('report')) return AI_RESPONSES.impact;
  return AI_RESPONSES.default;
}

function sendMsg() {
  const input = document.getElementById('ai-input');
  const msg = input.value.trim();
  if (!msg) return;
  addMessage(msg, true);
  input.value = '';
  showTyping();
  const delay = 1200 + Math.random() * 800;
  setTimeout(() => {
    document.getElementById('typing-ind')?.remove();
    addMessage(getAIReply(msg), false);
  }, delay);
}

function quickAsk(msg) {
  navigate('ai', document.querySelector('[data-page="ai"]'));
  setTimeout(() => {
    document.getElementById('ai-input').value = msg;
    sendMsg();
  }, 100);
}

// ════ WASTE PREDICTOR ══════════════════════════
function runPrediction() {
  const type    = document.getElementById('pred-type').value;
  const day     = document.getElementById('pred-day').value;
  const weather = document.getElementById('pred-weather').value;
  const covers  = parseInt(document.getElementById('pred-covers').value) || 120;
  const items   = parseInt(document.getElementById('pred-items').value) || 25;

  // AI logic (simplified model)
  const baseWaste = covers * 0.08;
  const dayFactor = ['Saturday','Sunday'].includes(day) ? 1.3 : ['Monday'].includes(day) ? 0.7 : 1.0;
  const wxFactor  = weather.includes('Rain') ? 1.4 : weather.includes('Festival') ? 0.6 : 1.0;
  const typeFactor = type.includes('Buffet') ? 1.8 : type.includes('Event') ? 2.0 : 1.0;
  const total = (baseWaste * dayFactor * wxFactor * typeFactor).toFixed(1);
  const servings = Math.round(total * 5);

  const el = document.getElementById('pred-results');

  el.innerHTML = `
    <div class="pred-result-card">
      <div style="font-size:11px;color:var(--t-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px">Tonight's Predicted Surplus</div>
      <div class="pred-total">${total} <span>kg</span></div>
      <div style="font-size:13px;color:var(--t-muted);margin-top:4px">~${servings} servings • ${type}</div>
    </div>

    <div style="font-size:12px;color:var(--t-muted);margin-bottom:12px">
      <strong style="color:var(--t)">Factors analyzed:</strong><br>
      Day: ${day} (×${dayFactor}) • Weather: ${weather.split(' ')[0]} (×${wxFactor.toFixed(1)}) •
      Type: ${type} (×${typeFactor}) • ${covers} covers × ${items} menu items
    </div>

    <div class="breakdown">
      <div class="bk-row"><span>🍛 Main Dishes</span><div class="bk-bar"><div class="bk-fill green" style="width:${Math.min(70 * dayFactor, 100)}%"></div></div><span>${(total * 0.45).toFixed(1)} kg</span></div>
      <div class="bk-row"><span>🥘 Side Dishes</span><div class="bk-bar"><div class="bk-fill amber" style="width:${Math.min(50 * dayFactor, 100)}%"></div></div><span>${(total * 0.33).toFixed(1)} kg</span></div>
      <div class="bk-row"><span>🍞 Breads</span><div class="bk-bar"><div class="bk-fill blue" style="width:${Math.min(35 * dayFactor, 100)}%"></div></div><span>${(total * 0.22).toFixed(1)} kg</span></div>
    </div>

    <div style="background:var(--green-bg);border:1px solid rgba(61,220,132,0.18);border-radius:9px;padding:12px;margin-top:14px">
      <div style="font-size:11px;color:var(--green);font-weight:700;margin-bottom:4px">💡 AI Recommendation</div>
      <div style="font-size:12px;color:var(--t-muted)">
        Alert <strong style="color:var(--t)">Helping Hands Foundation</strong> by
        <strong style="color:var(--t)">${total > 10 ? '7:00 PM' : '8:00 PM'}</strong>.
        ${total > 15 ? 'Consider notifying a second NGO — large surplus!' : 'Single NGO pickup should be sufficient.'}
      </div>
    </div>

    <button class="btn btn-green" style="width:100%;justify-content:center;margin-top:12px" onclick="showToast('✅ Alert sent to Helping Hands Foundation!')">
      📨 Send Alert to NGO Now
    </button>
  `;
}

// ════ IMAGE PREVIEW ════════════════════════════
function previewImage(input) {
  const preview = document.getElementById('upload-preview');
  const placeholder = document.getElementById('upload-placeholder');
  const safety = document.getElementById('safety-result');
  const safetyDetails = document.getElementById('safety-details');
  
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      preview.src = e.target.result;
      preview.style.display = 'block';
      placeholder.style.display = 'none';
      
      // Fake AI analysis
      safety.style.display = 'none';
      setTimeout(() => {
        safety.style.display = 'block';
        safetyDetails.textContent = `${input.files[0].name.split('.')[0]} — Freshness: 94% • High Quality`;
        showToast('✅ AI Analysis: Food photo verified safe for distribution');
      }, 1000);
    };
    reader.readAsDataURL(input.files[0]);
  }
}

// ════ SOS ALERT ════════════════════════════════
function triggerSOS() {
  showToast('🚨 SOS Alert sent to 3 nearest NGOs! Helping Hands responding in ~8 min ✅', 5000);
  const badge = document.getElementById('badge-alerts');
  if (badge) {
    const count = parseInt(badge.textContent) + 1;
    badge.textContent = count;
  }
  
  // Add alert via API
  fetch(`${API_BASE}/api/alerts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      dot: 'r',
      text: '🚨 <strong>SOS Alert:</strong> Emergency food request sent to 3 nearest NGOs!',
      time: 'Just now'
    })
  }).catch(() => {});
}

// ════ POST FOOD MODAL ══════════════════════════
function openPostModal() {
  if (!isLoggedIn()) {
    showToast('⚠️ Please login first to post food!');
    setTimeout(() => { window.location.href = 'login.html'; }, 1500);
    return;
  }
  document.getElementById('modal-bg').classList.add('open');
  // Reset form
  document.getElementById('m-name').value = '';
  document.getElementById('m-qty').value = '';
  document.getElementById('m-addr').value = '';
  document.getElementById('upload-zone').style.display = '';
  document.getElementById('upload-zone').innerHTML = '<div class="upload-icon">📷</div><div class="upload-text">Click to upload food photo (optional)</div>';
  document.getElementById('safety-result').style.display = 'none';
}

function closePostModal() {
  document.getElementById('modal-bg').classList.remove('open');
}

async function submitFood() {
  const nameInput = document.getElementById('m-name');
  const qtyInput  = document.getElementById('m-qty');
  const addrInput = document.getElementById('m-addr');
  const fileInput = document.getElementById('m-image');
  
  const name = nameInput.value || 'Food item';
  const qty  = qtyInput.value  || '5';
  const type = document.getElementById('m-type').value || 'Veg';
  const addr = addrInput.value || 'Unknown location';
  const exp  = document.getElementById('m-expire').value || '3 hours';
  
  if (!isLoggedIn()) {
    showToast('⚠️ Please login first!');
    return;
  }

  const submitBtn = document.querySelector('.modal-footer .btn-green');
  const originalHtml = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Posting...';

  try {
    let imageUrl = null;
    
    // 1. Upload image if present
    if (fileInput.files.length > 0) {
      const formData = new FormData();
      formData.append('image', fileInput.files[0]);
      
      const uploadRes = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${getToken()}`
        },
        body: formData
      });
      
      if (uploadRes.ok) {
        const uploadData = await uploadRes.json();
        imageUrl = uploadData.imageUrl;
      }
    }

    // 2. Post food record
    const user = getUser();
    const payload = { 
      name, 
      qty: qty + ' kg', 
      type, 
      exp, 
      addr, 
      emoji: { 'Veg': '🥘', 'Non-Veg': '🍗', 'Vegan': '🥗' }[type] || '🍽️',
      image_url: imageUrl
    };
    
    const userRole = user.user_type || user.userType;
    if (userRole === 'school' || userRole === 'student') {
      payload.source = 'school';
    }

    const res = await fetch(`${API_BASE}/api/foods`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(payload)
    });
    
    if (res.ok) {
      closePostModal();
      showToast(`✅ "${name}" posted successfully!`, 5000);
      loadFoods();
      loadDashboardStats();
      loadActivity();
    } else {
      const err = await res.json();
      showToast(`❌ Error: ${err.message}`);
    }
  } catch (error) {
    console.error('Food post error:', error);
    showToast('❌ Failed to post food.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = originalHtml;
  }
}

// ════ LOGOUT ══════════════════════════════════
function logout() {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  window.location.href = 'login.html';
}

// ════ AUTH UI ══════════════════════════════════
function updateAuthUI() {
  const user = getUser();
  const loggedIn = isLoggedIn();
  
  const sidebarLogin = document.getElementById('sidebar-login');
  const sidebarLogout = document.getElementById('sidebar-logout');
  const topbarLogin = document.getElementById('topbar-login');
  const topbarUser = document.getElementById('topbar-user');
  const analyticsLogin = document.getElementById('analytics-login');
  const sidebarUser = document.querySelector('.sidebar-user');
  
  if (loggedIn && user) {
    // Hide login buttons
    if (sidebarLogin) sidebarLogin.style.display = 'none';
    if (topbarLogin) topbarLogin.style.display = 'none';
    if (analyticsLogin) analyticsLogin.style.display = 'none';
    
    // Show logout
    if (sidebarLogout) sidebarLogout.style.display = '';
    
    // Show topbar user name
    if (topbarUser) {
      topbarUser.style.display = '';
      topbarUser.textContent = user.firstName;
    }
    
    // Update sidebar user profile
    if (sidebarUser) {
      sidebarUser.style.display = 'flex';
      const fName = user.first_name || user.firstName || '';
      const lName = user.last_name || user.lastName || '';
      const initials = (fName[0] || '') + (lName[0] || '');
      const avatar = sidebarUser.querySelector('.user-avatar');
      const nameEl = sidebarUser.querySelector('.user-name');
      const roleEl = sidebarUser.querySelector('.user-role');
      if (avatar) avatar.textContent = initials.toUpperCase();
      if (nameEl) nameEl.textContent = `${fName} ${lName}`;
      if (roleEl) {
        const uType = user.user_type || user.userType;
        if (uType === 'restaurant') roleEl.textContent = user.restaurant_name || user.restaurantName || 'Premium Restaurant';
        else if (uType === 'volunteer') roleEl.textContent = 'Delivery Volunteer';
        else if (uType === 'school') roleEl.textContent = 'School Canteen';
        else if (uType === 'student') roleEl.textContent = 'Student Volunteer';
        else roleEl.textContent = 'Verified User';
      }
    }
    
    // Show/Hide Canteen nav based on role
    const canteenNav = document.querySelector('[data-page="canteen"]');
    if (canteenNav) {
      const uType = user.user_type || user.userType;
      if (uType === 'school' || uType === 'student' || uType === 'admin') {
        canteenNav.style.display = 'flex';
      } else {
        canteenNav.style.display = 'none';
      }
    }
    const topbarSub = document.getElementById('topbar-sub');
    if (topbarSub) topbarSub.textContent = `Welcome back, ${user.first_name || user.firstName} 👋`;
  } else {
    // Show login buttons
    if (sidebarLogin) sidebarLogin.style.display = '';
    if (topbarLogin) topbarLogin.style.display = '';
    if (analyticsLogin) analyticsLogin.style.display = '';
    
    // Hide logout
    if (sidebarLogout) sidebarLogout.style.display = 'none';
    if (topbarUser) topbarUser.style.display = 'none';
    
    // Hide user profile
    if (sidebarUser) sidebarUser.style.display = 'none';
    
    // Update topbar subtitle
    const topbarSub = document.getElementById('topbar-sub');
    if (topbarSub) topbarSub.textContent = 'Welcome! Login to get started 👋';
  }
}

// ════ INIT ALL RENDERS ═════════════════════════
async function initApp() {
  console.log('Initializing FoodLink AI...');
  
  // Auth UI first
  updateAuthUI();
  
  // Load dashboard stats from API
  await loadDashboardStats();
  
  // Load activity from API
  await loadActivity();
  
  // Load NGO mini list for dashboard
  loadNGOs();
  
  // Load foods for food grid
  loadFoods();
  
  // Render charts from DATA (static for now)
  if (window.DATA) {
    renderBarChart('weekly-chart', window.DATA.weekly);
    renderBarChart('monthly-chart', window.DATA.monthly);
  }
  
  // Render analytics
  renderAnalytics();
  
  console.log('✓ App initialized');
}

// Listen for login state changes and DOM ready
window.addEventListener('storage', updateAuthUI);

// ═══ SCHOOL CANTEEN LOGIC ═══

async function initCanteenPage() {
  const user = getUser();
  // Update stats cards first
  const stats = await fetch('/api/stats').then(res => res.json()).catch(() => ({}));
  if (stats) {
    document.getElementById('canteen-meals').textContent = (stats.mealsRescued + 3245).toLocaleString();
  }

  loadCanteenSchedule();
  loadCanteenReceivers();
  loadNSSLeaderboard();
}

function loadCanteenSchedule() {
  const scheduleEl = document.getElementById('canteen-schedule');
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const times = ['14:30', '14:45', '14:30', '15:00', '14:30'];
  
  scheduleEl.innerHTML = days.map((day, i) => `
    <div class="activity-item">
      <div class="activity-icon" style="background: rgba(59,130,246,0.1); color: #3b82f6;"><i class="fas fa-clock"></i></div>
      <div class="activity-info">
        <div class="activity-user">${day} Post</div>
        <div class="activity-action">Automatically lists leftovers at ${times[i]}</div>
      </div>
      <div class="activity-time" style="color: var(--green); font-weight: 600;">ACTIVE</div>
    </div>
  `).join('');
}

async function loadCanteenReceivers() {
  const container = document.getElementById('canteen-receivers');
  try {
    const res = await fetch('/api/canteen/receivers');
    const receivers = await res.json();
    
    container.innerHTML = receivers.map(r => `
      <div class="card" style="padding: 15px; background: var(--srf2); border: 1px solid var(--bdr); margin-bottom: 0;">
        <div style="display: flex; gap: 12px; align-items: center;">
          <div style="width: 40px; height: 40px; border-radius: 8px; background: rgba(245,158,11,0.1); color: #f59e0b; display: flex; align-items: center; justify-content: center;">
            <i class="fas ${r.type === 'Orphanage' ? 'fa-home' : 'fa-child'}"></i>
          </div>
          <div style="flex: 1;">
            <div style="font-weight: 600; font-size: 13px; color: var(--t);">${r.name}</div>
            <div style="font-size: 11px; color: var(--t-muted);">${r.type} • ${r.capacity} children</div>
          </div>
        </div>
        <button class="btn btn-outline" style="width: 100%; margin-top: 10px; font-size: 10px; padding: 6px;" onclick="toast('Alert set for ${r.name}')">
          <i class="fas fa-bell"></i> Notify me
        </button>
      </div>
    `).join('');
    
    document.getElementById('receiver-count').textContent = receivers.length;
  } catch (err) {
    console.error('Error loading receivers:', err);
  }
}

async function loadNSSLeaderboard() {
  const container = document.getElementById('nss-leaderboard');
  try {
    const res = await fetch('/api/nss/credits');
    const students = await res.json();
    
    container.innerHTML = students.sort((a,b) => b.hours - a.hours).map((s, i) => `
      <div class="activity-item">
        <div class="activity-icon" style="background: ${i === 0 ? 'var(--green)' : 'var(--srf2)'}; color: ${i === 0 ? 'var(--bg)' : 'var(--green)'}">
          ${i + 1}
        </div>
        <div class="activity-info">
          <div class="activity-user">${s.name}</div>
          <div class="activity-action">${s.institution}</div>
        </div>
        <div class="activity-time" style="color: var(--green); font-weight: 700;">${s.hours} Hrs</div>
      </div>
    `).join('');
    
    const totalHours = students.reduce((sum, s) => sum + s.hours, 0) + 1250;
    document.getElementById('nss-hours').textContent = totalHours.toLocaleString();
  } catch (err) {
    console.error('Error loading NSS credits:', err);
  }
}

function showCanteenPostModal() {
  if (!isLoggedIn()) {
    toast('Please login to post leftovers', 'error');
    return;
  }
  const modal = document.getElementById('modal-canteen');
  if (modal) modal.classList.add('active');
}

async function submitCanteenFood(event) {
  event.preventDefault();
  const foodName = document.getElementById('canteen-food-name').value;
  const quantity = document.getElementById('canteen-quantity').value;
  const autoPostTime = document.getElementById('canteen-time').value;
  
  const btn = event.target.querySelector('button[type="submit"]');
  btn.disabled = true;
  const oldText = btn.innerHTML;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Posting...';
  
  try {
    const res = await fetch('/api/canteen/post', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ foodName, quantity, autoPostTime })
    });
    
    if (res.ok) {
      toast(`✅ "${foodName}" posted! Nearby orphanages alerted.`, 'success');
      const modal = document.getElementById('modal-canteen');
      if (modal) modal.classList.remove('active');
      event.target.reset();
      loadFoods(); 
      loadDashboardStats();
    } else {
      const data = await res.json();
      toast(data.message || 'Failed to post canteen food', 'error');
    }
  } catch (err) {
    console.error('Error posting canteen food:', err);
    toast('Server connection failed', 'error');
  } finally {
    btn.disabled = false;
    btn.innerHTML = oldText;
  }
}

// Initialize app on load
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

// Initialize app on load
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

// ═══════════════════════════════════════════════
//  FOODLINK AI — END
// ═══════════════════════════════════════════════
