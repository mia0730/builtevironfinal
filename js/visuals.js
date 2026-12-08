/* Visual building blocks used by the lessons. All return HTML strings. */

function flow(items, opt) {
  opt = opt || {};
  const nodes = items.map(([e, l, s], i) =>
    `<div class="fnode" style="--i:${i}"><div class="fe">${e}</div><div class="fl">${l}</div>${s ? `<div class="fs">${s}</div>` : ''}</div>`
  ).join('<div class="farrow" aria-hidden="true">➜</div>');
  return `<div class="flow ${opt.v ? 'vert' : ''}">${nodes}</div>`;
}

function tiles(items, cols) {
  cols = cols || 2;
  return `<div class="tiles c${cols}">` + items.map(([e, h, t], i) =>
    `<div class="tile" style="--i:${i}"><div class="te">${e}</div><div class="th">${h}</div>${t ? `<div class="tt">${t}</div>` : ''}</div>`
  ).join('') + '</div>';
}

function cmp(cols) {
  return `<div class="cmp n${cols.length}">` + cols.map(c =>
    `<div class="cmpcol" style="--c:${c.c}"><div class="cmph"><span>${c.e}</span>${c.h}</div><ul>${c.li.map(x => `<li>${x}</li>`).join('')}</ul></div>`
  ).join('') + '</div>';
}

function stack(layers) {
  return '<div class="stack">' + layers.map(([l, s, c], i) =>
    `<div class="layer" style="--c:${c};--i:${i}"><b>${l}</b><span>${s}</span></div>`
  ).join('') + '</div>';
}

function stat(big, label) {
  return `<div class="stat"><div class="big">${big}</div><div class="slabel">${label}</div></div>`;
}

function eq(parts) {
  const ops = ['+', '−', '÷', '=', '×', '→'];
  return '<div class="eq">' + parts.map(p => ops.includes(p) ? `<span class="op">${p}</span>` : `<span class="term">${p}</span>`).join('') + '</div>';
}

function pic(name) { return `<div class="pic">${PICS[name] || ''}</div>`; }

const T = 'font-family:inherit;fill:currentColor';
const PICS = {
  lumpsum: `<div class="lsum"><div class="lsh">Contract price = <b>$10,000,000</b></div><div class="lsr"><div class="lsc good"><span>😀</span><b>Actual cost $9.5M</b><em>Contractor KEEPS +$0.5M</em></div><div class="lsc bad"><span>😬</span><b>Actual cost $10.5M</b><em>Contractor ABSORBS −$0.5M</em></div></div><div class="lsf">Owner pays $10M either way → <b>price certainty</b></div></div>`,

  gmp: `<div class="gmpv"><div class="gbars"><div class="gline"><span>GMP ceiling = $50M</span></div><div class="gb" style="height:85.5%;background:#74c0fc">$47M</div><div class="gb" style="height:96.4%;background:#ffa8a8"><i>$3M over</i>$53M</div></div><div class="gcaps"><em>Under the cap → owner generally pays ≈ actual cost, not the full $50M</em><em>Over the cap → who pays the $3M depends on WHY + contract terms</em></div></div>`,

  contracttable: `<div class="ctable"><table>
    <tr><th></th><th>Lump Sum</th><th>Cost-Plus</th><th>GMP</th></tr>
    <tr><td>Price certainty</td><td class="hi">High</td><td class="lo">Low</td><td class="md">Med–High</td></tr>
    <tr><td>Owner cost risk</td><td class="hi">Lower</td><td class="lo">Higher</td><td class="md">Moderate</td></tr>
    <tr><td>Flexibility</td><td class="lo">Lower</td><td class="hi">High</td><td class="md">Moderate</td></tr>
    <tr><td>Defined scope helpful?</td><td>Yes</td><td>Less critical</td><td>Helpful</td></tr></table>
    <div class="riskbar"><div style="flex:1;background:#2b8a3e">Contractor risk</div><div style="flex:1;background:#f59f00">Shared</div><div style="flex:1;background:#c92a2a">Owner risk</div></div>
    <div class="risklabels"><span>Lump Sum</span><span>GMP</span><span>Cost-Plus</span></div></div>`,

  bim3: tiles([['🧊','Product','Smart 3D model'],['🤝','Collaborative process','Workflows & info exchange'],['🗂️','Lifecycle management','Info used design → operations']], 3),

  bimdims: `<div class="dims">${[['3D','Modeling','#adb5bd'],['4D','Scheduling','#1c7ed6'],['5D','Estimating','#2b8a3e'],['6D','Sustainability','#66a80f'],['7D','Facilities Mgmt','#0ca678'],['8D','Safety','#f59f00'],['9D','Lean Construction','#e8590c'],['10D','Industrialized Constr.','#ae3ec9']].map(([d, l, c], i) => `<div class="dim" style="--c:${c};--i:${i}"><b>${d}</b><span>${l}</span>${d === '4D' ? '<em>⏱️ time</em>' : d === '5D' ? '<em>💲 cost</em>' : ''}</div>`).join('')}</div>`,

  clash: `${flow([['🏛️','Architectural model',''],['🏗️','Structural model',''],['🔧','MEP model',''],['🧩','Navisworks','One composite model']])}
    <svg viewBox="0 0 300 150" style="max-width:340px;margin-top:10px" role="img" aria-label="Duct clashing with a beam">
    <rect x="10" y="40" width="280" height="40" fill="#ffc078" stroke="#d9480f" stroke-width="2"/><text x="60" y="66" text-anchor="middle" style="font-size:16px;font-weight:800">Steel beam</text>
    <rect x="130" y="5" width="50" height="140" fill="#b2f2bb" stroke="#2b8a3e" stroke-width="2" opacity=".9"/><text x="155" y="135" text-anchor="middle" style="font-size:16px;font-weight:800">Duct</text>
    <circle cx="155" cy="60" r="40" fill="none" stroke="#c92a2a" stroke-width="5"/>
    <text x="245" y="118" text-anchor="middle" style="font-size:26px">💥</text><text x="245" y="142" text-anchor="middle" style="font-size:16px;font-weight:900;fill:#c92a2a">CLASH!</text></svg>`,

  triangle: `<svg viewBox="0 0 360 230" style="max-width:460px" role="img" aria-label="Owner, designers and constructors">
    <path d="M180 54 L80 170 M180 54 L280 170 M154 192 L206 192" stroke="#868e96" stroke-width="5"/>
    <rect x="105" y="10" width="150" height="44" rx="10" fill="#94d82d"/><text x="180" y="38" text-anchor="middle" style="font-size:18px;font-weight:800">👑 Owner</text>
    <rect x="2" y="170" width="152" height="44" rx="10" fill="#ff8787"/><text x="78" y="198" text-anchor="middle" style="font-size:17px;font-weight:800">📐 Designers</text>
    <rect x="206" y="170" width="152" height="44" rx="10" fill="#ffa94d"/><text x="282" y="198" text-anchor="middle" style="font-size:16px;font-weight:800">👷 Constructors</text>
    <rect x="110" y="84" width="140" height="62" rx="10" fill="#a5d8ff"/><text x="180" y="106" text-anchor="middle" style="font-size:15px;font-weight:800">🏛️ Government</text><text x="180" y="123" text-anchor="middle" style="font-size:12px">OSHA · permits</text><text x="180" y="138" text-anchor="middle" style="font-size:12px">inspections · zoning</text></svg>`,

  dbb: orgSVG('dbb'), cmar: orgSVG('cmar'), db: orgSVG('db'), ipd: orgSVG('ipd'),

  riskwho: `<div class="riskwho">${[['DBB','👑 Owner','#1c7ed6'],['CMAR','👑 Owner','#1c7ed6'],['Design-Build','🏗️ Design-builder','#e8590c'],['IPD','🤝 Shared by all','#2b8a3e']].map(([m, w, c]) => `<div style="--c:${c}"><b>${m}</b><span>${w}</span></div>`).join('')}</div>
    <div class="rtable">${[['Contracts','2','2','1','1 multiparty'],['Speed','Slowest','Faster','Fastest*','Fastest*'],['Contractor joins','After design','During design','Day one','Day one']].map(r => `<div class="rrow"><i>${r[0]}</i>${r.slice(1).map(x => `<span>${x}</span>`).join('')}</div>`).join('')}</div><div class="fine">*"Potential to be the fastest," per the slides.</div>`,

  road: `<svg viewBox="0 0 520 250" role="img" aria-label="Road layers">
    <rect x="60" y="30" width="400" height="30" fill="#343a40"/><text x="260" y="51" text-anchor="middle" style="font-size:18px;font-weight:800;fill:#fff">PAVEMENT (asphalt / concrete)</text>
    <line x1="140" y1="45" x2="180" y2="45" stroke="#ffd43b" stroke-width="3" stroke-dasharray="12 8"/>
    <rect x="60" y="60" width="400" height="45" fill="#adb5bd"/><text x="260" y="88" text-anchor="middle" style="font-size:18px;font-weight:800;fill:#212529">BASE (crushed stone)</text>
    <rect x="60" y="105" width="400" height="50" fill="#ced4da"/><text x="260" y="135" text-anchor="middle" style="font-size:18px;font-weight:800;fill:#212529">SUBBASE (gravel)</text>
    <rect x="60" y="155" width="400" height="65" fill="#c69c6d"/><text x="260" y="192" text-anchor="middle" style="font-size:18px;font-weight:800;fill:#3b2a14">SUBGRADE (native soil)</text>
    <text x="490" y="45" style="font-size:22px">🚗</text>
    <path d="M30 40 L30 210" stroke="#e8590c" stroke-width="3" marker-end="url(#ar)"/>
    <defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e8590c"/></marker></defs>
    <text x="260" y="242" text-anchor="middle" style="${T};font-size:15px">Each layer spreads the load down into the ground</text></svg>`,

  bridgeparts: `<svg viewBox="0 0 520 240" role="img" aria-label="Bridge parts">
    <path d="M0 200 Q260 170 520 200 L520 240 L0 240z" fill="#a5d8ff"/>
    <rect x="30" y="60" width="460" height="16" fill="#495057"/><text x="260" y="52" text-anchor="middle" style="${T};font-size:16px;font-weight:800">DECK</text>
    <rect x="30" y="76" width="460" height="22" fill="#ffa94d"/><text x="260" y="92" text-anchor="middle" style="font-size:15px;font-weight:800">SUPERSTRUCTURE (beams / girders)</text>
    <rect x="30" y="98" width="40" height="80" fill="#adb5bd"/><rect x="450" y="98" width="40" height="80" fill="#adb5bd"/><rect x="240" y="98" width="40" height="95" fill="#adb5bd"/>
    <text x="260" y="140" text-anchor="middle" style="font-size:13px;font-weight:800" transform="rotate(-90 260 140)">PIER</text>
    <text x="110" y="135" style="${T};font-size:15px;font-weight:800">SUBSTRUCTURE</text><text x="110" y="151" style="${T};font-size:14px">(piers & abutments)</text>
    <rect x="20" y="178" width="60" height="18" fill="#868e96"/><rect x="440" y="178" width="60" height="18" fill="#868e96"/><rect x="225" y="193" width="70" height="18" fill="#868e96"/>
    <text x="370" y="226" style="font-size:15px;font-weight:800;fill:#0b3d6e">FOUNDATIONS</text>
    <text x="120" y="54" style="font-size:20px">🚚</text></svg>`,

  bridgetypes: `<div class="btypes">
    <div><svg viewBox="0 0 200 110"><rect x="10" y="40" width="180" height="10" fill="#495057"/><rect x="10" y="50" width="180" height="8" fill="#ffa94d"/><rect x="20" y="58" width="12" height="40" fill="#adb5bd"/><rect x="94" y="58" width="12" height="40" fill="#adb5bd"/><rect x="168" y="58" width="12" height="40" fill="#adb5bd"/><path d="M0 100 H200" stroke="#74c0fc" stroke-width="6"/></svg><b>Beam</b><span>Deck rests on beams between supports</span></div>
    <div><svg viewBox="0 0 200 110"><rect x="10" y="30" width="180" height="9" fill="#495057"/><path d="M15 100 Q100 0 185 100" stroke="#e8590c" stroke-width="8" fill="none"/>${[40,60,80,120,140,160].map(x => `<line x1="${x}" y1="39" x2="${x}" y2="${x<100? 100-(x-15)*1.05 : 100-(185-x)*1.05}" stroke="#868e96" stroke-width="3"/>`).join('')}<path d="M0 102 H200" stroke="#74c0fc" stroke-width="6"/></svg><b>Arch</b><span>A curve carries load out to the ends</span></div>
    <div><svg viewBox="0 0 200 110"><rect x="0" y="70" width="200" height="8" fill="#495057"/><rect x="45" y="10" width="8" height="90" fill="#868e96"/><rect x="147" y="10" width="8" height="90" fill="#868e96"/><path d="M0 60 Q25 40 49 12 Q100 70 151 12 Q175 40 200 60" stroke="#c92a2a" stroke-width="3" fill="none"/>${[65,80,100,120,135].map(x => `<line x1="${x}" y1="${(12 + 29*(1-Math.pow((x-100)/51,2))).toFixed(1)}" x2="${x}" y2="70" stroke="#c92a2a" stroke-width="1.5"/>`).join('')}<path d="M0 102 H200" stroke="#74c0fc" stroke-width="6"/></svg><b>Suspension</b><span>Draped main cables + vertical hangers</span></div>
    <div><svg viewBox="0 0 200 110"><rect x="0" y="70" width="200" height="8" fill="#495057"/><rect x="96" y="8" width="8" height="92" fill="#868e96"/>${[15,35,55,145,165,185].map(x => `<line x1="100" y1="12" x2="${x}" y2="70" stroke="#1c7ed6" stroke-width="2"/>`).join('')}<path d="M0 102 H200" stroke="#74c0fc" stroke-width="6"/></svg><b>Cable-stayed</b><span>Straight cables from tower to deck</span></div></div>`,

  street: `<svg viewBox="0 0 360 250" style="max-width:460px" role="img" aria-label="Utilities under a street">
    <text x="0" y="16" style="${T};font-size:14px;font-weight:700">🚧 Always locate utilities before you dig</text>
    <rect x="0" y="26" width="360" height="22" fill="#343a40"/><text x="180" y="42" text-anchor="middle" style="font-size:13px;font-weight:700;fill:#fff">STREET</text>
    <rect x="0" y="48" width="360" height="202" fill="#e9d5b7"/>
    <circle cx="140" cy="68" r="8" fill="#fcc419"/><text x="140" y="94" text-anchor="middle" style="font-size:13px;font-weight:700">gas</text>
    <circle cx="225" cy="66" r="7" fill="#e03131"/><circle cx="250" cy="66" r="7" fill="#7048e8"/><text x="238" y="94" text-anchor="middle" style="font-size:13px;font-weight:700">power · comm</text>
    <circle cx="60" cy="120" r="22" fill="#1c7ed6"/><text x="60" y="162" text-anchor="middle" style="font-size:15px;font-weight:800">Water main</text><text x="60" y="179" text-anchor="middle" style="font-size:13px;font-weight:700;fill:#1c7ed6">PRESSURIZED</text>
    <circle cx="300" cy="125" r="26" fill="#868e96"/><text x="300" y="170" text-anchor="middle" style="font-size:15px;font-weight:800">Storm drain</text><text x="300" y="187" text-anchor="middle" style="font-size:13px">rain runoff</text>
    <circle cx="180" cy="186" r="26" fill="#8d6e63"/><text x="180" y="230" text-anchor="middle" style="font-size:15px;font-weight:800">Sanitary sewer</text><text x="180" y="246" text-anchor="middle" style="font-size:13px;font-weight:700;fill:#6b4f43">GRAVITY flow</text></svg>`,

  cso: `<div class="csov"><div class="csop"><h4>☀️ Dry weather</h4>${flow([['🚽','Sewage',''],['🟫','Combined sewer','part full'],['🏭','Treatment plant','✅ all treated']])}</div><div class="csop rain"><h4>🌧️ Heavy rain</h4>${flow([['🌧️','Rain + sewage',''],['🟫','Combined sewer fills','over capacity'],['🏞️','Overflow → river','⚠️ untreated mix']])}</div></div>`,

  maint: `<div class="mscale">${[['🔨','Reactive','Fix after it breaks','Low-risk, cheap items','#c92a2a'],['📅','Preventive','On a schedule','Recurring service needs','#f59f00'],['🩺','Condition-based','When inspection shows wear','Measurable deterioration','#1c7ed6'],['📈','Predictive','Data predicts failure','Critical, monitored equipment','#2b8a3e']].map(([e, n, d, w, c], i) => `<div style="--c:${c};--i:${i}"><span class="me">${e}</span><b>${n}</b><span>${d}</span><em>Best for: ${w}</em></div>`).join('')}</div><div class="marrow">Less planning &amp; data ⟶ more planning &amp; data</div>`,

  capstack: `<div class="capstack"><div class="cs-total">Total Development Cost</div><div class="cs-parts"><div class="cs-debt"><b>Debt</b><span>Borrowed, must be repaid (lenders)</span></div><div class="cs-eq"><b>Equity</b><span>Owners & investors' money</span></div></div>
    <div class="cs-costs">${[['Land','#868e96'],['Hard','#e8590c'],['Soft','#7048e8'],['Financing','#1c7ed6'],['Contingency','#f59f00']].map(([l, c]) => `<span style="background:${c}">${l}</span>`).join('')}</div></div>`,

  urban: `<div class="urban"><div class="ub"><div class="ubar" style="--h:55%;--c:#74c0fc"><b>55%</b></div><span>2018</span></div><div class="ub"><div class="ubar" style="--h:68%;--c:#1098ad"><b>68%</b></div><span>2050 (projected)</span></div><div class="unote">🏙️ +2.5 billion urban residents</div></div>`,

  slr: `<div class="slr">${[['9 in', 25], ['21 in', 58], ['36 in', 100]].map(([l, h]) => `<div><div class="wbar" style="--h:${h}%"><b>${l}</b></div></div>`).join('')}</div><div class="fine center">Climate Ready Boston scenarios, above 2013 tide levels</div>`,

  cities: `<div class="cities">${[['🇸🇬','Singapore','Plan with a digital twin','Virtual Singapore (3D twin)','Green Plan 2030 → net zero 2050','Marina Barrage: floods + water storage'],['🇳🇱','Rotterdam','Make space for water','Maeslant Barrier closes automatically','Green roofs slow rainfall','Benthemplein stores 1.7M liters'],['🇩🇰','Copenhagen','Turn streets into rivers','Green-wave signals for cyclists','CPH 2025 carbon-neutral plan','Cloudburst: 300+ projects after 2011 flood'],['🇺🇸','Boston','Retrofit existing buildings','Analyze Boston open data','BERDO: net zero by 2050','Climate Ready Boston: 36 in. SLR']].map(([f, n, m, s1, s2, s3]) => `<div class="city"><div class="ch">${f} ${n}</div><div class="cm">"${m}"</div><div><i>📡 Smart</i>${s1}</div><div><i>🌱 Sustainable</i>${s2}</div><div><i>🛡️ Resilient</i>${s3}</div></div>`).join('')}</div>`
};

function orgSVG(kind) {
  const box = (x, y, w, h, fill, txt, sub) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}"/><text x="${x + w / 2}" y="${y + h / 2 + (sub ? -1 : 6)}" text-anchor="middle" style="font-size:17px;font-weight:800">${txt}</text>${sub ? `<text x="${x + w / 2}" y="${y + h / 2 + 16}" text-anchor="middle" style="font-size:12px">${sub}</text>` : ''}`;
  const line = (x1, y1, x2, y2, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#495057" stroke-width="3" ${dash ? 'stroke-dasharray="7 5"' : ''}/>`;
  const lab = (x, y, t, c, sz) => `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:${sz || 13}px;font-weight:700;fill:${c || '#495057'}">${t}</text>`;
  const bottom = (y, t, c) => `<text x="180" y="${y}" text-anchor="middle" style="font-size:15px;font-weight:800;fill:${c}">${t}</text>`;
  let s = '', h = 262;
  if (kind === 'dbb' || kind === 'cmar') {
    s += line(180, 58, 81, 140) + line(180, 58, 279, 140);
    s += box(105, 12, 150, 46, '#74c0fc', '👑 Owner') + box(4, 140, 154, 52, '#ffa8a8', '📐 Architect') + box(202, 140, 154, 52, '#b2f2bb', kind === 'dbb' ? '👷 Contractor' : '👷 CM at Risk', kind === 'cmar' ? 'commits to a GMP' : 'lowest bidder');
    s += lab(96, 96, 'Contract 1') + lab(264, 96, 'Contract 2');
    if (kind === 'cmar') s += line(158, 166, 202, 166, true) + lab(180, 128, 'design-assist', '#d6336c');
    s += bottom(222, kind === 'dbb' ? 'Design 100% ➜ Bid ➜ Build' : 'Part A (design) ➜ Part B (construction)', '#d6336c');
    s += bottom(248, '⚠️ Owner carries the risk', '#c92a2a');
  } else if (kind === 'db') {
    s += line(180, 58, 180, 110) + box(105, 12, 150, 46, '#74c0fc', '👑 Owner') + lab(240, 90, 'ONE contract');
    s += `<rect x="14" y="110" width="332" height="100" rx="14" fill="#ffe8cc" stroke="#e8590c" stroke-width="3"/>` + lab(180, 132, 'DESIGN-BUILDER', '#e8590c', 14) + box(32, 144, 140, 52, '#ffa8a8', '📐 Design') + box(188, 144, 140, 52, '#b2f2bb', '👷 Build');
    s += bottom(240, '⚠️ Design-builder carries the risk', '#c92a2a');
  } else {
    h = 250;
    s += `<ellipse cx="180" cy="122" rx="176" ry="114" fill="#d3f9d8" stroke="#2b8a3e" stroke-width="3" stroke-dasharray="8 6"/>`;
    s += box(105, 18, 150, 46, '#74c0fc', '👑 Owner') + box(14, 148, 150, 46, '#ffa8a8', '📐 Architect') + box(196, 148, 150, 46, '#b2f2bb', '👷 Contractor');
    s += lab(180, 96, 'ONE multiparty agreement', '#2b8a3e', 14) + lab(180, 118, 'shared risk + shared reward', '#2b8a3e', 14) + lab(180, 216, '🏠 "Big Room" collaboration', '#2b8a3e', 14);
  }
  return `<svg viewBox="0 0 360 ${h}" style="max-width:480px" role="img" aria-label="${kind} organization chart">${s}</svg>`;
}
