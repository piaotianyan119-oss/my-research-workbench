'use strict';

// Factors convert to µL, µg, µg/µL, mol/L, or cells/mL.
const ResearchCalculations = (() => {
  const units = {
    volume: { 'µL': 1, mL: 1000, L: 1e6 },
    mass: { ng: 0.001, 'µg': 1, mg: 1000, g: 1e6 },
    massConc: { 'ng/µL': 0.001, 'µg/µL': 1, 'µg/mL': 0.001, 'mg/mL': 1, 'g/L': 1 },
    molar: { nM: 1e-9, 'µM': 1e-6, mM: 1e-3, M: 1 },
    cellConc: { 'cells/mL': 1, '×10⁴ cells/mL': 1e4, '×10⁶ cells/mL': 1e6, 'cells/µL': 1000 },
    percent: { '%': 1 },
  };
  const cmPresets = ['0', '25', '50', '75', '100'];

  function fail(code, field) {
    throw Object.assign(new Error(code), { code, field });
  }

  function number(value, field, { zero = false, integer = false, max = Infinity } = {}) {
    if (value === '' || value == null || !Number.isFinite(Number(value))) fail('number', field);
    const n = Number(value);
    if (n < 0 || (!zero && n === 0)) fail(zero ? 'nonnegative' : 'positive', field);
    if (integer && !Number.isSafeInteger(n)) fail('integer', field);
    if (n > max) fail('percent', field);
    return n;
  }

  function factor(unit, group, field) {
    if (!units[group] || !Object.hasOwn(units[group], unit)) fail('unit', field);
    return units[group][unit];
  }

  function quantity(input, field, group) {
    const value = number(input[field], field) * factor(input[field + 'Unit'], group, field);
    if (!Number.isFinite(value) || value === 0) fail('range', field);
    return value;
  }

  function batch(input) {
    if (input.batchMode === 'byTotal') return quantity(input, 'finalVolume', 'volume');
    const wells = number(input.wells, 'wells', { integer: true });
    const perWell = quantity(input, 'perWell', 'volume');
    const extra = number(input.extra, 'extra', { zero: true });
    const total = wells * perWell * (1 + extra / 100);
    if (!Number.isFinite(total)) fail('range');
    return total;
  }

  function remaining(total, used, code) {
    const rest = total - used;
    if (rest < -total * Number.EPSILON * 8) fail(code);
    return Math.max(0, rest);
  }

  function cmRows(total, fbs, label, legacy = false) {
    const cm = label === 100 ? (legacy ? 90 : 100 - fbs) : label;
    const base = label === 100 && !legacy ? 0 : remaining(100, cm + fbs, 'cmTooHigh');
    return [['cmActual', cm, '%'], ['cmStock', total * (cm / 100)], ['fbs', total * (fbs / 100)],
      ['alpha', total * (base / 100)], ['total', total]];
  }

  function cmExperiment(input, legacy = false) {
    const selected = (input.cmGroups ?? '').split(',').filter(Boolean);
    if (!selected.length) fail('cmSelect', 'cmGroups');
    if (selected.some(key => !cmPresets.includes(key) && key !== 'customCM')
      || new Set(selected).size !== selected.length) fail('cmSelect', 'cmGroups');
    const labels = selected.map(key => key === 'customCM'
      ? number(input.cm, 'cm', { zero: true, max: 100 }) : Number(key));
    if (new Set(labels).size !== labels.length) fail('cmDuplicate', 'cm');

    const plates = input.batchMode === 'byTotal' ? 1 : number(input.plates, 'plates', { integer: true });
    const rounds = number(input.rounds, 'rounds', { integer: true });
    const fbs = number(input.fbs, 'fbs', { zero: true, max: 100 });
    const total = batch(input) * plates;
    const perRound = labels.map(cm => {
      try {
        return { cm, rows: cmRows(total, fbs, cm, legacy) };
      } catch (error) {
        error.cm = cm;
        throw error;
      }
    });
    const cumulative = perRound.map(({ cm, rows }) => ({
      cm, rows: rows.map(([key, value, unit]) => [key, unit === '%' ? value : value * rounds, unit]),
    }));
    const summarize = groups => groups[0].rows.slice(1).map(([key], index) =>
      [key, groups.reduce((sum, group) => sum + group.rows[index + 1][1], 0)]);
    const perRoundTotal = summarize(perRound);
    const cumulativeTotal = summarize(cumulative);
    if ([...perRoundTotal, ...cumulativeTotal].some(([, volume]) => !Number.isFinite(volume))) fail('range');

    let inventory;
    if (input.cmInventory !== '' && input.cmInventory != null) {
      const available = number(input.cmInventory, 'cmInventory', { zero: true })
        * factor(input.cmInventoryUnit, 'volume', 'cmInventory');
      if (!Number.isFinite(available)) fail('range', 'cmInventory');
      const required = cumulativeTotal[0][1];
      const delta = available - required;
      const difference = Math.abs(delta) <= Math.max(available, required) * Number.EPSILON * 8 ? 0 : delta;
      inventory = { available, required, remaining: Math.max(0, difference), shortage: Math.max(0, -difference) };
    }
    return { perRound, cumulative, perRoundTotal, cumulativeTotal, inventory };
  }

  function calculate(tool, input) {
    let rows;
    if (tool === 'seed') {
      const total = batch(input);
      const concentration = quantity(input, 'cellConc', 'cellConc');
      const target = number(input.cells, 'cells', { integer: true });
      const stock = target / concentration * 1000 * (total / quantity(input, 'perWell', 'volume'));
      if (stock === 0) fail('range', 'cellConc');
      rows = [['cellStock', stock], ['medium', remaining(total, stock, 'seedTooDilute')], ['total', total]];
    } else if (tool === 'cm') {
      const total = batch(input);
      const fbs = number(input.fbs, 'fbs', { zero: true, max: 100 });
      const label = number(input.cm, 'cm', { zero: true, max: 100 });
      rows = cmRows(total, fbs, label);
    } else if (tool === 'wb') {
      const total = quantity(input, 'finalVolume', 'volume');
      const protein = quantity(input, 'proteinMass', 'mass') / quantity(input, 'proteinConc', 'massConc');
      const fold = number(input.buffer, 'buffer');
      if (fold < 1) fail('foldLow', 'buffer');
      const buffer = total / fold;
      rows = [['proteinStock', protein], ['loading', buffer],
        ['water', remaining(total, protein + buffer, 'wbTooHigh')], ['total', total]];
    } else if (tool === 'dilution') {
      if (input.mode === 'convert') {
        const from = factor(input.from, input.group, 'from');
        const to = factor(input.to, input.group, 'to');
        rows = [['converted', number(input.amount, 'amount', { zero: true }) * (from / to), input.to]];
      } else {
        const total = quantity(input, 'finalVolume', 'volume');
        let fraction;
        if (input.mode === 'fold') {
          const fold = number(input.dilutionFold, 'dilutionFold');
          if (fold < 1) fail('foldLow', 'dilutionFold');
          fraction = 1 / fold;
        } else {
          const stock = quantity(input, 'c1', input.group);
          const target = number(input.c2, 'c2', { zero: true }) * factor(input.c2Unit, input.group, 'c2');
          const tolerance = stock * Number.EPSILON * 8;
          if (target - stock > tolerance) fail('diluteTooHigh', 'c2');
          fraction = Math.min(1, target / stock);
        }
        const stock = total * fraction;
        rows = [['reagentStock', stock], ['diluent', remaining(total, stock, 'diluteTooHigh')], ['total', total]];
      }
    }
    if (!rows || rows.some(([, value]) => !Number.isFinite(value))) fail('range');
    return rows;
  }

  return { calculate, cmExperiment, cmPresets, units };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = ResearchCalculations;
