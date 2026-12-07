'use strict';

Object.assign(dictionary, {
  cmInfo: ['选择实验组。100% CM 组用 CM 补足扣除 FBS 后的体积，其余组使用所选的最终体积分数。', 'Select the groups to prepare. In the 100% CM group, CM fills the volume left after FBS. Other groups use their selected final volume percentage.', '조제할 그룹을 선택하세요. 100% CM 그룹에서는 FBS를 제외한 부피를 CM으로 채웁니다. 다른 그룹은 선택한 최종 부피 비율을 사용합니다.', '調製する群を選択してください。100% CM 群では FBS を除いた残りの体積を CM で満たします。他の群では選択した最終体積比を使います。'],
  cmGroups: ['CM 实验组', 'CM groups', 'CM 실험군', 'CM 実験群'],
  cmCustomPercent: ['自定义 CM (%)', 'Custom CM (%)', '사용자 지정 CM (%)', 'カスタム CM (%)'],
  cmWells: ['每组孔数（每块板）', 'Wells per group per plate', '플레이트당 그룹별 웰 수', 'プレートあたりの群別ウェル数'],
  plates: ['实验板数量', 'Number of plates', '플레이트 수', 'プレート数'],
  rounds: ['总配液次数', 'Total preparation rounds', '총 조제 횟수', '総調製回数'],
  cmDirectVolume: ['每组单次配制总体积（所有板）', 'Volume per group per round (all plates)', '그룹별 회당 총부피 (모든 플레이트)', '全プレート分の群別・1 回あたりの総体積'],
  cmInventory: ['现有 CM 库存（选填）', 'CM stock on hand (optional)', '현재 CM 재고 (선택)', '現在の CM 在庫（任意）'],
  cmSelect: ['请至少选择一个 CM 实验组。', 'Select at least one CM group.', 'CM 실험군을 하나 이상 선택하세요.', 'CM 実験群を 1 つ以上選んでください。'],
  cmDuplicate: ['自定义浓度与已选组重复，请取消其中一个。', 'The custom concentration duplicates a selected group. Deselect one of them.', '사용자 지정 농도가 선택한 그룹과 중복됩니다. 하나를 선택 해제하세요.', 'カスタム濃度が選択済みの群と重複しています。どちらか一方の選択を解除してください。'],
  cmPerRound: ['单次配液量', 'Per preparation round', '회당 조제량', '1 回あたりの調製量'],
  cmCumulative: ['整个实验累计需求量', 'Total for the experiment', '실험 전체 누적 필요량', '実験全体の累計必要量'],
  cmCombined: ['所有选中组合计', 'All selected groups', '선택한 모든 그룹 합계', '選択した全群の合計'],
  cmBase: ['基础培养基（α-MEM）', 'Basal medium (α-MEM)', '기초 배지 (α-MEM)', '基礎培地（α-MEM）'],
  cmInventoryTitle: ['CM 库存', 'CM inventory', 'CM 재고', 'CM 在庫'],
  cmAvailable: ['当前库存', 'Stock on hand', '현재 재고', '現在の在庫'],
  cmRequired: ['实验总需求量', 'Total CM required', '실험 총 필요량', '実験全体の CM 必要量'],
  cmRemaining: ['预计剩余量', 'Expected remainder', '예상 잔량', '予想残量'],
  cmShortage: ['需额外准备', 'Additional CM needed', '추가로 필요한 CM', '追加で必要な CM'],
  cmSufficient: ['库存充足', 'Stock is sufficient', '재고 충분', '在庫は十分です'],
  cmInsufficient: ['库存不足', 'Insufficient stock', '재고 부족', '在庫が不足しています'],
  cmLegacy: ['V1.1 记录按保存时的规则显示。重新载入后会按 V1.2 规则计算。', 'This V1.1 record shows the original calculation. Reloading uses the V1.2 rules.', '이 V1.1 기록은 당시 계산을 표시합니다. 다시 불러오면 V1.2 규칙으로 계산합니다.', 'この V1.1 履歴は保存時の計算結果です。再読み込みすると V1.2 の規則で計算します。'],
});

function cmFields(state) {
  const volumeUnits = ['µL', 'mL'];
  const fields = [['cmGroups', '25', [...cmPresets, 'customCM']]];
  if (state.cmGroups?.split(',').includes('customCM')) fields.push(['cm', '', undefined, 'cmCustomPercent']);
  fields.push(['fbs', 10], ['batchMode', 'byWells', ['byWells', 'byTotal']]);
  if (state.batchMode === 'byTotal') {
    fields.push(['finalVolume', 10, 'volume', 'cmDirectVolume', 'mL', volumeUnits]);
  } else {
    fields.push(['wells', 6, undefined, 'cmWells'], ['perWell', 200, 'volume'], ['plates', 1], ['extra', 0]);
  }
  fields.push(['rounds', 1], ['cmInventory', '', 'volume', 'cmInventory', 'mL', volumeUnits]);
  return fields;
}

function cmGroupName(key) {
  return key === 'customCM' ? t(key) : display(Number(key), '%') + ' CM';
}

function cmGroupControls(state) {
  const fieldset = element('fieldset');
  fieldset.className = 'cm-options';
  fieldset.id = 'cmGroups-fieldset';
  const hidden = element('input');
  hidden.type = 'hidden';
  hidden.id = 'cmGroups';
  hidden.value = state.cmGroups;
  const selected = state.cmGroups.split(',');
  const options = element('div');
  options.className = 'cm-checks';
  for (const key of [...cmPresets, 'customCM']) {
    const choice = element('input');
    choice.type = 'checkbox';
    choice.id = 'cm-group-' + key;
    choice.value = key;
    choice.checked = selected.includes(key);
    const label = element('label');
    label.append(choice, element('span', cmGroupName(key)));
    options.append(label);
    choice.onchange = () => {
      state.cmGroups = [...options.querySelectorAll(':checked')].map(node => node.value).join(',');
      if (key === 'customCM') {
        render();
        byId(choice.id).focus();
      } else {
        hidden.value = state.cmGroups;
        updateResults();
      }
    };
  }
  fieldset.append(element('legend', t('cmGroups')), options, hidden);
  return fieldset;
}

function cmVolume(value) {
  return [display(value, 'µL'), display(value / 1000, 'mL')];
}

function cmVolumeCell(tag, value) {
  const [microliters, milliliters] = cmVolume(value);
  const cell = element(tag, microliters);
  cell.append(element('small', milliliters));
  return cell;
}

function cmTable(title, groups, totals, lines) {
  const table = element('table');
  table.setAttribute('role', 'table');
  table.append(element('caption', title));
  const headings = [t('cm'), t('cmActual'), t('cmStock'), 'FBS', t('cmBase'), t('total')];
  const header = table.createTHead();
  header.setAttribute('role', 'rowgroup');
  const head = header.insertRow();
  head.setAttribute('role', 'row');
  for (const heading of headings) {
    const cell = element('th', heading);
    cell.scope = 'col';
    cell.setAttribute('role', 'columnheader');
    head.append(cell);
  }
  lines.push(title, headings.join('\t'));
  const body = table.createTBody();
  body.setAttribute('role', 'rowgroup');
  const labelCells = (row, startingIndex, cells) => {
    cells.forEach((cell, index) => {
      cell.dataset.label = headings[startingIndex + index];
      cell.setAttribute('role', 'cell');
    });
    row.append(...cells);
  };
  for (const { cm, rows } of groups) {
    const row = body.insertRow();
    row.setAttribute('role', 'row');
    const group = cmGroupName(cm);
    const name = element('th', group);
    name.scope = 'row';
    name.setAttribute('role', 'rowheader');
    const actual = display(rows[0][1], '%');
    const volumes = rows.slice(1).map(([, value]) => value);
    row.append(name);
    labelCells(row, 1, [element('td', actual), ...volumes.map(value => cmVolumeCell('td', value))]);
    lines.push([group, actual, ...volumes.map(value => cmVolume(value).join(' / '))].join('\t'));
  }
  const foot = table.createTFoot();
  foot.setAttribute('role', 'rowgroup');
  const footer = foot.insertRow();
  footer.setAttribute('role', 'row');
  const summary = t('cmCombined');
  const label = element('th', summary);
  label.scope = 'row';
  label.setAttribute('role', 'rowheader');
  label.colSpan = 2;
  footer.append(label);
  labelCells(footer, 2, totals.map(([, value]) => cmVolumeCell('td', value)));
  lines.push([summary, '', ...totals.map(([, value]) => cmVolume(value).join(' / '))].join('\t'));
  const container = element('div');
  container.className = 'cm-table';
  container.tabIndex = 0;
  container.setAttribute('role', 'region');
  container.setAttribute('aria-label', title);
  container.append(table);
  return container;
}

function cmResultView(result) {
  const results = document.createDocumentFragment();
  const lines = [];
  if (result.legacyCM) {
    results.append(element('p', t('cmLegacy')));
    lines.push(t('cmLegacy'));
  }
  results.append(
    cmTable(t('cmPerRound'), result.perRound, result.perRoundTotal, lines),
    cmTable(t('cmCumulative'), result.cumulative, result.cumulativeTotal, lines),
  );
  if (result.inventory) {
    const { available, required, remaining, shortage } = result.inventory;
    const title = t('cmInventoryTitle');
    const statusText = t(shortage > 0 ? 'cmInsufficient' : 'cmSufficient');
    const status = element('p', statusText);
    status.className = shortage > 0 ? 'cm-stock-low' : 'cm-stock-ok';
    const list = element('dl');
    lines.push(title, statusText);
    for (const [key, value] of [['cmAvailable', available], ['cmRequired', required], ['cmRemaining', remaining], ['cmShortage', shortage]]) {
      const row = element('div');
      row.append(element('dt', t(key)), cmVolumeCell('dd', value));
      list.append(row);
      lines.push([t(key), ...cmVolume(value)].join('\t'));
    }
    results.append(element('h3', title), status, list);
  }
  return { results, lines };
}
