// Proveedores según la matriz de compras: lista completa, proveedor de cada OC y de cada producto.
(function () {
  const ALIAS = { 'INDUSTRIAS 1A': '1A' };
  const txt = (v) => String(v == null ? '' : v).trim();
  const clean = (s) => { const k = txt(s).replace(/\s+/g, ' ').toUpperCase(); return ALIAS[k] || k; };
  // rows: filas de la matriz (icMatriz.todasLasOc). ps: campos de la lista Info de PS (CodProducto, CodEntrada).
  function build(rows, ps) {
    const byOc = new Map(), byCode = new Map(), all = new Set(), inputs = new Map();
    rows.forEach((r) => {
      const p = clean(r.PROVEEDOR); if (!p) return;
      all.add(p);
      const oc = txt(r.OC); if (oc) byOc.set(oc, p);
      const c = txt(r.Codigo).toUpperCase(); if (!c) return;
      const when = ['Dia en planta', 'Mes en planta', 'ATA', 'ETA'].map((k) => Number(r[k]) || 0).find(Boolean) || 0;
      if (!byCode.has(c)) byCode.set(c, new Map());
      const m = byCode.get(c); m.set(p, Math.max(m.get(p) || 0, when));
    });
    (ps || []).forEach((f) => {
      const out = txt(f.CodProducto).toUpperCase(), inp = txt(f.CodEntrada).toUpperCase();
      if (!out || !inp || out === inp) return;
      if (!inputs.has(out)) inputs.set(out, new Set());
      inputs.get(out).add(inp);
    });
    // Proveedores de un producto, el de compra más reciente primero. Si el producto no se compra, se buscan sus materiales.
    function of(cod) {
      const c = txt(cod).toUpperCase();
      let m = byCode.get(c), via = 'producto';
      if (!m) {
        m = new Map(); via = 'material';
        (inputs.get(c) || []).forEach((i) => (byCode.get(i) || new Map()).forEach((w, p) => m.set(p, Math.max(m.get(p) || 0, w))));
      }
      return { list: [...m].sort((a, b) => b[1] - a[1]).map((x) => x[0]), via };
    }
    return { all: [...all].sort(), byOc, of };
  }
  window.icProv = { build, clean };
})();
