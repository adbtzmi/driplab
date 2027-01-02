{
const $ = id => document.getElementById(id);
const FIELDS = ['qty', 'date', 'org', 'note', 'chest'];
const start = { design: 0, colour: 0, picked: false, shown: {}, cat: 'Semua', cuts: ['Short sleeve'], ngroup: 'Round and V-neck', neck: '', fgroup: 'Standard', fabric: '', fit: '', chart: 'Regular', f: {} };
let S = { ...start };

const code = (d, c) => DESIGNS[d][1] + String(DESIGNS[d][2] + c).padStart(2, '0');
const src = (d, c) => `img/designs/${code(d, c).toLowerCase()}.webp`;
const split = s => { const i = s.lastIndexOf(' '); return [s.slice(0, i), s.slice(i + 1)]; };
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const plus = n => EXTRA[n] ? `+RM${EXTRA[n]}` : 'Termasuk';
const chips = (id, list, on, key) => {
  $(id).innerHTML = list.map(v => `<button type="button" id="${id}-${list.indexOf(v)}" data-k="${key}" data-v="${v}" aria-pressed="${on(v)}">${v}</button>`).join('');
};

function cards() {
  chips('cats', ['Semua', ...new Set(DESIGNS.map(d => d[0]))], v => v === S.cat, 'cat');
  $('cards').innerHTML = DESIGNS.map((d, i) => {
    if (S.cat !== 'Semua' && d[0] !== S.cat) return '';
    const c = S.shown[i] || 0, on = S.picked && S.design === i && S.colour === c;
    return `<article class="card"><div class="pic"><img loading="lazy" src="${src(i, c)}" alt="${d[0]} jersey ${code(i, c)}, ${split(d[3][c])[0].toLowerCase()}, front and back"></div>
      <div class="row"><h3>${code(i, c)}</h3><div class="dots">${d[3].map((s, n) => { const [name, hex] = split(s); return `<button type="button" id="dot-${i}-${n}" data-d="${i}" data-c="${n}" aria-label="${name}" title="${name}" aria-pressed="${n === c}"><i style="background:${hex}"></i></button>`; }).join('')}</div></div>
      <button type="button" class="use${on ? ' on' : ''}" id="use-${i}" data-use="${i}">${on ? 'Dipilih' : 'Pilih design ini'}</button></article>`;
  }).join('');
}

function build() {
  chips('cuts', CUTS, v => S.cuts.includes(v), 'cuts');
  chips('ngroups', Object.keys(NECKS), v => v === S.ngroup, 'ngroup');
  chips('fgroups', ['Standard', 'Premium', 'Heavy'], v => v === S.fgroup, 'fgroup');
  chips('fits', FITS, v => v === S.fit, 'fit');
  const all = Object.values(NECKS).flat();
  $('necks').innerHTML = NECKS[S.ngroup].map(n => `<button type="button" id="neck-${all.indexOf(n)}" data-k="neck" data-v="${n}" aria-pressed="${S.neck === n}"><img src="img/necks/${all.indexOf(n)}.webp" alt=""><span>${n}<small>${plus(n)}</small></span></button>`).join('');
  $('fabrics').innerHTML = FABRICS.map((f, i) => f[2] !== S.fgroup ? '' : `<button type="button" id="fab-${i}" data-k="fabric" data-v="${f[0]}" aria-pressed="${S.fabric === f[0]}"><img src="img/fabrics/${i}.webp" alt=""><span>${f[0]}<small>${f[1]} GSM</small><small>${plus(f[0])}</small></span></button>`).join('');
}

const promoOn = () => Date.now() <= Date.parse(PROMO.ends);

// Price per piece and total, as a range when the chosen cuts cost different amounts.
function estimate() {
  const deal = promoOn() && parseInt(S.f.qty) >= PROMO.min;
  const base = S.cuts.map(c => (deal && PROMO.jersey[c]) || PRICES[c]).filter(Boolean); if (!base.length) return null;
  const more = [S.neck, S.fabric, S.fit].reduce((t, n) => t + (EXTRA[n] || 0), 0), q = parseInt(S.f.qty) || 0;
  const range = m => [...new Set([Math.min(...base), Math.max(...base)].map(b => ((b + more) * m).toLocaleString('en-MY')))].join('–');
  return { each: `RM${range(1)} sehelai${deal && S.cuts.some(c => PROMO.jersey[c]) ? ' (promo)' : ''}`, total: q >= MIN_ORDER ? `RM${range(q)}` : '' };
}

function summary() {
  const date = S.f.date ? S.f.date.split('-').reverse().join('/') : '';
  const design = S.picked ? `${code(S.design, S.colour)} (${DESIGNS[S.design][0]}, ${split(DESIGNS[S.design][3][S.colour])[0].toLowerCase()})` : '';
  const rows = [['Design', design || 'Idea sendiri'], ['Cuts', S.cuts.join(', ')], ['Neckline', S.neck], ['Fabric', S.fabric], ['Body fit', S.fit], ['Jumlah', S.f.qty && S.f.qty + ' helai'], ['Tarikh perlu', date], ['Untuk', S.f.org], ['Nota', S.f.note]];
  const dl = $('sum'); dl.textContent = '';
  for (const [k, v] of rows) {
    if (!v && !['Neckline', 'Fabric', 'Jumlah'].includes(k)) continue;
    const t = document.createElement('dt'), d = document.createElement('dd');
    t.textContent = k; d.textContent = v || 'Belum pasti'; dl.append(t, d);
  }
  const e = estimate();
  $('est').textContent = e ? e.each : 'Pilih cut dulu';
  $('tot').textContent = parseInt(S.f.qty) < MIN_ORDER ? `Minimum order ${MIN_ORDER} helai` : e?.total ? `Lebih kurang ${e.total} untuk ${parseInt(S.f.qty)} helai` : 'Isi jumlah helai untuk tengok total';
  $('pick').src = S.picked ? src(S.design, S.colour) : 'img/science-long.webp';
  $('pick').alt = S.picked ? 'Your chosen design' : 'Example of a custom DripLab jersey';
  const msg = "Hi DripLab, saya nak tanya harga custom jersey.\n\n" + rows.filter(r => r[1]).map(r => r.join(': ')).join('\n');
  const full = msg + (e ? `\nAnggaran website: ${e.each}${e.total ? `, lebih kurang ${e.total} semua` : ''}` : '');
  $('send').href = wa(full);
  return full;
}

function sizes() {
  chips('charts', Object.keys(CHARTS), v => v === S.chart, 'chart');
  const [h, ...rows] = CHARTS[S.chart], cols = h.split(','), ci = cols.indexOf('Chest'), want = parseFloat(S.f.chest);
  const data = rows.map(r => r.split(' ')), hit = ci > 0 && want ? data.findIndex(r => +r[ci] >= want) : -1;
  $('tbl').innerHTML = `<thead><tr>${cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${data.map((r, i) => `<tr${i === hit ? ' class="hit"' : ''}>${r.map((v, n) => n ? `<td>${v}</td>` : `<th scope="row">${v.replace('_', ' ')}</th>`).join('')}</tr>`).join('')}</tbody>`;
  $('fit').textContent = !want ? '' : ci < 0 ? 'Saiz shorts ikut pinggang dan pinggul. Banding dengan seluar yang selesa anda pakai.'
    : hit < 0 ? 'Lebih besar dari jadual ini. Mesej kami, kami tolong.'
    : `Cuba saiz ${data[hit][0].replace('_', ' ')} (chest ${data[hit][ci]} inci).`;
}

// Everything marked data-promo shows only while the promo runs.
function promo() {
  const on = promoOn(), list = rows => rows.map(([n, p, was]) => `<li><span>${n}</span><b>RM${p}</b><s>RM${was}</s></li>`).join('');
  for (const e of document.querySelectorAll('[data-promo]')) e.hidden = !on;
  $('promojersey').innerHTML = list(Object.entries(PROMO.jersey).map(([n, p]) => [{ 'Short sleeve': 'Lengan pendek', '3/4 sleeve': 'Lengan 3/4', 'Long sleeve': 'Lengan panjang' }[n] || n, p, PRICES[n]]));
  $('promocorporate').innerHTML = list(PROMO.corporate);
}

function prices() {
  const row = (n, k) => `<tr><th scope="row">${n}</th><td>RM${PRICES[n]}</td><td>${PRICES[k] ? 'RM' + PRICES[k] : 'Tanya kami'}</td></tr>`;
  $('ptbl').innerHTML = `<thead><tr><th scope="col">Sehelai</th><th scope="col">Dewasa</th><th scope="col">Kids</th></tr></thead><tbody>${row('Short sleeve', 'Kids short sleeve')}${row('3/4 sleeve')}${row('Long sleeve', 'Kids long sleeve')}${row('Muslimah', 'Kids Muslimah')}${row('Singlet', 'Kids singlet')}</tbody>`;
}

function shirts() {
  $('shirts').innerHTML = SHIRTS.map(([k, n]) => `<li><a href="${wa(`Hi DripLab, saya nak tanya pasal work shirt ${k} (${n}).`)}"><img loading="lazy" src="img/designs/${k.toLowerCase()}.webp" alt="Work shirt ${k}, ${n}"><b>${k}</b></a></li>`).join('');
}

function all() { shirts(); promo(); prices(); cards(); build(); summary(); sizes(); }

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const { k, v, d, c, use } = b.dataset;
  if (k === 'cuts') S.cuts = S.cuts.includes(v) ? S.cuts.filter(x => x !== v) : CUTS.filter(x => x === v || S.cuts.includes(x));
  else if (k === 'neck' || k === 'fabric' || k === 'fit') S[k] = S[k] === v ? '' : v;
  else if (k) S[k] = v;
  else if (d) { S.shown[d] = +c; if (S.picked && S.design === +d) S.colour = +c; }
  else if (use) { S.design = +use; S.colour = S.shown[use] || 0; S.picked = true; }
  else if (b.id === 'copy') {
    const msg = summary();
    (navigator.clipboard ? navigator.clipboard.writeText(msg) : Promise.reject()).then(() => { $('said').textContent = `Dah copy. Paste ke ${PHONE_TEXT}.`; }, () => { $('said').textContent = msg; });
    return;
  } else return;
  if (k === 'cat') cards(); else if (k === 'chart') sizes(); else if (k) { build(); summary(); } else { cards(); summary(); }
  $(b.id)?.focus({ preventScroll: true });
  if (use) $('build').scrollIntoView();
});
document.addEventListener('input', e => {
  if (!FIELDS.includes(e.target.id)) return;
  S.f[e.target.id] = e.target.value; e.target.id === 'chest' ? sizes() : summary();
});
$('form').addEventListener('submit', e => e.preventDefault());
for (const a of document.querySelectorAll('[data-wa]')) a.href = wa(`Hi DripLab, saya nak tanya pasal ${a.dataset.wa || 'custom jersey'}.`);
for (const n of document.querySelectorAll('[data-num]')) n.textContent = PHONE_TEXT;

// Keeps choices when the preview page reloads itself; does nothing on a normal website.
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
const boot = d => { if (d?.f) { S = { ...start, ...d }; for (const id of FIELDS) $(id).value = S.f[id] || ''; } all(); };
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
