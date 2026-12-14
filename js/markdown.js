/* A small Markdown renderer for lesson and question text.
   Supports: # headings, paragraphs, **bold**, *italic*, `code`, lists, tables, > quotes,
   callouts (> [!tip] Title), :::example Title ... ::: blocks, raw HTML lines,
   math helpers: \frac{a}{b}, x^{2} or x^2, H_{2}O, \sqrt{x}, and placeholders {{check:N}} / {{video}}. */
(function () {
  'use strict';
  const GED = window.GED;

  const ICONS = { example: '✏️', tip: '💡', key: '🔑', warn: '⚠️', note: '📝', strategy: '🎯', steps: '👣' };
  const LABELS = { example: 'Worked example', tip: 'Tip', key: 'Key idea', warn: 'Watch out', note: 'Note', strategy: 'Test strategy', steps: 'Steps', solution: 'Solution' };
  function tag(type) { return (ICONS[type] ? '<span class="block-icon" aria-hidden="true">' + ICONS[type] + '</span>' : '') + '<span class="block-tag">' + (LABELS[type] || type) + '</span>'; }

  function inline(s) {
    // protect inline code first
    const codes = [];
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = s
      .replace(/\\text\{([^{}]*)\}/g, '$1')
      .replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>')
      .replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>')
      .replace(/\\sqrt\[(\d+)\]\{([^{}]*)\}/g, '<span class="sqrt"><sup class="idx">$1</sup><span class="rad">&radic;</span><span class="radicand">$2</span></span>')
      .replace(/\\sqrt\{([^{}]*)\}/g, '<span class="sqrt"><span class="rad">&radic;</span><span class="radicand">$1</span></span>')
      .replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, '<span class="frac"><span class="num">$1</span><span class="den">$2</span></span>')
      .replace(/([A-Za-z0-9)\]])\^(-?[0-9a-z])/g, '$1<sup>$2</sup>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[^)\s]*)\)/g, function (_, t, u) {
        const ext = /^https?:/.test(u);
        return '<a href="' + u + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + t + '</a>';
      })
      .replace(/--/g, '&ndash;');
    s = s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return '<code>' + GED.esc(codes[+i]) + '</code>'; });
    return s;
  }

  function render(src) {
    if (!src) return '';
    const lines = String(src).replace(/\r/g, '').replace(/^\n+|\s+$/g, '').split('\n');
    // strip common indentation (lets authors indent template literals)
    let minIndent = Infinity;
    lines.forEach(function (l) { if (l.trim()) minIndent = Math.min(minIndent, l.match(/^ */)[0].length); });
    if (minIndent === Infinity) minIndent = 0;
    for (let i = 0; i < lines.length; i++) lines[i] = lines[i].slice(minIndent);

    let out = '';
    let i = 0;
    while (i < lines.length) {
      let line = lines[i];
      const t = line.trim();

      if (!t) { i++; continue; }

      // custom block  :::type Title
      let m = t.match(/^:::(\w+)\s*(.*)$/);
      if (m) {
        const type = m[1], title = m[2];
        const body = [];
        i++;
        let depth = 1;
        while (i < lines.length) {
          const tt = lines[i].trim();
          if (/^:::\w+/.test(tt)) depth++;
          else if (tt === ':::') { depth--; if (depth === 0) break; }
          body.push(lines[i]);
          i++;
        }
        i++;
        if (type === 'solution') {
          out += '<details class="block block-solution"><summary>' + (title ? inline(title) : 'Show solution') + '</summary><div class="block-body">' + render(body.join('\n')) + '</div></details>';
        } else {
          out += '<div class="block block-' + type + '"><div class="block-title">' + tag(type) + (title ? ' ' + inline(title) : '') + '</div><div class="block-body">' + render(body.join('\n')) + '</div></div>';
        }
        continue;
      }

      // placeholders
      m = t.match(/^\{\{(check|video|figure):?([\w-]*)\}\}$/);
      if (m) { out += '<div class="ph" data-ph="' + m[1] + '" data-arg="' + m[2] + '"></div>'; i++; continue; }

      // raw HTML block: starts with < and continues until blank line
      if (/^<[a-zA-Z!/]/.test(t)) {
        const buf = [];
        while (i < lines.length && lines[i].trim()) { buf.push(lines[i]); i++; }
        out += buf.join('\n');
        continue;
      }

      // heading
      m = t.match(/^(#{1,4})\s+(.*)$/);
      if (m) { const n = Math.min(4, m[1].length); out += '<h' + n + '>' + inline(m[2]) + '</h' + n + '>'; i++; continue; }

      // hr
      if (/^(-{3,}|\*{3,})$/.test(t)) { out += '<hr>'; i++; continue; }

      // table
      if (t[0] === '|' && i + 1 < lines.length && /^\|?(\s*:?-+:?\s*\|)+(\s*:?-+:?\s*)?$/.test(lines[i + 1].trim())) {
        const row = function (l) { return l.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); };
        const head = row(t);
        const aligns = row(lines[i + 1]).map(function (c) { return /:$/.test(c) ? (/^:/.test(c) ? 'center' : 'right') : ''; });
        i += 2;
        let html = '<div class="table-wrap"><table><thead><tr>' + head.map(function (c, j) { return '<th' + (aligns[j] ? ' style="text-align:' + aligns[j] + '"' : '') + '>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
        while (i < lines.length && lines[i].trim()[0] === '|') {
          html += '<tr>' + row(lines[i]).map(function (c, j) { return '<td' + (aligns[j] ? ' style="text-align:' + aligns[j] + '"' : '') + '>' + inline(c) + '</td>'; }).join('') + '</tr>';
          i++;
        }
        out += html + '</tbody></table></div>';
        continue;
      }

      // quote / callout
      if (t[0] === '>') {
        const buf = [];
        while (i < lines.length && lines[i].trim()[0] === '>') { buf.push(lines[i].trim().replace(/^>\s?/, '')); i++; }
        const cm = buf[0].match(/^\[!(\w+)\]\s*(.*)$/);
        if (cm) {
          const type = cm[1].toLowerCase();
          out += '<div class="block block-' + type + '"><div class="block-title">' + tag(type) + (cm[2] ? ' ' + inline(cm[2]) : '') + '</div><div class="block-body">' + render(buf.slice(1).join('\n')) + '</div></div>';
        } else {
          out += '<blockquote>' + render(buf.join('\n')) + '</blockquote>';
        }
        continue;
      }

      // lists
      if (/^([-*]|\d+[.)])\s+/.test(t)) {
        const ordered = /^\d/.test(t);
        let html = ordered ? '<ol>' : '<ul>';
        while (i < lines.length && /^([-*]|\d+[.)])\s+/.test(lines[i].trim())) {
          let item = lines[i].trim().replace(/^([-*]|\d+[.)])\s+/, '');
          i++;
          // continuation lines (indented)
          while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+[.)])\s+/.test(lines[i])) { item += ' ' + lines[i].trim(); i++; }
          html += '<li>' + inline(item) + '</li>';
        }
        out += html + (ordered ? '</ol>' : '</ul>');
        continue;
      }

      // paragraph
      const buf = [t];
      i++;
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>|\||:::|<[a-zA-Z]|([-*]|\d+[.)])\s+|\{\{)/.test(lines[i].trim())) { buf.push(lines[i].trim()); i++; }
      out += '<p>' + inline(buf.join(' ')) + '</p>';
    }
    return out;
  }

  GED.md = render;
  GED.mdInline = function (s) { return inline(String(s == null ? '' : s)); };
})();
