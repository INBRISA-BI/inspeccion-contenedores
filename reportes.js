// Reportes de calidad a proveedores (formato DI-GC-01-01): un PDF por proveedor y mes, guardados en <carpeta>/<año>/<mes>/.
(function () {
  const CFG = window.APP_CONFIG, G = 'https://graph.microsoft.com/v1.0';
  const $ = (id) => document.getElementById(id);
  const LOGO = 'data:image/jpeg;base64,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';
  const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const NONE = 'Sin proveedor', SKIP = '__no', REPORTA = 'Dayan Villagra';
  // Nombres que vienen escritos de varias formas en la matriz
  const ALIAS = { 'INDUSTRIAS 1A': '1A' };
  const ES = ['1A', 'FULLER', 'INDUSTRIAS CAMPIN', NONE.toUpperCase()]; // los demás salen en inglés (se puede cambiar en pantalla)
  const EN_DEF = { 'Fuera de especificación dimensional': 'Out of dimensional specification', 'Color o tono diferente': 'Color or shade deviation', 'Contaminación o suciedad': 'Contamination or dirt', 'Mal sellado o empaque defectuoso': 'Poor sealing or defective packaging', 'Mal corte o rebaba': 'Bad cut or burrs', 'Peso fuera de rango': 'Weight out of range', 'Etiquetado o codificación incorrecta': 'Incorrect labeling or coding', 'Producto deformado o dañado': 'Deformed or damaged product', 'Humedad u oxidación': 'Moisture or rust', 'Otro': 'Other' };
  const EN_TRAT = { 'Reproceso': 'Rework', 'Reempaque': 'Repacking', 'Reclasificar como segunda calidad': 'Downgraded to second quality', 'Reincorporar al proceso': 'Returned to the process', 'Descarte': 'Scrapped', 'En espera de decisión': 'Pending decision' };
  const T = {
    es: { doc: 'DI-GC-01-01 Reportes de calidad a proveedores', num: 'Consecutivo', reg: 'Fecha del reporte', per: 'Periodo', sup: 'Proveedor', by: 'Reportado por', resp: 'Responsable de su gestión', sum: 'Resumen de producto fuera de especificación', det: 'Detalle de cada hallazgo', item: 'Hallazgo', date: 'Fecha de detección', prod: 'Producto', code: 'Código', def: 'Error detectado', qty: 'Cantidad afectada', oc: 'Orden de compra', trat: 'Tratamiento', obs: 'Descripción de la situación', ph: 'Imágenes de la novedad', noph: 'Sin fotografías registradas', exp: '¿Qué se espera de este reclamo?', cor: 'Acción correctiva', pre: 'Acción preventiva', total: 'Total', page: 'Pág.', of: 'de',
      expT: 'Solicitamos que el proveedor se haga cargo del producto dañado mediante una de estas opciones:\n1. Reembolso del monto afectado.\n2. Nota de crédito.\n3. Reconocimiento del monto en la siguiente orden de compra.\n4. Reposición de la misma cantidad en producto conforme en el siguiente contenedor.\nAdemás, acciones correctivas para evitar que este tipo de novedades se vuelvan a presentar y/o que se detecten antes del despacho.', corT: '', preT: 'Que el proveedor implemente un control de calidad que evite que este tipo de novedades se vuelvan a presentar.' },
    en: { doc: 'DI-GC-01-01 Supplier quality report', num: 'Report No.', reg: 'Report date', per: 'Period', sup: 'Supplier', by: 'Reported by', resp: 'Handled by', sum: 'Summary of off-spec product', det: 'Detail of each finding', item: 'Finding', date: 'Detection date', prod: 'Product', code: 'Code', def: 'Defect found', qty: 'Affected quantity', oc: 'Purchase order', trat: 'Disposition', obs: 'Description of the issue', ph: 'Photos of the issue', noph: 'No photos recorded', exp: 'What we expect from this claim', cor: 'Corrective action', pre: 'Preventive action', total: 'Total', page: 'Page', of: 'of',
      expT: 'We request that the supplier take responsibility for the damaged product through one of the following options:\n1. Refund of the affected amount.\n2. Credit note.\n3. Deduction of the amount from the next purchase order.\n4. Replacement of the same quantity with conforming product in the next container.\nWe also expect corrective actions to prevent this type of issue from recurring and/or to detect it before shipment.', corT: '', preT: 'We expect the supplier to implement a quality control that prevents this type of issue from recurring.' },
  };
  const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || '{}'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } return {}; };
  const clean = (s) => { const k = String(s || '').replace(/\s+/g, ' ').trim().toUpperCase(); return ALIAS[k] || k; };
  const safe = (s) => String(s).replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const langOf = (s) => store('ic-rep-lang')[s] || (ES.includes(s.toUpperCase()) ? 'es' : 'en');
  const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props || {}); n.append(...kids); return n; };

  let cur = null; // { mes, recs }

  // Proveedor: 1) la OC del registro; 2) si no hay OC y el código solo se le compra a un proveedor, ese; 3) sin proveedor.
  function suppliers() {
    const { rec } = window.icResumen.data();
    const byOc = new Map(), byCode = new Map(), all = new Set();
    rec.forEach((r) => {
      const p = clean(r.PROVEEDOR); if (!p) return;
      all.add(p); byOc.set(String(r.OC).trim(), p);
      const c = String(r.Codigo || '').trim(); if (c) { if (!byCode.has(c)) byCode.set(c, new Set()); byCode.get(c).add(p); }
    });
    return { byOc, byCode, all: [...all].sort() };
  }

  async function translate(text) {
    if (!text || !('Translator' in self)) return null;
    try { const t = await self.Translator.create({ sourceLanguage: 'es', targetLanguage: 'en' }); return await t.translate(text); } catch (e) { return null; }
  }

  function open() {
    const mes = $('mes').value, { off } = window.icResumen.data();
    const S = suppliers(), saved = store('ic-rep-sup'), box = $('rep-body');
    const recs = off.filter((x) => x.mes === mes).sort((a, b) => a.fecha.localeCompare(b.fecha)).map((x) => {
      let sup = S.byOc.get(x.oc), why = sup ? 'según la OC ' + x.oc : '';
      if (!sup) { const c = S.byCode.get(x.cod); if (c && c.size === 1) { sup = [...c][0]; why = 'sin OC: es el único proveedor de ese código'; } else why = c ? 'sin OC: varios proveedores venden ese código' : 'sin OC: código sin compras registradas'; }
      if (saved[x.id]) { sup = saved[x.id]; why = 'elegido por usted'; }
      return { ...x, sup: sup || NONE, why, prodEn: '', obsEn: '' };
    });
    cur = { mes, recs, all: S.all };
    $('rep').hidden = false;
    if (!recs.length) { box.replaceChildren(el('p', { className: 'note', textContent: 'No hay registros off spec en este mes.' })); $('rep-go').disabled = true; return; }
    $('rep-go').disabled = false;
    draw();
    $('rep').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function draw() {
    const box = $('rep-body'), langs = store('ic-rep-lang');
    const tb = el('tbody');
    cur.recs.forEach((r) => {
      const sel = el('select', {}, new Option(NONE, NONE), ...cur.all.map((p) => new Option(p, p)), new Option('No incluir en reportes', SKIP));
      sel.value = r.sup;
      sel.addEventListener('change', () => { r.sup = sel.value; r.why = 'elegido por usted'; const s = store('ic-rep-sup'); s[r.id] = sel.value; store('ic-rep-sup', s); draw(); });
      tb.appendChild(el('tr', {}, el('td', { textContent: r.fecha }), el('td', { textContent: r.prod }), el('td', { textContent: r.def }), el('td', {}, sel, el('div', { className: 'note', textContent: r.why }))));
    });
    const table = el('div', { className: 'tw' }, el('table', {}, el('thead', {}, el('tr', {}, ...['Fecha', 'Producto', 'Defecto', 'Proveedor del reporte'].map((t) => el('th', { textContent: t })))), tb));
    const names = [...new Set(cur.recs.filter((r) => r.sup !== SKIP).map((r) => r.sup))].sort();
    const lg = el('div', { className: 'bar' });
    names.forEach((n) => {
      const s = el('select', {}, new Option('Español', 'es'), new Option('English', 'en'));
      s.value = langOf(n);
      s.addEventListener('change', () => { langs[n] = s.value; store('ic-rep-lang', langs); draw(); });
      lg.appendChild(el('div', { className: 'field' }, el('label', { textContent: n + ' (' + cur.recs.filter((r) => r.sup === n).length + ')' }), s));
    });
    const en = cur.recs.filter((r) => r.sup !== SKIP && langOf(r.sup) === 'en');
    const tr = el('div');
    if (en.length) {
      tr.appendChild(el('p', { className: 'note', textContent: 'Textos libres para los reportes en inglés. Revíselos antes de generar' + ('Translator' in self ? '.' : ': este navegador no traduce solo, escriba el texto en inglés.') }));
      en.forEach((r) => {
        const a = el('input', { type: 'text', value: r.prodEn, placeholder: r.prod }), b = el('input', { type: 'text', value: r.obsEn, placeholder: r.obs || 'Sin observaciones' });
        a.addEventListener('input', () => { r.prodEn = a.value; }); b.addEventListener('input', () => { r.obsEn = b.value; });
        tr.appendChild(el('div', { className: 'bar rep-tr' }, el('div', { className: 'field' }, el('label', { textContent: 'Producto: ' + r.prod }), a), el('div', { className: 'field' }, el('label', { textContent: 'Observaciones: ' + (r.obs || '—') }), b)));
        if (!r.tried && 'Translator' in self) { r.tried = true; translate(r.prod).then((v) => { if (v && !r.prodEn) { r.prodEn = v; a.value = v; } }); translate(r.obs).then((v) => { if (v && !r.obsEn) { r.obsEn = v; b.value = v; } }); }
      });
    }
    box.replaceChildren(table, el('h2', { textContent: 'Idioma de cada proveedor' }), lg, tr);
  }

  // ----- carpeta destino (Chrome y Edge). Se recuerda entre visitas.
  function idb(mode, val) {
    return new Promise((res) => {
      try {
        const rq = indexedDB.open('ic-reportes', 1);
        rq.onupgradeneeded = () => rq.result.createObjectStore('h');
        rq.onerror = () => res(null);
        rq.onsuccess = () => { const s = rq.result.transaction('h', mode).objectStore('h'); const q = mode === 'readonly' ? s.get('dir') : s.put(val, 'dir'); q.onsuccess = () => res(q.result); q.onerror = () => res(null); };
      } catch (e) { res(null); }
    });
  }
  let dir = null;
  idb('readonly').then((h) => { dir = h || null; label(); });
  function label() { const n = $('rep-dir'); if (n) n.textContent = !window.showDirectoryPicker ? 'Este navegador no deja guardar en una carpeta: se descargará un ZIP con las carpetas por año y mes.' : dir ? 'Carpeta: ' + dir.name : 'La primera vez se le pedirá elegir la carpeta 07_Reportes de Calidad.'; }
  async function pick() { dir = await window.showDirectoryPicker({ id: 'reportes-calidad', mode: 'readwrite' }); await idb('readwrite', dir); label(); }
  async function ready() {
    if (!window.showDirectoryPicker) return false;
    if (!dir) { await pick(); return true; }
    if ((await dir.queryPermission({ mode: 'readwrite' })) !== 'granted' && (await dir.requestPermission({ mode: 'readwrite' })) !== 'granted') throw new Error('No se dio permiso para escribir en la carpeta.');
    return true;
  }

  // ----- fotos desde CALI_OffSpecFotos
  async function photos(r, ctx) {
    const out = [];
    for (const n of r.names) {
      try {
        const res = await fetch(G + '/sites/' + ctx.site + '/lists/' + CFG.lists.fotos + '/drive/root:/' + r.id + '/' + encodeURIComponent(n) + ':/content', { headers: { Authorization: 'Bearer ' + ctx.tk } });
        if (!res.ok) throw new Error(res.status);
        const bm = await createImageBitmap(await res.blob());
        const c = el('canvas', { width: bm.width, height: bm.height }); c.getContext('2d').drawImage(bm, 0, 0);
        out.push({ data: c.toDataURL('image/jpeg', 0.85), w: bm.width, h: bm.height });
      } catch (e) { ctx.missing++; }
    }
    return out;
  }

  // ----- PDF
  async function pdf(sup, recs, lang, num, ctx) {
    const t = T[lang], M = 15, W = 210 - 2 * M, BOT = 280;
    const d = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', compress: true });
    let y = 0;
    const fields = [];
    const MM = 72 / 25.4;
    const win = (s) => String(s || '').replace(/[^\x20-\x7E\xA0-\xFF\n]/g, ' ');
    // Caja de texto que se puede modificar en el PDF (con espacio de sobra para escribir)
    const box = (name, value, x, w, minLines) => {
      d.setFont('helvetica', 'normal').setFontSize(10);
      const lines = win(value).split('\n').reduce((a, p) => a + Math.max(1, d.splitTextToSize(p, w - 4).length), 0);
      const h = Math.max(minLines, lines + 1) * 4.6 + 2;
      room(h);
      fields.push({ name, value: win(value), page: d.getCurrentPageInfo().pageNumber - 1, x, y: y - 3.5, w, h });
      y += h + 1;
    };
    const header = () => {
      d.addImage(LOGO, 'JPEG', M, 10, 46, 10.8);
      d.setFont('helvetica', 'bold').setFontSize(11).setTextColor(20).text(t.doc, 210 - M, 17, { align: 'right' });
      d.setDrawColor(30, 150, 215).setLineWidth(0.8).line(M, 24, 210 - M, 24);
      y = 32;
    };
    const room = (h) => { if (y + h > BOT) { d.addPage(); header(); } };
    const text = (s, x, w, size, bold) => {
      d.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(size || 10).setTextColor(20);
      d.splitTextToSize(String(s), w || W).forEach((l) => { room(5); d.text(l, x || M, y); y += (size || 10) * 0.48; });
    };
    const pair = (k, v) => {
      d.setFont('helvetica', 'normal').setFontSize(10);
      const val = win(v), h = Math.max(1, d.splitTextToSize(val, W - 52).length) * 4.4 + 1.2;
      room(h + 1);
      d.setFont('helvetica', 'bold').setFontSize(10).setTextColor(90).text(k + ':', M, y);
      fields.push({ name: 'campo' + fields.length, value: val, page: d.getCurrentPageInfo().pageNumber - 1, x: M + 46, y: y - 3.8, w: W - 46, h, size: 10 });
      y += h + 0.6;
    };
    const title = (s) => { room(16); y += 3; d.setFillColor(235, 243, 250).rect(M, y - 4.5, W, 7, 'F'); text(s, M + 2, W - 4, 11, true); y += 3; };
    const qty = (r) => r.q.toLocaleString(lang === 'es' ? 'es-CR' : 'en-US') + ' ' + (lang === 'es' ? r.und.toLowerCase() : ({ Unidades: 'units', Cajas: 'boxes' }[r.und] || r.und));
    const prod = (r) => (r.cod ? r.cod + ' · ' : '') + (lang === 'en' && r.prodEn ? r.prodEn : r.prod);
    const def = (r) => (lang === 'en' ? EN_DEF[r.def] || r.def : r.def);
    const fdate = (s) => s.split('-').reverse().join('/');
    const [yy, mm] = cur.mes.split('-');
    header();
    pair(t.num, num);
    pair(t.sup, sup === NONE && lang === 'en' ? 'Not identified' : sup);
    pair(t.per, (lang === 'es' ? MES : MONTH)[mm - 1] + ' ' + yy);
    pair(t.reg, fdate(new Date().toLocaleDateString('en-CA')));
    pair(t.by, REPORTA);
    pair(t.resp, ctx.user);

    title(t.sum);
    const cols = [M, M + 24, M + 104, M + 152], wid = [22, 77, 46, 28];
    const row = (vals, bold) => {
      d.setFont('helvetica', bold ? 'bold' : 'normal').setFontSize(8.5).setTextColor(20);
      const ls = vals.map((v, i) => d.splitTextToSize(String(v), wid[i])), h = Math.max(...ls.map((l) => l.length)) * 4 + 2;
      room(h);
      if (bold) { ls.forEach((l, i) => d.text(l, cols[i], y)); y += h; d.setDrawColor(215).setLineWidth(0.2).line(M, y - 3.5, 210 - M, y - 3.5); return; }
      vals.forEach((v, i) => fields.push({ name: 'campo' + fields.length, value: win(v), page: d.getCurrentPageInfo().pageNumber - 1, x: cols[i] - 0.5, y: y - 3.5, w: (i < 3 ? cols[i + 1] - cols[i] : 210 - M - cols[3]) - 0.5, h: h - 0.3, size: 8.5 }));
      y += h + 0.3;
    };
    row([t.date, t.prod, t.def, t.qty], true);
    recs.forEach((r) => row([fdate(r.fecha), prod(r), def(r), qty(r)]));
    const tot = new Map(); recs.forEach((r) => tot.set(r.und, (tot.get(r.und) || 0) + r.q));
    row([t.total, '', '', [...tot].map(([und, q]) => qty({ und, q })).join(', ')]);

    title(t.det);
    for (let i = 0; i < recs.length; i++) {
      const r = recs[i];
      room(60);
      text(t.item + ' ' + (i + 1), M, W, 11, true); y += 1;
      pair(t.date, fdate(r.fecha));
      pair(t.code, r.cod);
      pair(t.prod, lang === 'en' && r.prodEn ? r.prodEn : r.prod);
      pair(t.def, def(r));
      pair(t.qty, qty(r));
      pair(t.oc, r.oc);
      pair(t.trat, lang === 'en' ? EN_TRAT[r.trat] || r.trat : r.trat);
      room(16); d.setFont('helvetica', 'bold').setFontSize(10).setTextColor(90).text(t.obs + ':', M, y); y += 5;
      box('obs' + (i + 1), lang === 'en' ? r.obsEn || r.obs : r.obs, M, W, 2);
      const ph = await photos(r, ctx);
      room(ph.length ? 72 : 10);
      text(t.ph, M, W, 10, true); y += 1;
      if (!ph.length) text(t.noph, M, W, 9);
      const cw = (W - 6) / 2, ch = 65;
      for (let j = 0; j < ph.length; j += 2) {
        room(ch + 4);
        ph.slice(j, j + 2).forEach((p, k) => { const s = Math.min(cw / p.w, ch / p.h); d.addImage(p.data, 'JPEG', M + k * (cw + 6), y, p.w * s, p.h * s); });
        y += ch + 4;
      }
      y += 3;
    }
    [['esperado', t.exp, t.expT, 4], ['correctiva', t.cor, t.corT, 5], ['preventiva', t.pre, t.preT, 4]].forEach(([name, h, body, min]) => {
      room(40); title(h); box(name, body, M, W, min);
    });
    const n = d.getNumberOfPages();
    for (let p = 1; p <= n; p++) { d.setPage(p); d.setFont('helvetica', 'normal').setFontSize(8).setTextColor(120).text(t.page + ' ' + p + ' ' + t.of + ' ' + n, 210 - M, 290, { align: 'right' }); }
    const doc = await window.PDFLib.PDFDocument.load(d.output('arraybuffer'));
    const form = doc.getForm(), font = await doc.embedFont(window.PDFLib.StandardFonts.Helvetica), pgs = doc.getPages();
    fields.forEach((f) => {
      const tf = form.createTextField(f.name), pg = pgs[f.page];
      tf.enableMultiline(); tf.setText(f.value);
      tf.addToPage(pg, { x: f.x * MM, y: pg.getHeight() - (f.y + f.h) * MM, width: f.w * MM, height: f.h * MM, font, borderWidth: 0.5, borderColor: window.PDFLib.rgb(0.82, 0.82, 0.82) });
      tf.setFontSize(f.size || 10); tf.updateAppearances(font);
    });
    return new Blob([await doc.save()], { type: 'application/pdf' });
  }

  function download(blob, name) { const a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

  async function go() {
    const b = $('rep-go'), msg = $('rep-msg'); b.disabled = true;
    try {
      const folder = await ready(); // primero: el navegador exige que sea justo después del clic
      msg.textContent = 'Generando…';
      const ctx = { tk: await window.icAuth.token(['Sites.ReadWrite.All', 'Files.Read.All']), missing: 0, user: (window.icAuth.account() || {}).name || '' };
      ctx.site = (await (await fetch(G + '/sites/' + CFG.site.host + ':' + CFG.site.path + '?$select=id', { headers: { Authorization: 'Bearer ' + ctx.tk } })).json()).id;
      const [yy, mm] = cur.mes.split('-'), month = mm + ' ' + MES[mm - 1];
      const names = [...new Set(cur.recs.filter((r) => r.sup !== SKIP).map((r) => r.sup))].sort();
      let out = null, zip = null;
      if (folder) out = await (await dir.getDirectoryHandle(yy, { create: true })).getDirectoryHandle(month, { create: true });
      else zip = new window.JSZip();
      for (let i = 0; i < names.length; i++) {
        const sup = names[i], lang = langOf(sup), num = cur.mes + '-' + String(i + 1).padStart(2, '0');
        msg.textContent = 'Generando ' + (i + 1) + ' de ' + names.length + ': ' + sup;
        const blob = await pdf(sup, cur.recs.filter((r) => r.sup === sup), lang, num, ctx);
        const file = safe((lang === 'es' ? 'Reporte de calidad ' : 'Quality report ') + sup + ' ' + cur.mes) + '.pdf';
        if (out) { const w = await (await out.getFileHandle(file, { create: true })).createWritable(); await w.write(blob); await w.close(); }
        else zip.file(yy + '/' + month + '/' + file, blob);
      }
      if (zip) download(await zip.generateAsync({ type: 'blob' }), 'Reportes de calidad ' + cur.mes + '.zip');
      msg.textContent = names.length + (names.length === 1 ? ' reporte' : ' reportes') + (out ? ' guardados en ' + dir.name + '/' + yy + '/' + month + '.' : ' descargados en un ZIP.') + (ctx.missing ? ' Atención: ' + ctx.missing + ' foto(s) no se pudieron leer.' : '');
    } catch (e) { msg.textContent = e.name === 'AbortError' ? 'No se eligió carpeta.' : 'No se pudieron generar los reportes. ' + e.message; }
    b.disabled = false;
  }

  $('rep-open').addEventListener('click', open);
  $('rep-go').addEventListener('click', go);
  $('rep-change').addEventListener('click', () => pick().catch(() => {}));
  $('rep-change').hidden = !window.showDirectoryPicker;
  $('rep-close').addEventListener('click', () => { $('rep').hidden = true; });
  $('mes').addEventListener('change', () => { $('rep').hidden = true; });
  window.icReportes = { pdf, _set: (c) => { cur = c; } };
})();
