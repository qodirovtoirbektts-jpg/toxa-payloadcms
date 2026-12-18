const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const fields = [
  { key: 'sarlavha', label: 'Sarlavha', type: 'text', on: true, locked: true, extra: 'required: true', sample: 'Chilonzorda yangi park ochildi' },
  { key: 'slug', label: 'Havola (slug)', type: 'text', on: true, extra: 'unique: true', sample: 'chilonzorda-yangi-park' },
  { key: 'rasm', label: 'Asosiy rasm', type: 'upload', on: true, extra: "relationTo: 'media'", sample: { url: '/media/park.jpg', width: 1200, height: 800 } },
  { key: 'matn', label: 'Matn', type: 'richText', on: true, sample: 'Park 4 gektar maydonda joylashgan…' },
  { key: 'rukn', label: 'Rukn', type: 'select', on: false, extra: "options: ['Shahar', 'Sport', 'Iqtisod']", sample: 'Shahar' },
  { key: 'muallif', label: 'Muallif', type: 'relationship', on: false, extra: "relationTo: 'mualliflar'", sample: { id: 7, ism: 'Dilnoza Rahimova' } },
  { key: 'sana', label: 'Eʼlon qilingan sana', type: 'date', on: true, sample: '2026-12-18T09:30:00.000Z' },
  { key: 'muhim', label: 'Bosh sahifaga chiqsin', type: 'checkbox', on: false, sample: true }
];

function renderToggles() {
  $('#fieldToggles').innerHTML = fields.map((f, i) => `
    <label class="${f.locked ? 'locked' : ''}"><input type="checkbox" data-i="${i}" ${f.on ? 'checked' : ''} ${f.locked ? 'disabled' : ''}><span>${f.label}</span></label>`).join('');
}

function renderSchema() {
  const on = fields.filter((f) => f.on);
  const line = (f) => `    { <span class="p">name</span>: <span class="s">'${f.key}'</span>, <span class="p">type</span>: <span class="s">'${f.type}'</span>${f.extra ? `, ${f.extra.replace(/'([^']*)'/g, '<span class="s">\'$1\'</span>').replace(/^(\w+):/, '<span class="p">$1</span>:')}` : ''} },`;
  $('#schemaCode').innerHTML = `<span class="k">import</span> { Toplam } <span class="k">from</span> <span class="s">'sahifa'</span>;

<span class="k">export const</span> Yangiliklar: Toplam = {
  <span class="p">slug</span>: <span class="s">'yangiliklar'</span>,
  <span class="p">yozuv</span>: [<span class="s">'lotin'</span>, <span class="s">'kirill'</span>],
  <span class="p">fields</span>: [
${on.map(line).join('\n')}
  ],
};`;

  $('#adminView').innerHTML = `<div class="admin">
    <p class="crumb">Yangiliklar <i class="fa-solid fa-chevron-right"></i> Yangi</p>
    ${on.map((f) => {
      if (f.type === 'checkbox') return `<label class="a-check"><span class="box on"></span>${f.label}</label>`;
      if (f.type === 'upload') return `<div class="a-field"><span>${f.label}</span><div class="a-upload"><i class="fa-regular fa-image"></i> park.jpg · 1200×800</div></div>`;
      if (f.type === 'richText') return `<div class="a-field"><span>${f.label}</span><div class="a-rich"><div class="a-tools"><b>B</b><i>I</i><u>U</u><i class="fa-solid fa-link"></i><i class="fa-solid fa-list-ul"></i></div>${esc(f.sample)}</div></div>`;
      if (f.type === 'select') return `<div class="a-field"><span>${f.label}</span><div class="a-input">${f.sample} <i class="fa-solid fa-chevron-down"></i></div></div>`;
      if (f.type === 'relationship') return `<div class="a-field"><span>${f.label}</span><div class="a-input"><span class="pill">${f.sample.ism}</span></div></div>`;
      if (f.type === 'date') return `<div class="a-field"><span>${f.label}</span><div class="a-input">18.12.2026, 14:30 <i class="fa-regular fa-calendar"></i></div></div>`;
      return `<div class="a-field"><span>${f.label}${f.locked ? ' *' : ''}</span><div class="a-input">${esc(f.sample)}</div></div>`;
    }).join('')}
    <div class="a-actions"><span class="a-btn ghost">Qoralama</span><span class="a-btn">Eʼlon qilish</span></div>
  </div>`;

  const doc = { id: 128 };
  on.forEach((f) => { doc[f.key] = f.sample; });
  doc.createdAt = '2026-12-18T09:12:44.000Z';
  $('#apiView code').innerHTML = `<span class="c">// GET /api/yangiliklar/128</span>\n${esc(JSON.stringify(doc, null, 2))
    .replace(/(&quot;[^&]+&quot;)(:)/g, '<span class="p">$1</span>$2')}`;
}

// Lotin → kirill. Kirill harflari Unicode kodlari bilan yozilgan
const C = (s) => String.fromCharCode(...s.split(' ').map((h) => parseInt(h, 16)));
const pairs = [
  ['yoʻ', C('439 45e')], ["yo'", C('439 45e')], ['oʻ', C('45e')], ['gʻ', C('493')], ["o'", C('45e')], ["g'", C('493')], ['sh', C('448')], ['ch', C('447')],
  ['yo', C('451')], ['yu', C('44e')], ['ya', C('44f')], ['ye', C('435')],
  ['a', C('430')], ['b', C('431')], ['d', C('434')], ['e', C('435')], ['f', C('444')], ['g', C('433')], ['h', C('4b3')],
  ['i', C('438')], ['j', C('436')], ['k', C('43a')], ['l', C('43b')], ['m', C('43c')], ['n', C('43d')], ['o', C('43e')],
  ['p', C('43f')], ['q', C('49b')], ['r', C('440')], ['s', C('441')], ['t', C('442')], ['u', C('443')], ['v', C('432')],
  ['x', C('445')], ['y', C('439')], ['z', C('437')], ['ʼ', C('44a')], ['’', C('44a')]
];
const E_START = C('44d'); // soʻz boshidagi «e»
function toCyr(text) {
  let out = '';
  let i = 0;
  while (i < text.length) {
    const rest = text.slice(i);
    const low = rest.toLowerCase();
    const prev = i ? text[i - 1] : ' ';
    const wordStart = !/[a-zʻʼ'’]/i.test(prev);
    if (low[0] === 'e' && wordStart) {
      out += rest[0] === 'E' ? E_START.toUpperCase() : E_START;
      i += 1;
      continue;
    }
    const hit = pairs.find(([lat]) => low.startsWith(lat));
    if (!hit) { out += text[i]; i += 1; continue; }
    const [lat, cyr] = hit;
    out += rest[0] !== rest[0].toLowerCase() ? cyr.toUpperCase() : cyr;
    i += lat.length;
  }
  return out;
}

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  renderToggles();
  renderSchema();
  $('#fieldToggles').addEventListener('change', (e) => {
    const i = e.target.dataset.i;
    if (i === undefined) return;
    fields[i].on = e.target.checked;
    renderSchema();
  });
  $$('.pane-tabs button').forEach((b) => b.addEventListener('click', () => {
    $$('.pane-tabs button').forEach((x) => x.classList.toggle('on', x === b));
    $('#adminView').hidden = b.dataset.tab !== 'admin';
    $('#apiView').hidden = b.dataset.tab !== 'api';
  }));

  const upd = () => { $('#cyrOut').textContent = toCyr($('#latIn').value); };
  $('#latIn').addEventListener('input', upd);
  upd();

  $('#copyBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('#cmd').textContent);
      toast('Buyruq nusxalandi. Eslatma: bu UI namunasi, paket mavjud emas.');
    } catch {
      toast('Nusxa olib boʻlmadi — buyruqni qoʻlda belgilang.');
    }
  });

  const menuBtn = $('#menuBtn');
  const setMenu = (o) => {
    $('#nav').classList.toggle('open', o);
    menuBtn.setAttribute('aria-expanded', String(o));
    menuBtn.innerHTML = `<i class="fa-solid fa-${o ? 'xmark' : 'bars'}"></i>`;
  };
  menuBtn.addEventListener('click', () => setMenu(!$('#nav').classList.contains('open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
});

window.__toCyr = toCyr;
