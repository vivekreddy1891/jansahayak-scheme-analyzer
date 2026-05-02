// ================= AUTH CHECK =================
(function() {
  const user = sessionStorage.getItem('jansahayak_user');
  if (!user) { window.location.href = 'login.html'; }
})();

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ================= LOAD SCHEMES =================
const raw = sessionStorage.getItem('jansahayak_results');
const lang = sessionStorage.getItem('jansahayak_lang') || 'en-IN';
let allSchemes = [];
try { allSchemes = JSON.parse(raw) || []; } catch(e) { allSchemes = []; }

if (allSchemes.length === 0) {
  document.getElementById('schemeGrid').innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#a0a0c0;">No schemes found. Go back and check your eligibility.</p>';
}

// Populate category filter
const cats = [...new Set(allSchemes.map(s => s.category))].sort();
const catSelect = document.getElementById('filterCategory');
cats.forEach(c => {
  const opt = document.createElement('option');
  opt.value = c; opt.textContent = c;
  catSelect.appendChild(opt);
});

// ================= RENDER =================
function getLangSuffix() {
  return lang === 'te-IN' ? '_te' : lang === 'hi-IN' ? '_hi' : '';
}

function renderSchemes(list) {
  const grid = document.getElementById('schemeGrid');
  const suffix = getLangSuffix();
  document.getElementById('countText').textContent = `Showing ${list.length} of ${allSchemes.length} eligible schemes`;

  if (list.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#a0a0c0;">No matching schemes found.</p>';
    return;
  }

  grid.innerHTML = list.map((s, i) => {
    const name = (suffix && s['name' + suffix]) || s.name;
    const summary = (suffix && s['summary' + suffix]) || s.summary;
    const docs = (s.documents || []).map(d => `<li>${escapeHTML(d)}</li>`).join('');
    const link = s.link || '#';
    const speakText = (name + '. ' + summary).replace(/'/g, "\\'");
    const typeBadge = s.type === 'Central' 
      ? '<span style="background:rgba(102,126,234,0.2);color:#667eea;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:600;">Central</span>'
      : '<span style="background:rgba(168,85,247,0.2);color:#a855f7;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:600;">Telangana</span>';
    const catBadge = `<span style="background:rgba(16,185,129,0.15);color:#10b981;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:600;">${escapeHTML(s.category)}</span>`;

    return `
      <div class="scheme-card" style="animation-delay:${i * 0.05}s">
        <div style="display:flex;gap:6px;margin-bottom:8px;">${typeBadge}${catBadge}</div>
        <h3>${escapeHTML(name)}</h3>
        <p>${escapeHTML(summary)}</p>
        <b>Documents:</b>
        <ul>${docs}</ul>
        <button onclick="window.open('${escapeHTML(link)}')" style="width:auto;display:inline-block;margin-right:8px;">View</button>
        <button onclick="speak('${speakText}')" style="width:auto;display:inline-block;">🔊 Listen</button>
      </div>`;
  }).join('');
}

// ================= VOICE =================
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = lang;
  window.speechSynthesis.speak(speech);
}

// ================= FILTERS =================
function applyFilters() {
  const search = document.getElementById('searchBox').value.toLowerCase();
  const type = document.getElementById('filterType').value;
  const cat = document.getElementById('filterCategory').value;
  const suffix = getLangSuffix();

  const filtered = allSchemes.filter(s => {
    if (type && s.type !== type) return false;
    if (cat && s.category !== cat) return false;
    if (search) {
      const name = ((suffix && s['name' + suffix]) || s.name).toLowerCase();
      const summary = ((suffix && s['summary' + suffix]) || s.summary).toLowerCase();
      if (!name.includes(search) && !summary.includes(search) && !s.category.toLowerCase().includes(search)) return false;
    }
    return true;
  });
  renderSchemes(filtered);
}

document.getElementById('searchBox').addEventListener('input', applyFilters);
document.getElementById('filterType').addEventListener('change', applyFilters);
document.getElementById('filterCategory').addEventListener('change', applyFilters);

// Initial render
renderSchemes(allSchemes);

// Voice read top 2
if (allSchemes.length > 0) {
  const suffix = getLangSuffix();
  let speech = 'Recommended Schemes. ';
  allSchemes.slice(0, 2).forEach(s => {
    const name = (suffix && s['name' + suffix]) || s.name;
    const summary = (suffix && s['summary' + suffix]) || s.summary;
    speech += name + '. ' + summary + '. ';
  });
  speak(speech);
}
