'use strict';

Object.assign(dictionary, {
  history: ['历史记录', 'History', '계산 기록', '計算履歴'],
  save: ['保存本次计算', 'Save this calculation', '이번 계산 저장', 'この計算を保存'],
  saved: ['已保存到历史记录。', 'Saved to history.', '기록에 저장했습니다.', '履歴に保存しました。'],
  historyEmpty: ['暂无记录。在计算结果旁点击「保存本次计算」后，记录会显示在这里。', 'Saved calculations will appear here.', '저장한 계산이 여기에 표시됩니다.', '保存した計算がここに表示されます。'],
  inputs: ['输入参数', 'Inputs', '입력값', '入力値'],
  reload: ['重新载入', 'Reload inputs', '입력값 다시 불러오기', '入力値を再読み込み'],
  reloaded: ['已载入历史参数并重新计算。', 'Inputs restored and recalculated.', '입력값을 복원하여 다시 계산했습니다.', '入力値を復元して再計算しました。'],
  remove: ['删除', 'Delete', '삭제', '削除'],
  clear: ['全部清空', 'Clear all', '모두 삭제', 'すべて削除'],
  confirmClear: ['清空此浏览器中的全部计算记录？', 'Clear all calculation history in this browser?', '이 브라우저의 모든 계산 기록을 삭제할까요?', 'このブラウザーの計算履歴をすべて削除しますか？'],
  exportHistory: ['导出 JSON', 'Export JSON', 'JSON 내보내기', 'JSON をエクスポート'],
  importHistory: ['导入 JSON', 'Import JSON', 'JSON 가져오기', 'JSON をインポート'],
  imported: ['新增记录数', 'New records imported', '가져온 새 기록 수', '新規インポート件数'],
  importError: ['无法导入。请选择有效的 My Research Workbench 历史记录 JSON 文件。', 'Import failed. Select a valid My Research Workbench history JSON file.', '가져올 수 없습니다. 유효한 My Research Workbench 기록 JSON 파일을 선택하세요.', 'インポートできません。有効な My Research Workbench 履歴 JSON を選択してください。'],
  storageError: ['浏览器本地存储暂不可用，当前更改仅保留在本页。关闭前可导出 JSON。', 'Browser storage is unavailable. Changes are held on this page. Export JSON before closing.', '브라우저 저장소를 사용할 수 없습니다. 변경은 이 페이지에만 유지됩니다. 닫기 전에 JSON을 내보내세요.', 'ブラウザーの保存領域を利用できません。変更はこのページに保持されます。閉じる前に JSON をエクスポートできます。'],
});

const historyKey = 'my-research-workbench.history';
let records = [];
let historyStorageAvailable = true;
let historyMessage = '';

function historyRecord(record) {
  if (!record || typeof record.id !== 'string' || !record.id || !Object.hasOwn(tools, record.tool)
    || typeof record.time !== 'string' || !Number.isFinite(Date.parse(record.time))
    || !record.input || typeof record.input !== 'object' || Array.isArray(record.input)) {
    throw new Error('Invalid history record');
  }
  let source = record.input;
  let legacyCM = record.tool === 'cm' && record.legacyCM === true;
  if (record.tool === 'cm' && !Object.hasOwn(source, 'cmGroups')) {
    const selection = source.preset === 'allCM' ? cmPresets.join(',') : source.preset;
    source = { ...source, cmGroups: selection, plates: '1', rounds: '1', cmInventory: '', cmInventoryUnit: 'mL' };
    legacyCM = true;
  }
  const fields = tools[record.tool].fields(source);
  const input = {};
  for (const [id, , group, , , allowedUnits] of fields) {
    const value = source[id];
    const validNumber = id === 'cmInventory' && value === '' || /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value);
    const valid = Array.isArray(group)
      ? (id === 'cmGroups' ? String(value).split(',').every(key => group.includes(key)) : group.includes(value))
      : validNumber;
    if (typeof value !== 'string' || !valid) {
      throw new Error('Invalid history input');
    }
    input[id] = value;
    if (typeof group === 'string') {
      const unit = source[id + 'Unit'];
      if (!(allowedUnits || unitList(group)).includes(unit)) throw new Error('Invalid history unit');
      input[id + 'Unit'] = unit;
    }
  }
  return { id: record.id, time: record.time, tool: record.tool, input,
    ...(legacyCM ? { legacyCM } : {}), groups: calculationGroups(record.tool, input, legacyCM) };
}

function readHistory(text) {
  const data = JSON.parse(text);
  if (!data || data.format !== 'my-research-workbench-history' || data.version !== 1 || !Array.isArray(data.records)) {
    throw new Error('Invalid history format');
  }
  return data.records.map(historyRecord);
}

function serializedHistory() {
  return JSON.stringify({ format: 'my-research-workbench-history', version: 1, records }, null, 2);
}

function refreshHistory() {
  if (!historyStorageAvailable) return;
  try {
    const text = localStorage.getItem(historyKey);
    records = text === null ? [] : readHistory(text);
  } catch {
    historyStorageAvailable = false;
  }
}

function changeHistory(change) {
  refreshHistory();
  const updated = change(records);
  records = updated.sort((a, b) => Date.parse(b.time) - Date.parse(a.time));
  if (historyStorageAvailable) {
    try {
      localStorage.setItem(historyKey, serializedHistory());
    } catch {
      historyStorageAvailable = false;
    }
  }
}

function historyButton(label, action, className = 'secondary') {
  const button = element('button', t(label));
  button.type = 'button';
  button.className = className;
  button.onclick = action;
  return button;
}

function historyDate(time) {
  return new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: 'medium', timeStyle: 'medium' }).format(new Date(time));
}

function historyParameters(record) {
  return tools[record.tool].fields(record.input).filter(([id]) => id !== 'cmInventory' || record.input[id] !== '')
    .map(([id, , group, label = id]) => {
      const raw = record.input[id];
      const value = id === 'cmGroups' ? raw.split(',').map(cmGroupName).join(', ') : t(raw);
      return [t(label), typeof group === 'string' ? value + ' ' + record.input[id + 'Unit'] : value];
    });
}

function historyEntry(record) {
  const title = t(tools[record.tool].title) + ' · ' + historyDate(record.time);
  const entry = element('details');
  entry.className = 'history-entry';
  const actions = element('div');
  actions.className = 'actions';
  const output = element('div');
  const status = element('p');
  status.setAttribute('role', 'status');
  status.hidden = true;
  const parameters = historyParameters(record);
  const list = element('dl');
  for (const [label, value] of parameters) {
    const row = element('div');
    row.append(element('dt', label), element('dd', value));
    list.append(row);
  }
  const { results, lines } = resultView(record.groups);
  const content = [title, t('inputs'), ...parameters.map(pair => pair.join('\t')), t('results'), ...lines].join('\n');
  output.append(results);
  const copy = historyButton('copy', () => {
    status.hidden = false;
    return copyText(content, output, status, copy, () => entry.isConnected);
  });
  actions.append(copy, historyButton('reload', () => {
    active = record.tool;
    states[active] = { ...record.input };
    render();
    byId('status').textContent = t('reloaded');
    byId('tools').querySelector('[aria-pressed=true]').focus();
  }), historyButton('remove', () => {
    changeHistory(items => items.filter(item => item.id !== record.id));
    renderHistory();
  }, 'danger'));
  entry.append(element('summary', title), element('h3', t('inputs')), list,
    element('h3', t('results')), output, actions, status);
  return entry;
}

function renderHistory() {
  const title = element('h1', t('history'));
  title.id = 'history-title';
  const actions = element('div');
  actions.className = 'actions';
  const picker = element('input');
  picker.type = 'file';
  picker.accept = '.json,application/json';
  picker.hidden = true;
  picker.onchange = async () => {
    const [file] = picker.files;
    if (!file) return;
    try {
      const incoming = readHistory(await file.text());
      let count = 0;
      changeHistory(items => {
        const merged = new Map(items.map(item => [item.id, item]));
        for (const item of incoming) {
          if (merged.has(item.id)) continue;
          merged.set(item.id, item);
          count++;
        }
        return [...merged.values()];
      });
      historyMessage = t('imported') + ' · ' + count;
    } catch {
      historyMessage = t('importError');
    }
    if (active === 'history') renderHistory();
  };
  const download = historyButton('exportHistory', () => {
    const url = URL.createObjectURL(new Blob([serializedHistory()], { type: 'application/json' }));
    const link = element('a');
    link.href = url;
    link.download = 'my-research-workbench-history.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const clear = historyButton('clear', () => {
    if (!window.confirm(t('confirmClear'))) return;
    changeHistory(() => []);
    renderHistory();
  }, 'danger');
  clear.disabled = download.disabled = records.length === 0;
  actions.append(historyButton('importHistory', () => picker.click()), download, clear, picker);
  const status = element('p', [historyMessage, historyStorageAvailable ? '' : t('storageError')].filter(Boolean).join(' '));
  status.id = 'history-status';
  status.setAttribute('role', 'status');
  historyMessage = '';
  byId('history').replaceChildren(title, actions, status,
    ...(records.length ? records.map(historyEntry) : [element('p', t('historyEmpty'))]));
}

byId('save').onclick = () => {
  if (!currentCalculation) return;
  const id = Array.from(crypto.getRandomValues(new Uint32Array(4)), part => part.toString(16).padStart(8, '0')).join('');
  const record = { id, time: new Date().toISOString(), ...currentCalculation };
  changeHistory(items => [record, ...items]);
  byId('status').textContent = t(historyStorageAvailable ? 'saved' : 'storageError');
};

window.addEventListener('storage', event => {
  if (event.key !== historyKey && event.key !== null) return;
  refreshHistory();
  if (active === 'history') renderHistory();
});

refreshHistory();
render();
