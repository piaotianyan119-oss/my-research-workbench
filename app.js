'use strict';

const dictionary = {
  seed: ['细胞接种', 'Cell Seeding', '세포 파종', '細胞播種'],
  cmTool: ['条件培养基', 'Conditioned Medium', '조건 배양액', '条件培地'],
  wb: ['蛋白质印迹', 'Western Blot', '웨스턴 블롯', 'ウェスタンブロット'],
  dilution: ['稀释与换算', 'Dilution & Conversion', '희석 및 환산', '希釈・単位換算'],
  seedInfo: ['按目标细胞数配制均匀的细胞悬液。', 'Prepare a cell suspension at the required seeding density.', '목표 세포 수에 맞춰 세포 현탁액을 준비합니다.', '目標細胞数に合わせて細胞懸濁液を調製します。'],
  wbInfo: ['按单个上样体系计算，Loading Buffer 终浓度为 1×。', 'Calculate one sample with a final loading buffer concentration of 1×.', '시료 하나를 기준으로 계산하며 로딩 버퍼의 최종 농도는 1×입니다.', '1 サンプル分を計算します。ローディングバッファーの最終濃度は 1× です。'],
  dilutionInfo: ['使用浓度公式、稀释倍数或同类单位换算。', 'Use the concentration equation, a dilution factor, or compatible unit conversions.', '농도 공식, 희석 배수 또는 같은 종류의 단위 환산을 사용합니다.', '濃度式、希釈倍率、または同じ種類の単位換算を使います。'],
  cellConc: ['细胞原液浓度', 'Stock cell concentration', '세포 원액 농도', '細胞原液濃度'],
  cells: ['每孔目标细胞数', 'Target cells per well', '웰당 목표 세포 수', 'ウェルあたりの目標細胞数'],
  wells: ['孔数', 'Number of wells', '웰 수', 'ウェル数'],
  perWell: ['每孔体积', 'Volume per well', '웰당 부피', 'ウェルあたりの体積'],
  referenceVolume: ['目标细胞数对应的体积', 'Volume for target cell count', '목표 세포 수 기준 부피', '目標細胞数に対応する体積'],
  targetCells: ['目标细胞数', 'Target cell count', '목표 세포 수', '目標細胞数'],
  batchMode: ['配制方式', 'Preparation mode', '조제 방식', '調製方法'],
  byWells: ['按孔数计算', 'By well count', '웰 수 기준', 'ウェル数で計算'],
  byTotal: ['按总体积计算', 'By total volume', '총 부피 기준', '総体積で計算'],
  extra: ['额外配制量 (%)', 'Extra volume (%)', '여유분 (%)', '追加調製量 (%)'],
  cm: ['CM 组别 (%)', 'CM group (%)', 'CM 그룹 (%)', 'CM 群 (%)'],
  customCM: ['自定义', 'Custom', '사용자 지정', 'カスタム'],
  fbs: ['FBS 终浓度 (%)', 'Final FBS (%)', '최종 FBS 농도 (%)', 'FBS 最終濃度 (%)'],
  proteinConc: ['蛋白原液浓度', 'Stock protein concentration', '단백질 원액 농도', 'タンパク質原液濃度'],
  proteinMass: ['目标上样蛋白质量', 'Target protein mass', '목표 단백질 질량', '目標タンパク質量'],
  finalVolume: ['最终体积', 'Final volume', '최종 부피', '最終体積'],
  buffer: ['Loading Buffer 原液浓度 (×)', 'Loading buffer stock (×)', '로딩 버퍼 원액 농도 (×)', 'ローディングバッファー原液濃度 (×)'],
  mode: ['计算方式', 'Mode', '계산 방식', '計算方法'],
  equation: ['浓度公式 C₁V₁ = C₂V₂', 'Equation C₁V₁ = C₂V₂', '농도식 C₁V₁ = C₂V₂', '濃度式 C₁V₁ = C₂V₂'],
  fold: ['按倍数稀释', 'Dilute by factor', '배수 희석', '倍率で希釈'],
  convert: ['单位换算', 'Unit conversion', '단위 환산', '単位換算'],
  group: ['量的类型', 'Quantity type', '측정량 종류', '量の種類'],
  volume: ['体积', 'Volume', '부피', '体積'],
  mass: ['质量', 'Mass', '질량', '質量'],
  massConc: ['质量浓度', 'Mass concentration', '질량 농도', '質量濃度'],
  molar: ['摩尔浓度', 'Molar concentration', '몰 농도', 'モル濃度'],
  percent: ['百分比浓度', 'Percent concentration', '백분율 농도', 'パーセント濃度'],
  c1: ['原液浓度 C₁', 'Stock concentration C₁', '원액 농도 C₁', '原液濃度 C₁'],
  c2: ['目标浓度 C₂', 'Target concentration C₂', '목표 농도 C₂', '目標濃度 C₂'],
  dilutionFold: ['稀释倍数', 'Dilution factor', '희석 배수', '希釈倍率'],
  amount: ['待换算数值', 'Value to convert', '환산할 값', '換算する値'],
  from: ['原单位', 'From unit', '원래 단위', '換算元単位'],
  to: ['目标单位', 'To unit', '목표 단위', '換算先単位'],
  cellStock: ['细胞原液', 'Cell stock', '세포 원액', '細胞原液'],
  medium: ['培养液', 'Culture medium', '배양액', '培養液'],
  cmActual: ['实际 CM 体积分数', 'Actual CM by volume', '실제 CM 부피 비율', '実際の CM 体積比'],
  cmStock: ['CM 原液', 'CM stock', 'CM 원액', 'CM 原液'],
  alpha: ['α-MEM', 'α-MEM', 'α-MEM', 'α-MEM'],
  proteinStock: ['蛋白原液', 'Protein stock', '단백질 원액', 'タンパク質原液'],
  loading: ['Loading Buffer', 'Loading buffer', '로딩 버퍼', 'ローディングバッファー'],
  water: ['水', 'Water', '물', '水'],
  reagentStock: ['试剂原液', 'Reagent stock', '시약 원액', '試薬原液'],
  diluent: ['稀释液', 'Diluent', '희석액', '希釈液'],
  converted: ['换算结果', 'Converted value', '환산 결과', '換算結果'],
  total: ['配制总体积', 'Total volume', '총 조제 부피', '調製総体積'],
  results: ['计算结果', 'Results', '계산 결과', '計算結果'],
  copy: ['复制结果', 'Copy results', '결과 복사', '結果をコピー'],
  copied: ['已复制。', 'Copied.', '복사했습니다.', 'コピーしました。'],
  manual: ['请复制下方已选中的文字。', 'Copy the selected text below.', '아래에 선택된 텍스트를 복사하세요.', '下の選択済みテキストをコピーしてください。'],
  empty: ['填写完整有效的参数后，结果会自动显示。', 'Results appear automatically when the inputs are valid.', '유효한 값을 모두 입력하면 결과가 자동으로 표시됩니다.', '有効な値をすべて入力すると結果が自動で表示されます。'],
  privacy: ['离线运行 · 主动保存的历史记录仅存于此浏览器', 'Runs offline · Saved history stays in this browser', '오프라인 실행 · 저장한 기록은 이 브라우저에 보관됩니다', 'オフライン動作 · 保存した履歴はこのブラウザーに保持されます'],
  number: ['请输入有效数字。', 'Enter a valid number.', '유효한 숫자를 입력하세요.', '有効な数値を入力してください。'],
  positive: ['请输入大于 0 的数字。', 'Enter a number greater than zero.', '0보다 큰 숫자를 입력하세요.', '0 より大きい数値を入力してください。'],
  nonnegative: ['请输入大于或等于 0 的数字。', 'Enter a number of zero or greater.', '0 이상의 숫자를 입력하세요.', '0 以上の数値を入力してください。'],
  integer: ['请输入可精确表示的正整数。', 'Enter a positive whole number within the supported range.', '지원 범위 내의 양의 정수를 입력하세요.', '対応範囲内の正の整数を入力してください。'],
  unit: ['请选择同一量纲下的单位。', 'Select a compatible unit.', '호환되는 단위를 선택하세요.', '互換性のある単位を選んでください。'],
  percentRange: ['百分比须在 0–100 之间。', 'Use a percentage between 0 and 100.', '0–100 사이의 백분율을 입력하세요.', '0～100 の割合を入力してください。'],
  foldLow: ['倍数须至少为 1×。', 'The factor must be at least 1×.', '배수는 1× 이상이어야 합니다.', '倍率は 1× 以上にしてください。'],
  seedTooDilute: ['细胞原液所需体积超过配制体积。请提高原液浓度、增大每孔体积或降低目标细胞数。', 'The cell stock volume exceeds the total. Increase stock concentration or well volume, or lower the target cell count.', '세포 원액 부피가 총 부피를 초과합니다. 원액 농도나 웰당 부피를 늘리거나 목표 세포 수를 줄이세요.', '細胞原液量が総体積を超えます。原液濃度かウェル体積を増やすか、目標細胞数を減らしてください。'],
  cmTooHigh: ['实际 CM 与 FBS 的体积分数之和超过 100%。', 'Actual CM and FBS percentages add up to more than 100%.', '실제 CM과 FBS의 부피 비율 합이 100%를 초과합니다.', '実際の CM と FBS の体積比の合計が 100% を超えています。'],
  wbTooHigh: ['蛋白原液与 Loading Buffer 的体积之和超过最终体积。', 'Protein stock and loading buffer exceed the final volume.', '단백질 원액과 로딩 버퍼의 부피 합이 최종 부피를 초과합니다.', 'タンパク質原液とバッファーの合計が最終体積を超えています。'],
  diluteTooHigh: ['目标浓度超过原液浓度。', 'The target concentration exceeds the stock concentration.', '목표 농도가 원액 농도를 초과합니다.', '目標濃度が原液濃度を超えています。'],
  range: ['数值超出计算范围。请改用合适的数值和单位。', 'Values exceed the calculation range. Check the values and units.', '값이 계산 범위를 벗어납니다. 값과 단위를 확인하세요.', '計算範囲を超えています。値と単位を確認してください。'],
};

const { calculate, cmExperiment, cmPresets, units } = ResearchCalculations;
const unitList = group => Object.keys(units[group]);
function batchFields(state, isSeed) {
  const mode = ['batchMode', 'byWells', ['byWells', 'byTotal']];
  if (state.batchMode === 'byTotal') {
    const volume = ['finalVolume', 10, 'volume', 'finalVolume', 'mL', ['µL', 'mL']];
    return isSeed ? [mode, ['perWell', 200, 'volume', 'referenceVolume'], volume] : [mode, volume];
  }
  return [mode, ['wells', 6], ['perWell', 200, 'volume'], ['extra', 10]];
}
const concentrationGroups = ['molar', 'massConc', 'cellConc', 'percent'];
const tools = {
  seed: { title: 'seed', info: 'seedInfo', fields: state => [
    ['cellConc', 1e6, 'cellConc'], ['cells', 20000, undefined, state.batchMode === 'byTotal' ? 'targetCells' : 'cells'],
    ...batchFields(state, true),
  ] },
  cm: { title: 'cmTool', info: 'cmInfo', fields: state => cmFields(state) },
  wb: { title: 'wb', info: 'wbInfo', fields: () => [
    ['proteinConc', 2, 'massConc', 'proteinConc', 'mg/mL'], ['proteinMass', 20, 'mass', 'proteinMass', 'µg'],
    ['finalVolume', 20, 'volume'], ['buffer', 4],
  ] },
  dilution: { title: 'dilution', info: 'dilutionInfo', fields: state => {
    const mode = state.mode || 'equation';
    const fields = [['mode', 'equation', ['equation', 'fold', 'convert']]];
    if (mode === 'fold') return [...fields, ['dilutionFold', 10], ['finalVolume', 1000, 'volume']];
    const conversion = mode === 'convert';
    const group = state.group || 'molar';
    fields.push(['group', 'molar', conversion ? ['volume', 'mass', ...concentrationGroups] : concentrationGroups]);
    if (conversion) return [...fields, ['amount', 1], ['from', unitList(group)[0], unitList(group)],
      ['to', unitList(group)[1] || unitList(group)[0], unitList(group)]];
    return [...fields, ['c1', 100, group, 'c1', group === 'molar' ? 'µM' : undefined],
      ['c2', 10, group, 'c2', group === 'molar' ? 'µM' : undefined], ['finalVolume', 1000, 'volume']];
  } },
};

const byId = id => document.getElementById(id);
const states = Object.fromEntries(Object.keys(tools).map(key => [key, {}]));
let active = 'seed';
let language = 0;
let resultText = '';
let currentCalculation;
const t = key => dictionary[key]?.[language] ?? key;
const element = (tag, text) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
};

function select(id, options, value, label) {
  const node = element('select');
  node.id = id;
  if (label) node.setAttribute('aria-label', label);
  for (const option of options) {
    const name = t(option);
    const suffix = language === 0 ? { '×10⁴ cells/mL': '（万/mL）', '×10⁶ cells/mL': '（百万/mL）' }[option] : '';
    const item = element('option', name + (suffix || ''));
    item.value = option;
    node.append(item);
  }
  node.value = value;
  return node;
}

function clearResults() {
  resultText = '';
  currentCalculation = undefined;
  byId('copy').disabled = true;
  byId('save').disabled = true;
  byId('results').replaceChildren(element('p', t('empty')));
  byId('error').textContent = '';
  byId('status').textContent = '';
  byId('fields').querySelectorAll('[aria-invalid]').forEach(node => node.removeAttribute('aria-invalid'));
}

function render() {
  document.documentElement.lang = ['zh-CN', 'en', 'ko', 'ja'][language];
  const tabs = [...Object.entries(tools), ['timer', { title: 'timerTitle' }], ['history', { title: 'history' }]];
  byId('tools').replaceChildren(...tabs.map(([key, tool]) => {
    const button = element('button', t(tool.title));
    if (key === 'timer') button.id = 'timer-tab';
    button.type = 'button';
    button.setAttribute('aria-pressed', String(key === active || (key === 'timer' && active === 'timerHistory')));
    button.onclick = () => { active = key; render(); byId('tools').querySelector('[aria-pressed=true]').focus(); };
    return button;
  }));
  byId('privacy').textContent = t('privacy');
  byId('workspace').hidden = !Object.hasOwn(tools, active);
  byId('workspace').classList.toggle('cm-workspace', active === 'cm');
  byId('history').hidden = active !== 'history';
  byId('timer').hidden = active !== 'timer';
  byId('timerHistory').hidden = active !== 'timerHistory';
  refreshTimerChrome();
  refreshPwaLabels();
  if (active === 'timer') { renderTimers(); return; }
  if (active === 'timerHistory') { renderTimerHistory(); return; }
  if (active === 'history') {
    renderHistory();
    return;
  }
  const tool = tools[active];
  const state = states[active];
  byId('title').textContent = t(tool.title);
  byId('description').textContent = t(tool.info);
  for (const id of ['copy', 'save']) byId(id).textContent = t(id);
  byId('results-title').textContent = t('results');
  byId('fields').replaceChildren();
  for (const [id, initial, group, label = id, defaultUnit, allowedUnits] of tool.fields(state)) {
    if (id === 'cmGroups') {
      state[id] ??= initial;
      byId('fields').append(cmGroupControls(state));
      continue;
    }
    const row = element('div');
    row.className = 'field';
    const caption = element('label', t(label));
    caption.htmlFor = id;
    const controls = element('div');
    controls.className = 'controls';
    state[id] ??= String(initial);
    let control;
    if (Array.isArray(group)) {
      if (!group.includes(state[id])) state[id] = String(initial);
      control = select(id, group, state[id]);
    } else {
      control = element('input');
      control.id = id;
      control.type = 'number';
      control.inputMode = ['wells', 'cells', 'plates', 'rounds'].includes(id) ? 'numeric' : 'decimal';
      control.step = 'any';
      control.value = state[id];
    }
    controls.append(control);
    const update = () => {
      state[id] = control.value;
      if (['mode', 'group', 'batchMode'].includes(id)) {
        if (id === 'mode') delete state.group;
        render();
        byId(id).focus();
      } else updateResults();
    };
    if (Array.isArray(group)) control.onchange = update;
    else control.oninput = update;
    if (typeof group === 'string') {
      const options = allowedUnits || unitList(group);
      const unitId = id + 'Unit';
      if (!options.includes(state[unitId])) state[unitId] = defaultUnit || options[0];
      const unit = select(unitId, options, state[unitId], t(label) + ' / ' + ['单位', 'Unit', '단위', '単位'][language]);
      unit.onchange = () => { state[unitId] = unit.value; updateResults(); };
      controls.append(unit);
    }
    row.append(caption, controls);
    byId('fields').append(row);
  }
  updateResults();
}

function display(value, unit) {
  const format = new Intl.NumberFormat(document.documentElement.lang, {
    maximumSignificantDigits: 12,
    notation: value !== 0 && (value < 1e-4 || value >= 1e9) ? 'scientific' : 'standard',
    useGrouping: true,
  });
  return format.format(value) + (unit === '%' ? '%' : ' ' + unit);
}

function calculationGroups(tool, input, legacyCM = false) {
  return tool === 'cm' ? { ...cmExperiment(input, legacyCM), legacyCM } : [{ rows: calculate(tool, input) }];
}

function resultView(groups) {
  if (!Array.isArray(groups)) return cmResultView(groups);
  const results = document.createDocumentFragment();
  const lines = [];
  for (const { rows } of groups) {
    const list = element('dl');
    for (const [key, value, unit = 'µL'] of rows) {
      const label = key === 'fbs' ? 'FBS' : t(key);
      const formatted = display(value, unit);
      const alternatives = Object.hasOwn(units.volume, unit)
        ? ['µL', 'mL'].filter(other => other !== unit).map(other => {
          const converted = value * (units.volume[unit] / units.volume[other]);
          return Number.isFinite(converted) && (converted !== 0 || value === 0) ? display(converted, other) : '';
        }).filter(Boolean)
        : [];
      const row = element('div');
      const amount = element('dd', formatted);
      if (alternatives.length) amount.append(element('small', alternatives.join(' / ')));
      row.append(element('dt', label), amount);
      list.append(row);
      lines.push([label, formatted, ...alternatives].join('\t'));
    }
    results.append(list);
  }
  return { results, lines };
}

function updateResults() {
  clearResults();
  const input = Object.fromEntries(Array.from(byId('fields').querySelectorAll('input:not([type=checkbox]), select'),
    node => [node.id, node.id === 'cmInventory' && node.validity.badInput ? 'invalid' : node.value]));
  try {
    const groups = calculationGroups(active, input);
    const { results, lines } = resultView(groups);
    byId('results').replaceChildren(results);
    resultText = [t(tools[active].title), ...lines].join('\n');
    currentCalculation = { tool: active, input, groups };
    byId('copy').disabled = false;
    byId('save').disabled = false;
  } catch (error) {
    if (!error.code) throw error;
    const field = byId(error.field === 'cmGroups' ? 'cmGroups-fieldset' : error.field);
    const label = field?.labels?.[0]?.textContent;
    const context = error.cm !== undefined ? display(error.cm, '%') + ' CM' : label;
    byId('error').textContent = (context ? context + ' · ' : '') + t(error.code === 'percent' ? 'percentRange' : error.code);
    field?.setAttribute('aria-invalid', 'true');
  }
}

async function copyText(content, container, status, button, isCurrent = () => true) {
  try {
    await navigator.clipboard.writeText(content);
    if (isCurrent()) status.textContent = t('copied');
  } catch {
    if (!isCurrent()) return;
    const box = container.querySelector('[data-copy-fallback]') || element('textarea');
    box.dataset.copyFallback = '';
    box.readOnly = true;
    box.setAttribute('aria-label', t('copy'));
    box.value = content;
    container.append(box);
    box.focus();
    box.select();
    let copied = false;
    try {
      copied = document.execCommand?.('copy') ?? false;
    } catch {
      // The selected text remains available for manual copying.
    }
    if (copied) {
      box.remove();
      button.focus();
      status.textContent = t('copied');
    } else status.textContent = t('manual');
  }
}

byId('copy').onclick = () => {
  const calculation = currentCalculation;
  return copyText(resultText, byId('results'), byId('status'), byId('copy'), () => calculation === currentCalculation);
};
byId('calculator').onsubmit = event => { event.preventDefault(); updateResults(); };

byId('language').onchange = event => { language = Number(event.target.value); render(); };
