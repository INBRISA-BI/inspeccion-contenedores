// Lectura de la matriz de compras (Matriz_de_compras_internacionales.xlsx) directamente del libro, sin flujos ni copias.
(function () {
  const txt = (v) => String(v == null ? '' : v).trim();
  const low = (v) => txt(v).toLowerCase();
  const MAP = {
    Status: ['Status'], 'Mes en planta': ['Mes en planta'], 'Dia en planta': ['Dia en planta', 'Día en planta'], OC: ['OC'],
    PROVEEDOR: ['Proveedor', 'PROVEEDOR'], ETA: ['ETA - ATA', 'ETA'], ATA: ['ETA - ATA', 'ATA'],
    Codigo: ['Código', 'Codigo'], Descripcion: ['Descripción', 'Descripcion'],
    Cantidad: ['Cantidad en unidades Sistema', 'Cant en unidades Sistema'], Bultos: ['Bultos'],
  };
  function readWb(buf) { return XLSX.read(buf, { type: 'array', sheets: ['Matriz', 'Recibidas'] }); }
  function table(wb, name) {
    const ws = wb.Sheets[name];
    if (!ws) return null;
    const aoa = XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: '' });
    let h = aoa.findIndex((r, i) => i < 20 && r.some((c) => low(c) === 'oc') && r.some((c) => low(c) === 'status'));
    if (h < 0) h = 0;
    const columns = (aoa[h] || []).map(txt);
    const ocI = columns.findIndex((c) => c.toUpperCase() === 'OC');
    if (ocI >= 0 && !columns.some((c) => c.toUpperCase() === 'PROVEEDOR')) columns[ocI + 1] = 'Proveedor';
    const rows = [];
    for (let i = h + 1; i < aoa.length; i++) {
      const r = aoa[i];
      if (!r.some((c) => txt(c) !== '')) continue;
      const o = {};
      columns.forEach((c, j) => { if (c) o[c] = txt(r[j]); });
      rows.push(o);
    }
    return { columns, rows };
  }
  function norm(o) {
    const r = {};
    Object.keys(MAP).forEach((k) => { r[k] = ''; for (const s of MAP[k]) { if (o[s] !== undefined && o[s] !== '') { r[k] = o[s]; break; } } });
    return r;
  }
  function matrizRows(wb) {
    const t = table(wb, 'Matriz');
    if (!t) throw new Error('No se encontró la hoja Matriz en el libro.');
    return { columns: t.columns, rows: t.rows.map((o) => Object.assign({}, o, norm(o))) };
  }
  // Hoja Recibidas con el mismo formato que tenía el CSV del flujo (null si la hoja no existe).
  function recibidasRows(wb) {
    const t = table(wb, 'Recibidas');
    return t ? t.rows.filter((o) => txt(o.OC) !== '').map(norm) : null;
  }
  // Recibidas + las OC de la hoja Matriz que aún no están en Recibidas.
  function todasLasOc(wb) {
    const rec = recibidasRows(wb) || [];
    const have = new Set(rec.map((r) => txt(r.OC)));
    const mat = matrizRows(wb).rows.filter((r) => txt(r.OC) && !have.has(txt(r.OC)));
    return rec.concat(mat);
  }
  window.icMatriz = { readWb, matrizRows, recibidasRows, todasLasOc };
})();
