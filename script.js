// ── CRICKET WORLD CUP DATA ──
const teams = [
  {
    name: "Australia",
    flag: "🇦🇺",
    wins: 6,
    years: [1987, 1999, 2003, 2007, 2015, 2023],
    color: "#FFD700",
    about: "The undisputed kings of ODI cricket. Australia's World Cup dominance is unmatched — they have won the tournament six times, including three consecutive titles from 1999 to 2007. Their clinical, ruthless style of play and incredible depth of talent across generations makes them the benchmark for all other nations.",
    captain: "Pat Cummins (2023)",
    homeGround: "Melbourne Cricket Ground",
    confederation: "Cricket Australia",
    bestResult: "6-time Champions",
    rival: "India"
  },
  {
    name: "India",
    flag: "🇮🇳",
    wins: 2,
    years: [1983, 2011],
    color: "#0080FF",
    about: "India's 1983 triumph under Kapil Dev's captaincy was one of sport's greatest upsets — they were 66-1 underdogs. Their 2011 title at home under M.S. Dhoni's legendary leadership saw the nation erupt in celebration. With over a billion fans, India bring unmatched passion and pressure to every match they play.",
    captain: "Rohit Sharma (2023)",
    homeGround: "Wankhede Stadium, Mumbai",
    confederation: "Board of Control for Cricket in India",
    bestResult: "2-time Champions",
    rival: "Pakistan"
  },
  {
    name: "West Indies",
    flag: "🏝️",
    wins: 2,
    years: [1975, 1979],
    color: "#8B0000",
    about: "West Indies won the first-ever Cricket World Cup in 1975 and defended it in 1979, establishing their dominance in the early era of limited-overs cricket. Led by the great Clive Lloyd, and featuring legends like Vivian Richards and Michael Holding, they played cricket with flair, power and unstoppable aggression.",
    captain: "Clive Lloyd (1975, 1979)",
    homeGround: "Kensington Oval, Barbados",
    confederation: "Cricket West Indies",
    bestResult: "2-time Champions (inaugural winners)",
    rival: "England"
  },
  {
    name: "Pakistan",
    flag: "🇵🇰",
    wins: 1,
    years: [1992],
    color: "#01411C",
    about: "Pakistan's sole World Cup victory in 1992 is one of cricket's greatest comeback stories. Under Imran Khan's inspired leadership, they qualified for the semi-finals by a whisker and then destroyed England in the final at the MCG. Inzamam-ul-Haq and Wasim Akram's brilliance sealed a legendary triumph.",
    captain: "Imran Khan (1992)",
    homeGround: "Gaddafi Stadium, Lahore",
    confederation: "Pakistan Cricket Board",
    bestResult: "Champions 1992",
    rival: "India"
  },
  {
    name: "Sri Lanka",
    flag: "🇱🇰",
    wins: 1,
    years: [1996],
    color: "#0047AB",
    about: "Sri Lanka's 1996 triumph was a watershed moment for Asian cricket. They pioneered the modern aggressive opening style with Sanath Jayasuriya's explosive batting. Led by Arjuna Ranatunga, they refused to bow to established cricketing powers and beat Australia convincingly in the final at Lahore.",
    captain: "Arjuna Ranatunga (1996)",
    homeGround: "R. Premadasa Stadium, Colombo",
    confederation: "Sri Lanka Cricket",
    bestResult: "Champions 1996",
    rival: "Australia"
  },
  {
    name: "England",
    flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    wins: 1,
    years: [2019],
    color: "#0057A8",
    about: "After decades of near-misses and heartbreaks, England finally lifted the trophy in one of cricket's most extraordinary finals in 2019 at Lord's. Their match against New Zealand ended in a super over tie — England won on boundary count in a climax of almost unbearable tension. A complete reinvention of their white-ball game paid off spectacularly.",
    captain: "Eoin Morgan (2019)",
    homeGround: "Lord's Cricket Ground, London",
    confederation: "England & Wales Cricket Board",
    bestResult: "Champions 2019",
    rival: "Australia"
  }
];

const timeline = [
  { year: 1975, winner: "West Indies", flag: "🏝️", final: "West Indies beat Australia by 17 runs", host: "England" },
  { year: 1979, winner: "West Indies", flag: "🏝️", final: "West Indies beat England by 92 runs", host: "England" },
  { year: 1983, winner: "India", flag: "🇮🇳", final: "India beat West Indies by 43 runs", host: "England" },
  { year: 1987, winner: "Australia", flag: "🇦🇺", final: "Australia beat England by 7 runs", host: "India & Pakistan" },
  { year: 1992, winner: "Pakistan", flag: "🇵🇰", final: "Pakistan beat England by 22 runs", host: "Australia & New Zealand" },
  { year: 1996, winner: "Sri Lanka", flag: "🇱🇰", final: "Sri Lanka beat Australia by 7 wickets", host: "India, Pakistan & Sri Lanka" },
  { year: 1999, winner: "Australia", flag: "🇦🇺", final: "Australia beat Pakistan by 8 wickets", host: "England" },
  { year: 2003, winner: "Australia", flag: "🇦🇺", final: "Australia beat India by 125 runs", host: "South Africa" },
  { year: 2007, winner: "Australia", flag: "🇦🇺", final: "Australia beat Sri Lanka by 53 runs (D/L)", host: "West Indies" },
  { year: 2011, winner: "India", flag: "🇮🇳", final: "India beat Sri Lanka by 6 wickets", host: "India, Sri Lanka & Bangladesh" },
  { year: 2015, winner: "Australia", flag: "🇦🇺", final: "Australia beat New Zealand by 7 wickets", host: "Australia & New Zealand" },
  { year: 2019, winner: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", final: "England tied with New Zealand (won on boundary count)", host: "England" },
  { year: 2023, winner: "Australia", flag: "🇦🇺", final: "Australia beat India by 6 wickets", host: "India" },
];

// ── RENDER TEAM CARDS ──
function renderCards() {
  const grid = document.getElementById('cardsGrid');
  // Sort by wins descending
  const sorted = [...teams].sort((a, b) => b.wins - a.wins);

  sorted.forEach((team, i) => {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.style.animationDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <div class="card-flag-area">
        <div class="card-flag-bg" style="background:${team.color}20;"></div>
        <span style="position:relative;z-index:1;">${team.flag}</span>
        <div class="card-wins-badge">${team.wins}× CHAMPION</div>
      </div>
      <div class="card-body">
        <div class="card-team-name">${team.name}</div>
        <div class="card-wins-text">🏆 ${team.wins} World Cup ${team.wins === 1 ? 'Title' : 'Titles'}</div>
        <div class="card-years">
          ${team.years.map(y => `<span class="year-chip">${y}</span>`).join('')}
        </div>
        <div class="card-captain">Current captain: <span>${team.captain}</span></div>
      </div>
    `;

    card.addEventListener('click', () => openModal(team));
    grid.appendChild(card);
  });
}

// ── MODAL ──
function openModal(team) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-bg" style="background:${team.color}40;"></div>
      <span style="position:relative;z-index:1;font-size:90px;">${team.flag}</span>
    </div>
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-body">
      <div class="modal-team-name">${team.name}</div>
      <div class="modal-wins">🏆 ${team.wins}-Time World Cup Champion${team.wins > 1 ? 's' : ''}</div>

      <span class="modal-section-label">Title Years</span>
      <div class="modal-years-row">
        ${team.years.map(y => `<span class="modal-year-pill">${y}</span>`).join('')}
      </div>

      <span class="modal-section-label">About</span>
      <p class="modal-about">${team.about}</p>

      <div class="modal-facts-grid">
        <div class="modal-fact">
          <div class="modal-fact-label">Captain (Latest WC)</div>
          <div class="modal-fact-value">${team.captain}</div>
        </div>
        <div class="modal-fact">
          <div class="modal-fact-label">Home Ground</div>
          <div class="modal-fact-value">${team.homeGround}</div>
        </div>
        <div class="modal-fact">
          <div class="modal-fact-label">Best Result</div>
          <div class="modal-fact-value">${team.bestResult}</div>
        </div>
        <div class="modal-fact">
          <div class="modal-fact-label">Classic Rival</div>
          <div class="modal-fact-value">${team.rival}</div>
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── RENDER TIMELINE ──
function renderTimeline() {
  const container = document.getElementById('timeline');
  timeline.forEach((entry) => {
    const item = document.createElement('div');
    item.className = 'tl-item';
    item.innerHTML = `
      <div class="tl-year">${entry.year}</div>
      <div class="tl-dot"></div>
      <div class="tl-content">
        <span class="tl-flag">${entry.flag}</span>
        <div class="tl-info">
          <div class="tl-winner">${entry.winner}</div>
          <div class="tl-detail">${entry.final}</div>
        </div>
        <div class="tl-host">📍 ${entry.host}</div>
      </div>
    `;
    container.appendChild(item);
  });
}

// ── SCROLL ANIMATION FOR TIMELINE ──
function observeTimeline() {
  const items = document.querySelectorAll('.tl-item');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach(item => observer.observe(item));
}

// ── MODAL OVERLAY CLOSE ON BACKGROUND CLICK ──
document.addEventListener('DOMContentLoaded', () => {
  // Inject modal overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.id = 'modalOverlay';
  overlay.innerHTML = `<div class="modal" id="modalContent"></div>`;
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.body.appendChild(overlay);

  renderCards();
  renderTimeline();
  observeTimeline();
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});