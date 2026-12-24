import {
  PARISH_INFO,
  PROGRAM_ITEMS,
  PROGRAM_PARTS,
  type ProgramItem,
} from '../data/program';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderItemHtml(item: ProgramItem): string {
  const blocksHtml = item.blocks
    .map((block) => {
      if (block.emphasis === 'pause') {
        const direction = block.direction
          ? `<p class="direction">${escapeHtml(block.direction)}</p>`
          : '';
        return `${direction}<div class="pause"><span>Pause &middot; ${escapeHtml(block.lines[0] ?? '')}</span></div>`;
      }

      if (block.emphasis === 'reading') {
        const rows = block.lines
          .map(
            (line, i) =>
              `<li><span>${escapeHtml(line)}</span><span class="num">0${i + 1}</span></li>`,
          )
          .join('\n          ');
        return `<ol class="readings">\n          ${rows}\n        </ol>`;
      }

      const isChorus = block.emphasis === 'chorus' || block.emphasis === 'refrain';
      const labelParts: string[] = [];
      if (block.label) labelParts.push(`<strong>${escapeHtml(block.label)}</strong>`);
      if (block.direction) {
        labelParts.push(`<em>${escapeHtml(block.direction)}</em>`);
      }
      const labelHtml = labelParts.length
        ? `<p class="block-label">${labelParts.join(' &middot; ')}</p>`
        : '';

      const linesHtml = block.lines
        .map((line) => `<p>${escapeHtml(line)}</p>`)
        .join('\n          ');

      return `<div class="${isChorus ? 'block chorus' : 'block'}">
          ${labelHtml}
          ${linesHtml}
        </div>`;
    })
    .join('\n      ');

  const subtitleHtml = item.subtitle
    ? `<p class="subtitle">${escapeHtml(item.subtitle)}</p>`
    : '';
  const cueHtml = item.cue ? `<p class="cue">${escapeHtml(item.cue)}</p>` : '';

  return `<article id="${escapeHtml(item.id)}" class="hymn">
      <div class="meta">${escapeHtml(item.number)} &middot; ${escapeHtml(item.role)} &middot; ${escapeHtml(item.language)}</div>
      <h3>${escapeHtml(item.title)}</h3>
      ${subtitleHtml}
      ${cueHtml}
      <div class="lyrics">
      ${blocksHtml}
      </div>
    </article>`;
}

export function generateStandaloneHtml(): string {
  const sectionsHtml = PROGRAM_PARTS.map((part, idx) => {
    const items = PROGRAM_ITEMS.filter((i) => i.part === part.id)
      .map(renderItemHtml)
      .join('\n    ');
    return `<section id="section-${escapeHtml(part.id)}" class="${idx > 0 ? 'page-break' : ''}">
      <div class="section-head">
        <p class="kicker">${escapeHtml(part.label)}</p>
        <h2>${escapeHtml(part.heading)}</h2>
        <p class="section-desc">${escapeHtml(part.description)}</p>
      </div>
      ${items}
    </section>`;
  }).join('\n\n    ');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(PARISH_INFO.name)} — ${escapeHtml(PARISH_INFO.occasion)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Source+Serif+4:ital,wght@0,400;0,500;0,600;1,400&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #FBF8F3;
      --surface: #F3ECE1;
      --text: #1F1B18;
      --muted: #6B5D51;
      --accent: #7F1D1D;
      --border: #E4DCD0;
      --lyric-size: 17px;
    }
    html.dark {
      --bg: #141110;
      --surface: #1E1916;
      --text: #F3ECE1;
      --muted: #B5A594;
      --accent: #D4AF6A;
      --border: #2E2724;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      line-height: 1.6;
      transition: background 0.2s, color 0.2s;
    }
    .toolbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
      padding: 12px 20px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .toolbar-brand {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 20px;
      font-weight: 600;
      text-decoration: none;
      color: var(--text);
    }
    .toolbar-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    button {
      font: inherit;
      font-size: 13px;
      padding: 7px 12px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      border-radius: 6px;
      cursor: pointer;
    }
    button:hover { background: var(--surface); }
    button.primary {
      background: var(--accent);
      color: #FDF9F4;
      border-color: var(--accent);
    }
    html.dark button.primary { color: #17120E; }
    main {
      max-width: 780px;
      margin: 0 auto;
      padding: 40px 24px 80px;
    }
    header.parish {
      text-align: center;
      padding-bottom: 32px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 40px;
    }
    header.parish h1 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: clamp(2.1rem, 5vw, 3.2rem);
      font-weight: 600;
      margin: 0 0 8px;
      line-height: 1.1;
    }
    header.parish p {
      margin: 2px 0;
      color: var(--muted);
      font-size: 15px;
    }
    .outline {
      background: var(--surface);
      border-radius: 8px;
      padding: 28px 32px;
      margin-bottom: 48px;
    }
    .outline h2 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 28px;
      margin: 0 0 18px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--border);
    }
    .outline-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 28px;
    }
    .outline h3 {
      font-size: 13px;
      color: var(--accent);
      letter-spacing: 0.03em;
      margin: 0 0 10px;
      font-weight: 600;
    }
    .outline h4 {
      font-size: 12px;
      color: var(--muted);
      margin: 14px 0 6px;
      font-weight: 600;
    }
    .outline ol, .outline ul {
      margin: 0;
      padding-left: 20px;
      font-size: 14px;
      line-height: 1.75;
    }
    .outline ul.sub {
      list-style: disc;
      padding-left: 20px;
      margin-top: 2px;
    }
    .outline a {
      color: var(--text);
      text-decoration: none;
    }
    .outline a:hover {
      color: var(--accent);
      text-decoration: underline;
    }
    .muted { color: var(--muted); font-size: 12px; }
    .section-head {
      border-bottom: 1px solid var(--border);
      padding-bottom: 16px;
      margin: 48px 0 8px;
    }
    .kicker {
      font-size: 13px;
      font-weight: 600;
      color: var(--accent);
      margin: 0 0 4px;
    }
    .section-head h2 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 2.3rem;
      font-weight: 600;
      margin: 0;
      line-height: 1.12;
    }
    .section-desc {
      margin: 8px 0 0;
      color: var(--muted);
      font-size: 15px;
    }
    article.hymn {
      padding: 36px 0;
      border-bottom: 1px solid var(--border);
      break-inside: avoid;
      page-break-inside: avoid;
    }
    .meta {
      font-size: 13px;
      color: var(--muted);
    }
    article.hymn h3 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 2rem;
      font-weight: 600;
      margin: 6px 0 0;
      line-height: 1.15;
    }
    .subtitle {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-style: italic;
      font-size: 18px;
      color: var(--muted);
      margin: 2px 0 0;
    }
    .cue {
      font-size: 13px;
      font-style: italic;
      color: var(--muted);
      margin: 6px 0 0;
    }
    .lyrics {
      margin-top: 22px;
      font-family: 'Source Serif 4', Georgia, serif;
      font-size: var(--lyric-size);
      line-height: 1.8;
    }
    .block { margin-bottom: 20px; }
    .block p { margin: 0; }
    .block.chorus {
      background: var(--surface);
      padding: 16px 20px;
      border-radius: 6px;
      font-weight: 500;
    }
    .block-label {
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      font-size: 12px;
      color: var(--accent);
      margin-bottom: 6px !important;
      letter-spacing: 0.02em;
    }
    .block-label em {
      color: var(--muted);
      font-weight: 400;
    }
    .direction {
      font-size: 14px;
      font-style: italic;
      color: var(--accent);
      margin: 0 0 8px;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    }
    .pause {
      display: flex;
      align-items: center;
      gap: 14px;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      font-size: 12px;
      color: var(--muted);
      margin: 16px 0;
    }
    .pause::before, .pause::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--border);
    }
    .readings {
      list-style: none;
      padding: 0;
      margin: 0;
      border-top: 1px solid var(--border);
    }
    .readings li {
      display: flex;
      justify-content: space-between;
      padding: 12px 0;
      border-bottom: 1px solid var(--border);
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 22px;
    }
    .readings .num {
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      font-size: 12px;
      color: var(--muted);
    }
    footer {
      text-align: center;
      margin-top: 56px;
      padding-top: 24px;
      border-top: 1px solid var(--border);
      color: var(--muted);
      font-size: 14px;
    }
    @media print {
      .toolbar { display: none !important; }
      body { background: #fff !important; color: #111 !important; }
      main { max-width: 100%; padding: 0; }
      .page-break { break-before: page; page-break-before: always; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <a class="toolbar-brand" href="#top">${escapeHtml(PARISH_INFO.name)}</a>
    <div class="toolbar-actions">
      <button type="button" onclick="resize(-2)" aria-label="Decrease font size">A&minus;</button>
      <button type="button" onclick="resize(2)" aria-label="Increase font size">A+</button>
      <button type="button" onclick="toggleTheme()" id="themeBtn">Candlelight</button>
      <button type="button" class="primary" onclick="window.print()">Print Booklet</button>
    </div>
  </div>

  <main id="top">
    <header class="parish">
      <h1>${escapeHtml(PARISH_INFO.name)}</h1>
      <p>${escapeHtml(PARISH_INFO.address)}</p>
      <p>${escapeHtml(PARISH_INFO.phone)}</p>
      <p style="margin-top: 12px; color: var(--accent); font-weight: 500;">${escapeHtml(PARISH_INFO.occasion)}</p>
    </header>

    <section class="outline" aria-label="Order of Program">
      <h2>Order of Program</h2>
      <div class="outline-grid">
        <div>
          <h3>A. CAROLING</h3>
          <ol>
            <li><a href="#christmas-in-our-hearts">&ldquo;Christmas in Our Hearts&rdquo;</a></li>
            <li>
              Christmas Medley:
              <ul class="sub">
                <li><a href="#noche-buena">&ldquo;Noche Buena&rdquo;</a></li>
                <li><a href="#sa-may-bahay">&ldquo;Sa May Bahay&rdquo;</a></li>
                <li><a href="#ang-pasko-ay-sumapit">&ldquo;Ang Pasko ay Sumapit&rdquo;</a></li>
              </ul>
            </li>
          </ol>
        </div>

        <div>
          <h3>B. MASS</h3>
          <p style="margin: 0 0 8px; font-size: 14px;">
            <strong>Entrance Song:</strong> <a href="#come-o-ye-faithful">&ldquo;Come, O Ye Faithful&rdquo;</a>
          </p>

          <h4>Mass Songs</h4>
          <ul>
            <li>Kyrie: <a href="#kyrie-eleison">&ldquo;Panginoon, Maawa Ka&rdquo;</a></li>
            <li><a href="#glory-to-god">&ldquo;Glory to God in the Highest&rdquo;</a></li>
            <li><a href="#liturgy-of-the-word">First Reading, Psalm, Second Reading, Gospel</a></li>
            <li>Preparation of Gifts / Offertory: <a href="#paghahandog-ng-sarili">&ldquo;Paghahandog ng Sarili&rdquo;</a></li>
            <li><a href="#holy-holy">&ldquo;Holy, Holy, Holy&rdquo;</a> <span class="muted">(English)</span></li>
            <li><a href="#when-we-eat-this-bread">&ldquo;When We Eat This Bread&rdquo;</a> <span class="muted">(English)</span></li>
            <li><a href="#great-amen">&ldquo;The Great Amen&rdquo;</a> <span class="muted">(English)</span></li>
            <li><a href="#lords-prayer">&ldquo;Our Father&rdquo;</a> <span class="muted">(English)</span></li>
            <li><a href="#agnus-dei">&ldquo;Agnus Dei&rdquo;</a> <span class="muted">(Latin)</span></li>
          </ul>

          <h4>Communion Songs</h4>
          <ul>
            <li><a href="#silent-night">&ldquo;Silent Night&rdquo;</a></li>
            <li><a href="#himig-ng-pasko">&ldquo;Himig ng Pasko&rdquo;</a></li>
            <li><a href="#o-holy-night">&ldquo;O Holy Night&rdquo;</a></li>
          </ul>

          <h4>After Communion</h4>
          <ul>
            <li><a href="#soul-of-christ">&ldquo;Soul of Christ&rdquo;</a> <span class="muted">(English)</span></li>
          </ul>

          <h4>Sending Forth Hymn / Recessional</h4>
          <ol>
            <li><a href="#pasko-na-naman">&ldquo;Pasko na Naman&rdquo;</a></li>
            <li><a href="#joy-to-the-world">&ldquo;Joy to the World&rdquo;</a></li>
          </ol>
        </div>
      </div>
    </section>

    ${sectionsHtml}

    <footer>
      <p><strong>${escapeHtml(PARISH_INFO.name)}</strong></p>
      <p>${escapeHtml(PARISH_INFO.address)} &middot; ${escapeHtml(PARISH_INFO.phone)}</p>
    </footer>
  </main>

  <script>
    var size = 17;
    function resize(delta) {
      size = Math.min(28, Math.max(14, size + delta));
      document.documentElement.style.setProperty('--lyric-size', size + 'px');
    }
    function toggleTheme() {
      var dark = document.documentElement.classList.toggle('dark');
      document.getElementById('themeBtn').textContent = dark ? 'Paper' : 'Candlelight';
    }
  </script>
</body>
</html>
`;
}

export function downloadStandaloneHtml(): void {
  const html = generateStandaloneHtml();
  const blob = new Blob([html], {type: 'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'our-lady-of-the-holy-rosary-christmas.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
