/* Shared browser runtime for existing pyremark Markdown decks. No build step. */
(() => {
  'use strict';
  if (!document.getElementById('viewer-status')) return;
  const viewerURL = new URL(location.href);
  const rootURL = new URL('./', document.currentScript.src);
  let status = document.getElementById('viewer-status');
  let panel, search, results, title;

  // Build each slide independently of navigation history, including direct links.
  function addProgress(slides) {
    const topics = [];
    let section = "";
    const pages = document.querySelectorAll('.remark-slides-area .remark-slide-content');
    slides.forEach((slide, index) => {
      const page = pages[index];
      if (slide.properties.section === 'start') {
        topics.length = 0;
        section = page?.querySelector('h1')?.textContent.trim() || '';
        return;
      }
      const topic = (slide.properties.progress || '').trim();
      if (topic === 'hide') return;
      if (topic && topic !== topics[topics.length - 1]) topics.push(topic);
      if (!topics.length || !page || page.querySelector('.left-column')) return;
      const list = document.createElement('ol');
      const column = document.createElement('aside');
      column.className = 'lecture-progress';
      if (section) {
        const title = document.createElement('div');
        title.className = 'progress-title';
        title.textContent = section;
        column.appendChild(title);
      }
      column.appendChild(list);
      list.setAttribute('aria-label', 'Lecture progress');
      for (const label of topics) {
        const item = document.createElement('li');
        item.textContent = label;
        list.appendChild(item);
      }
      list.lastElementChild.setAttribute('aria-current', 'step');
      page.classList.add('with-progress');
      page.prepend(column);
    });
  }

  // Match pyremark's initial MultiMarkdown-style metadata, including optional
  // delimiters, repeated keys and indented continuations. Leave slide properties
  // (name/layout/class) after the header's blank line intact.
  function parseMetadata(text) {
    const lines = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n');
    let i = /^---(?:\s.*)?$/.test(lines[0]) ? 1 : 0;
    const config = {};
    let key;
    for (; i < lines.length; i++) {
      const line = lines[i];
      if (!line.trim() || /^(?:---|\.\.\.)(?:\s.*)?$/.test(line)) { i++; break; }
      const match = line.match(/^ {0,3}([A-Za-z0-9_-]+):\s*(.*)$/);
      if (match) {
        key = match[1].toLowerCase();
        config[key] = config[key] ? `${config[key]} ${match[2].trim()}` : match[2].trim();
      } else if (/^(?: {4}|\t)/.test(line) && key) {
        config[key] += ` ${line.trim()}`;
      } else break;
    }
    return { config, source: lines.slice(i).join('\n').replace(/^\n+/, '') };
  }
  function bool(value, fallback = false) {
    return value == null ? fallback : String(value).trim().toLowerCase() === 'true';
  }
  function stylesheet(url) {
    return new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet'; link.href = url;
      link.onload = resolve; link.onerror = () => reject(new Error(`Could not load stylesheet: ${url}`));
      document.head.append(link);
    });
  }
  function script(url) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = url; el.onload = resolve;
      el.onerror = () => reject(new Error(`Could not load script: ${url}`));
      document.head.append(el);
    });
  }
  function plain(text) {
    return text.replace(/<[^>]*>/g, ' ').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\.[\w.-]+\[/g, '')
      .replace(/[#*`\[\]]/g, '').replace(/\s+/g, ' ').trim();
  }
  function slideText(content) {
    return content.map(item => typeof item === 'string' ? item : slideText(item.content || [])).join('\n');
  }
  function resolveDeckAssets(deckURL) {
    const absolute = value => {
      // Fragment-only SVG references and slide links belong to this document.
      if (!value || value.startsWith('#')) return value;
      return new URL(value, deckURL).href;
    };
    const cssURLs = value => value.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/g,
      (match, quote, url) => url.startsWith('#') ? match : `url("${absolute(url)}")`);
    // Resolve authored assets on the rendered slides rather than changing the
    // document base. remark's history.replaceState('#N') must use viewer.html
    // with its deck/theme query intact, including after BrowserSync reloads.
    document.querySelectorAll('.remark-slide-content, .remark-slide-content *, .remark-slide-notes, .remark-slide-notes *').forEach(element => {
      for (const attribute of ['src', 'href', 'xlink:href', 'poster', 'data']) {
        if (element.hasAttribute(attribute)) {
          const value = element.getAttribute(attribute);
          if (value && !value.startsWith('#')) element.setAttribute(attribute, absolute(value));
        }
      }
      if (element.hasAttribute('style')) element.setAttribute('style', cssURLs(element.getAttribute('style')));
      if (element.tagName.toLowerCase() === 'style') element.textContent = cssURLs(element.textContent);
    });
  }

  async function main() {
    if (location.protocol === 'file:') throw new Error('Open the slides through a local web server. Run python3 -m http.server 8080 in the repository root, then visit http://localhost:8080/.');
    const deck = viewerURL.searchParams.get('deck') || document.body.dataset.deck;
    if (!deck) throw new Error('No deck selected. Open the course index and choose a slide deck.');
    const deckURL = new URL(deck, rootURL);
    if (deckURL.origin !== rootURL.origin || !deckURL.pathname.startsWith(rootURL.pathname) || !deckURL.pathname.toLowerCase().endsWith('.md')) {
      throw new Error('Select a Markdown deck inside this slides directory.');
    }
    const response = await fetch(deckURL, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Could not load deck (${response.status}): ${deck}`);
    const { config, source } = parseMetadata(await response.text());
    document.title = config.slide_title || deck.split('/').pop();

    // Keep the document base at the viewer URL so remark's fragment updates
    // preserve the selected deck. Deck styles and rendered assets resolve
    // explicitly against deckURL instead of using a <base> element.
    const home = document.getElementById('viewer-home');
    if (document.body.dataset.home) home.href = new URL(document.body.dataset.home, rootURL).href;
    else home.hidden = true;
    let cssURL = config.custom_css ? new URL(config.custom_css, deckURL) : new URL('styles/TokyoNightDay.css', rootURL);
    const theme = viewerURL.searchParams.get('theme');
    if (theme) {
      const themes = { catppuccin: 'Catppuccin', tokyonightday: 'TokyoNightDay' };
      const selected = themes[theme.toLowerCase()];
      if (!selected) throw new Error(`Unknown theme: ${theme}`);
      cssURL = new URL(`styles/${selected}.css`, rootURL);
    }
    if (cssURL) await stylesheet(cssURL);
    if (config.favicon) {
      const icon = document.createElement('link'); icon.rel = 'icon';
      icon.href = new URL(config.favicon, deckURL); document.head.append(icon);
    }
    const remarkURL = new URL('vendor/remark-0.15.0.js', rootURL);
    await script(remarkURL);
    window.slideshow = window.remark.create({
      source, ratio: config.aspect_ratio || '16:9',
      navigation: { scroll: bool(config.use_scroll), click: bool(config.use_click), touch: true },
      highlightStyle: config.highlight_style || (cssURL.pathname.endsWith('/TokyoNightDay.css') ? 'vs' : 'default')
    });
    const slideshow = window.slideshow;
    resolveDeckAssets(deckURL);
    addProgress(slideshow.getSlides());
    // remark 0.15 appends its layout via body.innerHTML, recreating existing
    // controls. Bind to the live elements only after remark has initialized.
    status = document.getElementById('viewer-status');
    panel = document.getElementById('viewer-panel');
    search = document.getElementById('viewer-search');
    results = document.getElementById('viewer-results');
    title = document.getElementById('viewer-panel-title');
    // Let remark resolve layout templates and incremental slides before indexing.
    // This keeps contents/search destinations aligned with actual slide numbers.
    const entries = slideshow.getSlides().map((slide, i) => {
      const text = slideText(slide.content).split(/^\?\?\?\s*$/m)[0];
      const heading = text.match(/^#{1,6}\s*(.+)$/m);
      return { number: i + 1, title: heading ? plain(heading[1]) : `Slide ${i + 1}`, text: plain(text) };
    });
    const hasContents = bool(config.add_sidebar);
    const hasSearch = bool(config.add_searchbar);
    let miniSearch;
    if (hasSearch) {
      await script(new URL('vendor/minisearch.min.js', rootURL));
      miniSearch = new window.MiniSearch({ idField: 'number', fields: ['title', 'text'], storeFields: ['number', 'title', 'text'], searchOptions: { prefix: true } });
      miniSearch.addAll(entries);
    }
    function populate(items) {
      results.replaceChildren();
      if (!items.length) { const li = document.createElement('li'); li.textContent = 'No matching slides.'; results.append(li); }
      for (const entry of items) {
        const li = document.createElement('li');
        const button = document.createElement('button'); button.type = 'button';
        button.textContent = `${entry.number}. ${entry.title}`;
        if (!search.hidden) { const small = document.createElement('small'); small.textContent = entry.text.slice(0, 150); button.append(small); }
        button.addEventListener('click', () => { panel.close(); slideshow.gotoSlide(entry.number); });
        li.append(button); results.append(li);
      }
    }
    function openPanel(mode) {
      search.hidden = mode !== 'search'; title.textContent = mode === 'search' ? 'Search slides' : 'Contents';
      search.value = ''; populate(entries); slideshow.pause();
      panel.showModal(); if (!search.hidden) search.focus();
    }
    panel.addEventListener('close', () => slideshow.resume());
    panel.addEventListener('click', event => { if (event.target === panel) { const r = panel.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) panel.close(); } });
    document.getElementById('viewer-close').onclick = () => panel.close();
    // Toolbar/dialog clicks should not advance decks with use_click enabled.
    document.getElementById('viewer-controls').addEventListener('click', event => event.stopPropagation());
    panel.addEventListener('click', event => event.stopPropagation());
    search.addEventListener('input', () => populate(search.value.trim() ? miniSearch.search(search.value.trim()) : entries));
    for (const [id, enabled, mode] of [['viewer-toc-button', hasContents, 'contents'], ['viewer-search-button', hasSearch, 'search']]) {
      const button = document.getElementById(id); button.hidden = !enabled;
      button.onclick = () => openPanel(mode);
    }
    window.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable) return;
      if (event.key === 'q' && hasContents) { event.preventDefault(); event.stopImmediatePropagation(); panel.open ? panel.close() : openPanel('contents'); }
      else if (event.key === 's' && hasSearch && !panel.open) { event.preventDefault(); event.stopImmediatePropagation(); openPanel('search'); }
    }, true);
    // Fragment links must refer to the viewer, not the Markdown directory base.
    document.querySelectorAll('.remark-slide-content a[href^="#"]').forEach(a => {
      a.href = `${viewerURL.href.split('#')[0]}${a.getAttribute('href')}`;
    });
    if (bool(config.use_mermaid)) {
      await script(new URL('vendor/mermaid.min.js', rootURL));
      document.querySelectorAll('code.language-mermaid, code.mermaid, code.remark-code.mermaid').forEach(code => {
        const lines = code.querySelectorAll('.remark-code-line');
        const div = document.createElement('div');
        div.className = 'mermaid';
        div.textContent = lines.length ? Array.from(lines, line => line.textContent).join('\n') : code.textContent;
        code.parentElement.replaceWith(div);
      });
      window.mermaid.initialize({ startOnLoad: false });
      await Promise.resolve(window.mermaid.init(undefined, document.querySelectorAll('.mermaid')));
    }
    if (bool(config.use_mathjax)) {
      window.MathJax = { tex: { inlineMath: [['$', '$'], ['\\(', '\\)']], displayMath: [['$$', '$$'], ['\\[', '\\]']], processEscapes: true }, options: { skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'] } };
      await script(new URL('vendor/mathjax-svg.js', rootURL));
      await window.MathJax.startup.promise;
    }
    await document.fonts.ready;
    status.hidden = true;
    document.getElementById('viewer-controls').hidden = false;
    document.documentElement.dataset.viewerReady = 'true';
    window.dispatchEvent(new Event('viewerready'));
  }
  main().catch(error => { console.error(error); status = document.getElementById('viewer-status'); status.hidden = false; status.textContent = `Slides could not be loaded.\n${error.message}`; document.documentElement.dataset.viewerError = 'true'; });
})();

(() => {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    try {
        const saved = localStorage.getItem('milodeck-index-theme');
        if (saved === 'dark' || saved === 'light') document.documentElement.dataset.theme = saved;
    } catch {}
    const root = document.documentElement;
    const modes = ['system', 'light', 'dark'];
    const symbols = { system: '◐', light: '☀', dark: '☾' };

    function showTheme(mode) {
        toggle.textContent = symbols[mode];
        const label = 'Theme setting (' + mode + '). Click to switch.';
        toggle.setAttribute('aria-label', label);
        toggle.title = label;
    }

    toggle.addEventListener('click', () => {
        const current = root.dataset.theme || 'system';
        const next = modes[(modes.indexOf(current) + 1) % modes.length];
        if (next === 'system') root.removeAttribute('data-theme');
        else root.dataset.theme = next;
        try {
            if (next === 'system') localStorage.removeItem('milodeck-index-theme');
            else localStorage.setItem('milodeck-index-theme', next);
        } catch {}
        showTheme(next);
    });
    showTheme(root.dataset.theme || 'system');
    toggle.hidden = false;

    const filter = document.getElementById('deck-filter');
    const sections = document.querySelectorAll('.week-row');
    const weekCount = document.getElementById('week-count');
    const deckCount = document.getElementById('deck-count');
    const empty = document.getElementById('empty-state');

    function updateListing() {
        const terms = filter.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        let weeks = 0;
        let decks = 0;
        for (const section of sections) {
            const week = section.getAttribute('aria-label');
            const weekNumber = week.match(/^Week (\d+)$/)?.[1];
            const searchLabel = weekNumber === undefined ? week : week + ' Week ' + weekNumber.padStart(2, '0');
            let matches = 0;
            for (const card of section.querySelectorAll('.slide-card')) {
                const searchable = (searchLabel + ' ' + card.textContent).toLowerCase();
                card.hidden = !terms.every(term => searchable.includes(term));
                if (!card.hidden) matches++;
            }
            section.hidden = matches === 0;
            if (matches && weekNumber !== undefined) weeks++;
            decks += section.querySelectorAll('a.slide-card:not([hidden])').length;
        }
        weekCount.textContent = weeks + (weeks === 1 ? ' week' : ' weeks');
        deckCount.textContent = decks + (decks === 1 ? ' lesson' : ' lessons');
        empty.hidden = Array.from(sections).some(section => !section.hidden);
    }

    filter.addEventListener('input', updateListing);
    updateListing();
    document.getElementById('deck-search').hidden = false;
})();
