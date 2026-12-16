// Reportes de calidad a proveedores (formato DI-GC-01-01): un PDF por proveedor y mes, guardados en <carpeta>/<año>/<mes>/.
(function () {
  const CFG = window.APP_CONFIG, G = 'https://graph.microsoft.com/v1.0';
  const $ = (id) => document.getElementById(id);
  const LOGO = 'data:image/jpeg;base64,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';
  const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Setiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const NONE = 'Sin proveedor', SKIP = '__no', REPORTA = 'Dayan Villagra';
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
  const safe = (s) => String(s).replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/\s+/g, ' ').trim();
  const langOf = (s) => store('ic-rep-lang')[s] || (ES.includes(s.toUpperCase()) ? 'es' : 'en');
  const el = (tag, props, ...kids) => { const n = Object.assign(document.createElement(tag), props || {}); n.append(...kids); return n; };

  let cur = null; // { mes, recs }

  // Proveedor: 1) el guardado en el registro; 2) la OC; 3) la matriz de compras según el producto.
  let psCache = null;
  async function suppliers() {
    if (!psCache) {
      try {
        const tk = await window.icAuth.token(['Sites.ReadWrite.All', 'Files.Read.All']), h = { headers: { Authorization: 'Bearer ' + tk } };
        const site = (await (await fetch(G + '/sites/' + CFG.site.host + ':' + CFG.site.path + '?$select=id', h)).json()).id;
        let url = G + '/sites/' + site + '/lists/' + CFG.lists.ps + '/items?$expand=fields($select=CodProducto,CodEntrada)&$top=999';
        const out = [];
        while (url) { const j = await (await fetch(url, h)).json(); out.push(...j.value.map((i) => i.fields)); url = j['@odata.nextLink'] || null; }
        psCache = out;
      } catch (e) { /* sin lista de PS se usa solo el código del producto */ }
    }
    return window.icProv.build(window.icResumen.data().rec, psCache || []);
  }

  async function translate(text) {
    if (!text || !('Translator' in self)) return null;
    try { const t = await self.Translator.create({ sourceLanguage: 'es', targetLanguage: 'en' }); return await t.translate(text); } catch (e) { return null; }
  }

  async function open() {
    const mes = $('mes').value, { off } = window.icResumen.data();
    const S = await suppliers(), saved = store('ic-rep-sup'), box = $('rep-body');
    const recs = off.filter((x) => x.mes === mes).sort((a, b) => a.fecha.localeCompare(b.fecha)).map((x) => {
      let sup = x.prov ? window.icProv.clean(x.prov) : '', why = sup ? 'guardado en el registro' : '';
      if (!sup && S.byOc.get(x.oc)) { sup = S.byOc.get(x.oc); why = 'según la OC ' + x.oc; }
      if (!sup) { const i = S.of(x.cod); if (i.list.length) { sup = i.list[0]; why = i.list.length === 1 ? 'según la matriz de compras' : 'varios proveedores: el de compra más reciente'; } else why = 'sin compras registradas para ese código'; }
      if (saved[x.id]) { sup = saved[x.id]; why = 'elegido por usted'; }
      const mem = store('ic-rep-en');
      return { ...x, sup: sup || NONE, why, prodEn: mem['p:' + (x.cod || x.prod)] || '', obsEn: mem['o:' + x.obs] || '' };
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
      tr.appendChild(el('p', { className: 'note', textContent: 'Textos para los reportes en inglés. Lo que quede vacío sale en blanco en el PDF' + ('Translator' in self ? '; revise la traducción.' : ': este navegador no traduce solo, escríbalos aquí.') }));
      en.forEach((r) => {
        const a = el('input', { type: 'text', value: r.prodEn, placeholder: r.prod }), b = el('input', { type: 'text', value: r.obsEn, placeholder: r.obs || 'Sin observaciones' });
        const keep = (k, v) => { const m = store('ic-rep-en'); m[k] = v; store('ic-rep-en', m); };
        a.addEventListener('input', () => { r.prodEn = a.value; keep('p:' + (r.cod || r.prod), a.value); }); b.addEventListener('input', () => { r.obsEn = b.value; if (r.obs) keep('o:' + r.obs, b.value); });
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
      d.addImage(LOGO, 'JPEG', M, 10, 46, 10.52);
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
    const prod = (r) => (r.cod ? r.cod + ' · ' : '') + (lang === 'en' ? r.prodEn : r.prod);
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
      pair(t.prod, lang === 'en' ? r.prodEn : r.prod);
      pair(t.def, def(r));
      pair(t.qty, qty(r));
      pair(t.oc, r.oc);
      pair(t.trat, lang === 'en' ? EN_TRAT[r.trat] || r.trat : r.trat);
      room(16); d.setFont('helvetica', 'bold').setFontSize(10).setTextColor(90).text(t.obs + ':', M, y); y += 5;
      box('obs' + (i + 1), lang === 'en' ? r.obsEn : r.obs, M, W, 2);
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
    const b = $('rep-go'), msg = $('rep-msg');
    // En los reportes en inglés, lo que no esté en inglés sale en blanco (editable en el PDF)
    const faltan = cur.recs.filter((r) => r.sup !== SKIP && langOf(r.sup) === 'en' && (!r.prodEn.trim() || (r.obs && !r.obsEn.trim()))).length;
    b.disabled = true;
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
      msg.textContent = names.length + (names.length === 1 ? ' reporte' : ' reportes') + (out ? ' guardados en ' + dir.name + '/' + yy + '/' + month + '.' : ' descargados en un ZIP.') + (faltan ? ' En inglés quedaron en blanco el producto o la descripción de ' + faltan + (faltan === 1 ? ' registro' : ' registros') + ': complételos en el PDF.' : '') + (ctx.missing ? ' Atención: ' + ctx.missing + ' foto(s) no se pudieron leer.' : '');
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
