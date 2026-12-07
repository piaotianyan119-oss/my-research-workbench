'use strict';

Object.assign(dictionary, {
  timerTitle: ['实验室计时器', 'Lab Timer', '실험실 타이머', 'ラボタイマー'],
  timerHistory: ['计时历史', 'Timer history', '타이머 기록', 'タイマー履歴'],
  timerBack: ['返回计时器', 'Back to timers', '타이머로 돌아가기', 'タイマーに戻る'],
  timerLimit: ['后台或锁屏时（尤其是 iPhone），网页可能暂停，无法保证准时响铃、震动或发送通知。重新打开后会按实际时间恢复，并显示已到期的提醒。', 'When the app is in the background or the screen is locked (especially on iPhone), it may be suspended. Alerts can be delayed until you reopen it, when timers are reconciled against the clock.', '백그라운드나 잠금 상태(특히 iPhone)에서는 앱이 중단되어 알림이 지연될 수 있습니다. 다시 열면 실제 시간에 맞춰 타이머와 만료 알림이 갱신됩니다.', 'バックグラウンドや画面ロック中（特に iPhone）は停止することがあり、通知が遅れる場合があります。開き直すと実時刻に基づいてタイマーと終了通知を更新します。'],
  timerName: ['计时器名称', 'Timer name', '타이머 이름', 'タイマー名'],
  timerMode: ['计时模式', 'Timer mode', '타이머 모드', 'タイマーモード'],
  countdown: ['倒计时', 'Countdown', '카운트다운', 'カウントダウン'],
  stopwatch: ['正向计时', 'Stopwatch', '스톱워치', 'ストップウォッチ'],
  repeat: ['循环计时', 'Repeat timer', '반복 타이머', '繰り返しタイマー'],
  timerCustom: ['自定义时间', 'Custom time', '사용자 지정 시간', '時間を指定'],
  timerCustomRepeat: ['自定义循环计时', 'Custom repeat timer', '사용자 지정 반복', '繰り返しを指定'],
  timerQuick: ['快捷计时', 'Quick timers', '빠른 타이머', 'クイックタイマー'],
  timerWash: ['Western blot 洗膜', 'Western blot wash', '웨스턴 블롯 세척', 'ウェスタンブロット洗浄'],
  timerShort: ['秒', ' s', '초', '秒'],
  timerMinute: ['分钟', ' min', '분', '分'],
  timerHour: ['小时', ' h', '시간', '時間'],
  timerRepeatCount: ['重复次数', 'Rounds', '반복 횟수', '繰り返し回数'],
  timerAuto: ['自动开始下一轮', 'Automatically start the next round', '다음 회차 자동 시작', '次の回を自動開始'],
  timerCreate: ['创建并开始', 'Create and start', '만들고 시작', '作成して開始'],
  timerInvalid: ['请输入有效的时长和次数。小时须为 0–9999，分钟及秒为 0–59，循环次数为 1–999。倒计时和循环计时至少为 1 秒。', 'Enter valid values: 0–9999 hours, 0–59 minutes and seconds, 1–999 rounds. Countdown and repeat timers require at least one second.', '시간은 0–9999, 분과 초는 0–59, 반복은 1–999 사이로 입력하세요. 카운트다운 및 반복 타이머는 1초 이상이어야 합니다.', '時は 0～9999、分と秒は 0～59、回数は 1～999 で入力してください。カウントダウンと繰り返しは 1 秒以上にしてください。'],
  timerOffset: ['正向计时从所填时长开始累加。全部填 0 可从零开始。', 'The stopwatch counts up from the entered time. Use zeros to start from zero.', '스톱워치는 입력한 시간부터 올라갑니다. 0으로 시작하려면 모두 0을 입력하세요.', 'ストップウォッチは入力時間から加算します。ゼロから始める場合はすべて 0 を入力します。'],
  timerSound: ['提示音', 'Sound alerts', '알림음', '通知音'],
  timerSoundTest: ['测试提示音', 'Test sound', '알림음 테스트', '通知音をテスト'],
  timerSoundFail: ['无法播放提示音，请检查浏览器和设备声音设置。', 'Sound could not play. Check browser and device audio settings.', '알림음을 재생할 수 없습니다. 기기 소리 설정을 확인하세요.', '通知音を再生できませんでした。端末の音声設定を確認してください。'],
  timerNotify: ['启用系统通知', 'Enable system notifications', '시스템 알림 켜기', 'システム通知を有効にする'],
  timerNotifyOK: ['通知权限已开启。', 'Notification permission granted.', '알림 권한이 허용되었습니다.', '通知が許可されています。'],
  timerNotifyFail: ['此环境无法使用系统通知，或通知权限未授予。', 'System notifications are unavailable or permission was declined.', '시스템 알림을 사용할 수 없거나 권한이 거부되었습니다.', 'システム通知を利用できないか、許可されていません。'],
  timerNoActive: ['当前没有计时器。', 'No timers yet.', '타이머가 없습니다.', 'タイマーがありません。'],
  timerRunningLabel: ['正在运行', 'Running', '실행 중', '実行中'],
  timerReady: ['待开始', 'Ready', '대기', '開始待ち'],
  timerPaused: ['已暂停', 'Paused', '일시정지', '一時停止中'],
  timerWaiting: ['请更换洗膜液或完成本轮操作，然后开始下一轮。', 'Change the wash buffer or finish the current step, then start the next round.', '세척액을 교체하거나 현재 단계를 마친 후 다음 회차를 시작하세요.', '洗浄液を交換するか作業を終えてから、次の回を開始してください。'],
  timerCompleted: ['已完成', 'Completed', '완료', '完了'],
  timerFinishedWithSkips: ['循环已结束（含跳过）', 'Rounds ended with skips', '반복 종료 (건너뛴 회차 있음)', '繰り返し終了（スキップあり）'],
  timerStopped: ['已提前结束', 'Ended early', '중도 종료', '途中終了'],
  timerSkipped: ['已跳过', 'Skipped', '건너뜀', 'スキップ'],
  timerStart: ['开始', 'Start', '시작', '開始'],
  timerPause: ['暂停', 'Pause', '일시정지', '一時停止'],
  timerContinue: ['继续', 'Resume', '계속', '再開'],
  timerReset: ['重置', 'Reset', '초기화', 'リセット'],
  timerRestart: ['重新开始', 'Restart', '다시 시작', '最初から開始'],
  timerNext: ['开始下一轮', 'Start next round', '다음 회차 시작', '次の回を開始'],
  timerSkip: ['跳过当前轮次', 'Skip this round', '현재 회차 건너뛰기', 'この回をスキップ'],
  timerStop: ['结束计时', 'End timer', '타이머 종료', '計時を終了'],
  timerEndAll: ['结束全部循环', 'End all rounds', '모든 반복 종료', '全回を終了'],
  timerETA: ['预计本轮结束', 'Estimated end', '예상 종료 시간', '終了予定'],
  timerRound: ['当前轮次', 'Current round', '현재 회차', '現在の回'],
  timerRoundsLeft: ['剩余轮次', 'Rounds left', '남은 회차', '残り回数'],
  timerTimeLeft: ['剩余计时时长合计（不含等待）', 'Total time left (excluding waits)', '남은 총 시간 (대기 제외)', '残り合計時間（待ち時間を除く）'],
  timerRoundAlert: ['本轮结束，请更换洗膜液或进行下一步。', 'Round ended. Change the wash buffer or perform the next step.', '회차 종료. 세척액을 교체하거나 다음 단계를 진행하세요.', '今回の計時が終了しました。洗浄液を交換するか次の作業に進んでください。'],
  timerAllAlert: ['全部轮次已结束。', 'All rounds have ended.', '모든 회차가 끝났습니다.', 'すべての回が終了しました。'],
  timerDoneAlert: ['倒计时已结束。', 'Countdown finished.', '카운트다운이 끝났습니다.', 'カウントダウンが終了しました。'],
  timerDismiss: ['关闭提醒', 'Dismiss alert', '알림 닫기', '通知を閉じる'],
  timerStartDate: ['开始时间', 'Start time', '시작 시간', '開始時刻'],
  timerEndDate: ['结束时间', 'End time', '종료 시간', '終了時刻'],
  timerSetting: ['设置时长', 'Set duration', '설정 시간', '設定時間'],
  timerReuse: ['使用此设置', 'Use these settings', '이 설정 사용', 'この設定を使う'],
  timerEmptyHistory: ['暂无计时记录。', 'No timer history yet.', '타이머 기록이 없습니다.', 'タイマー履歴がありません。'],
  timerClearHistory: ['清空全部计时历史？', 'Clear all timer history?', '타이머 기록을 모두 지울까요?', 'すべてのタイマー履歴を消去しますか？'],
  timerStorage: ['计时器本地存储不可用。本页仍可计时，关闭或刷新后可能无法恢复。', 'Timer storage is unavailable. Timers still run here, but may not survive reloading or closing.', '타이머 저장소를 사용할 수 없어 새로 고치거나 닫으면 복원되지 않을 수 있습니다.', 'タイマーの保存領域を利用できません。再読み込みや終了後に復元できない場合があります。'],
  timerImportError: ['请选择此软件导出的计时历史 JSON。', 'Choose a timer history JSON backup exported by this app.', '이 앱에서 내보낸 타이머 기록 JSON을 선택하세요.', 'このアプリから書き出したタイマー履歴 JSON を選んでください。'],
});

const timerKey = 'my-research-workbench.timer.v1';
const initialTimers = () => ({ timers: [], history: [], sound: true });
let timerData = initialTimers();
let timerStorageOK = true;
let timerMessage = '';
let timerAlert;
let timerDraft = { name: '', mode: 'countdown', duration: 300000, repeats: 5, auto: false };
let audioContext;
const timerStatuses = { ready: 'timerReady', running: 'timerRunningLabel', paused: 'timerPaused',
  waiting: 'timerWaiting', completed: 'timerCompleted', stopped: 'timerStopped' };

function loadTimers() {
  try {
    const text = localStorage.getItem(timerKey);
    const data = text ? JSON.parse(text) : initialTimers();
    if (!Array.isArray(data?.timers) || !Array.isArray(data.history) || typeof data.sound !== 'boolean') {
      throw new Error('Invalid timer data');
    }
    timerData = data;
    timerStorageOK = true;
  } catch {
    timerStorageOK = false;
  }
}

function saveTimers() {
  try {
    localStorage.setItem(timerKey, JSON.stringify(timerData));
    timerStorageOK = true;
  } catch {
    timerStorageOK = false;
  }
}

function timerId() {
  return Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(16).padStart(8, '0')).join('');
}

function timerClock(ms, up = false) {
  const seconds = Math[up ? 'floor' : 'ceil'](Math.max(0, ms) / 1000);
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(value => String(value).padStart(2, '0')).join(':');
}

function timerDate(time) {
  return new Intl.DateTimeFormat(document.documentElement.lang, { dateStyle: 'medium', timeStyle: 'medium' }).format(time);
}

function timerStatus(item) {
  return t(item.status === 'completed' && item.skipped ? 'timerFinishedWithSkips' : timerStatuses[item.status]);
}

async function unlockTimerSound() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    audioContext ??= new Audio();
    if (audioContext.state !== 'running') await audioContext.resume();
    return audioContext.state === 'running';
  } catch { return false; }
}

function playTimerSound(kind) {
  if (audioContext?.state !== 'running') return false;
  const tones = { countdown: [660, 660], round: [523, 784], all: [523, 659, 784, 1047] };
  const now = audioContext.currentTime;
  tones[kind].forEach((frequency, index) => {
    const start = now + index * 0.24;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.16, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.2);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.21);
  });
  return true;
}

async function timerNotification(title, body, id) {
  if (window.Notification?.permission !== 'granted') return;
  try {
    const registration = await navigator.serviceWorker?.getRegistration();
    if (registration?.active) await registration.showNotification(title, { body, tag: id, icon: './icon-192.png' });
    else new Notification(title, { body, tag: id });
  } catch { /* Visual alert remains available. */ }
}

function signalTimer(timer, event) {
  const label = { countdown: 'timerDoneAlert', round: 'timerRoundAlert', all: 'timerAllAlert' }[event.alert];
  timerAlert ??= new Map();
  timerAlert.set(timer.id, { name: timer.name, label, rounds: event.rounds });
  if (timerData.sound) playTimerSound(event.alert);
  try { navigator.vibrate?.(event.alert === 'all' ? [160, 100, 160, 100, 240] : [180, 100, 120]); } catch { /* Device policy. */ }
  void timerNotification(timer.name, t(label), timer.id);
}

function archiveTimer(timer) {
  if (timer.endedAt === null) return;
  const { name, mode, duration, repeats, auto, startedAt, endedAt, status, completed, skipped } = timer;
  timerData.history.unshift({ id: timerId(), name, mode, duration, repeats, auto,
    startedAt, endedAt, status, completed, skipped, elapsed: timer.elapsed });
}

function reconcileTimers(now) {
  const events = [];
  for (const timer of timerData.timers) {
    const event = LabTimerEngine.advance(timer, now);
    if (!event) continue;
    archiveTimer(timer);
    events.push([timer, event]);
  }
  if (events.length) {
    saveTimers();
    for (const [timer, event] of events) signalTimer(timer, event);
  }
  return events.length > 0;
}

function refreshTimerChrome() {
  const tab = byId('timer-tab');
  const running = timerData.timers.filter(timer => timer.status === 'running').length;
  if (tab) tab.textContent = t('timerTitle') + (running ? ' (' + running + ')' : '');
  const notice = byId('timer-notice');
  const messages = timerAlert ? [...timerAlert.values()] : [];
  notice.hidden = !messages.length && timerStorageOK;
  const nodes = messages.map(alert => element('span', alert.name + ' · ' + t(alert.label)
    + (alert.rounds > 1 ? ' (' + alert.rounds + '×)' : '')));
  if (!timerStorageOK) nodes.push(element('span', t('timerStorage')));
  if (messages.length) nodes.push(timerButton(t('timerDismiss'), () => {
    timerAlert.clear();
    refreshTimerChrome();
  }));
  notice.replaceChildren(...nodes);
}

function newTimer(settings) {
  void unlockTimerSound();
  const timer = LabTimerEngine.create(settings, timerId());
  LabTimerEngine.act(timer, 'start', Date.now());
  timerData.timers.unshift(timer);
  saveTimers();
  refreshTimerChrome();
  renderTimerList();
  byId('timer-card-' + timer.id)?.querySelector('h2')?.focus();
}

function timerAction(id, action) {
  void unlockTimerSound();
  const timer = timerData.timers.find(item => item.id === id);
  if (!timer) return;
  const now = Date.now();
  const round = timer.round;
  reconcileTimers(now);
  if (['start', 'reset', 'restart', 'remove'].includes(action)) timerAlert?.delete(id);
  if (action === 'remove') timerData.timers = timerData.timers.filter(item => item.id !== id);
  else if (action !== 'skip' || timer.round === round) {
    const previouslyEnded = timer.endedAt;
    const event = LabTimerEngine.act(timer, action, now);
    if (previouslyEnded === null) archiveTimer(timer);
    if (event) signalTimer(timer, event);
  }
  saveTimers();
  refreshTimerChrome();
  renderTimerList();
  byId('timer-card-' + id)?.querySelector('button')?.focus();
}

function timerButton(text, onClick, style = 'secondary') {
  const button = element('button', text);
  button.type = 'button';
  button.className = style;
  button.onclick = onClick;
  return button;
}

function timerField(labelText, input) {
  const label = element('label');
  label.className = 'field';
  label.append(element('span', labelText), input);
  return label;
}

function paintTimerList() {
  const now = Date.now();
  for (const timer of timerData.timers) {
    const card = byId('timer-card-' + timer.id);
    if (!card) continue;
    const view = LabTimerEngine.snapshot(timer, now);
    const up = timer.mode === 'stopwatch';
    const clock = timerClock(up ? view.measured : view.remaining, up);
    const time = card.querySelector('.timer-clock');
    if (time.textContent !== clock) time.textContent = clock;
    const progress = card.querySelector('progress');
    if (progress) progress.value = 1 - view.remaining / timer.duration;
    const total = card.querySelector('.timer-total');
    if (total) {
      const left = timerClock(view.remainingTotal);
      if (total.textContent !== left) total.textContent = left;
    }
  }
}

function timerDetail(list, label, value, className) {
  const row = element('div');
  const data = element('dd', String(value));
  if (className) data.className = className;
  row.append(element('dt', label), data);
  list.append(row);
}

function renderTimerList() {
  const list = byId('timer-list');
  if (!list || active !== 'timer') return;
  list.replaceChildren();
  for (const timer of timerData.timers) {
    const card = element('article');
    card.className = 'timer-card';
    card.id = 'timer-card-' + timer.id;
    const state = element('p', timerStatus(timer));
    state.className = 'timer-state state-' + timer.status;
    const clock = element('div');
    clock.className = 'timer-clock';
    clock.setAttribute('role', 'timer');
    const title = element('h2', timer.name);
    title.tabIndex = -1;
    card.append(title, state, clock);
    const details = element('dl');
    if (timer.mode !== 'stopwatch') {
      const progress = element('progress');
      progress.max = 1;
      progress.setAttribute('aria-label', t(timer.mode));
      card.append(progress);
      timerDetail(details, t('timerETA'), timer.deadline === null ? '—' : timerDate(timer.deadline));
    }
    if (timer.mode === 'repeat') {
      const { remainingRounds } = LabTimerEngine.snapshot(timer, Date.now());
      timerDetail(details, t('timerRound'), timer.round + '/' + timer.repeats);
      timerDetail(details, t('timerCompleted') + ' / ' + t('timerSkipped') + ' / ' + t('timerRoundsLeft'),
        [timer.completed, timer.skipped, remainingRounds].join(' / '));
      timerDetail(details, t('timerTimeLeft'), '', 'timer-total');
    }
    if (details.childElementCount) card.append(details);
    const actions = element('div');
    actions.className = 'actions';
    const add = (label, action, style) => actions.append(timerButton(t(label), () => timerAction(timer.id, action), style));
    if (timer.status === 'running') add('timerPause', 'pause', '');
    if (timer.status === 'paused') add('timerContinue', 'start', '');
    if (timer.status === 'waiting') add('timerNext', 'start', '');
    if (timer.status === 'ready') add('timerStart', 'start', '');
    if (['running', 'paused', 'waiting'].includes(timer.status)) {
      if (timer.mode === 'repeat') add('timerSkip', 'skip');
      add(timer.mode === 'repeat' ? 'timerEndAll' : 'timerStop', 'stop');
    }
    add('timerReset', 'reset');
    if (timer.mode === 'repeat') add('timerRestart', 'restart');
    add('remove', 'remove', 'danger');
    card.append(actions);
    list.append(card);
  }
  if (!list.childElementCount) list.append(element('p', t('timerNoActive')));
  paintTimerList();
}

function renderTimerForm() {
  const form = element('form');
  form.className = 'timer-form';
  form.id = 'timer-form';
  form.noValidate = true;
  const name = element('input');
  name.id = 'timer-name';
  name.maxLength = 80;
  name.value = timerDraft.name;
  name.oninput = () => { timerDraft.name = name.value; };
  const mode = select('timer-mode', ['countdown', 'stopwatch', 'repeat'], timerDraft.mode);
  const time = element('div');
  time.className = 'timer-fields';
  const seconds = Math.floor(timerDraft.duration / 1000);
  const values = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  const readDuration = () => digits.reduce((sum, input, i) => sum + Number(input.value) * [3600000, 60000, 1000][i], 0);
  const digits = ['timerHour', 'timerMinute', 'timerShort'].map((key, index) => {
    const input = element('input');
    input.type = 'number';
    input.inputMode = 'numeric';
    input.min = '0';
    input.max = index === 0 ? '9999' : '59';
    input.value = values[index];
    input.oninput = () => { if (digits.every(validDigit)) timerDraft.duration = readDuration(); };
    time.append(timerField(t(key).trim(), input));
    return input;
  });
  const repeatSettings = element('div');
  repeatSettings.className = 'timer-repeat-settings';
  const repeats = element('input');
  repeats.type = 'number';
  repeats.inputMode = 'numeric';
  repeats.min = '1';
  repeats.max = '999';
  repeats.value = timerDraft.repeats;
  repeats.oninput = () => { if (validDigit(repeats)) timerDraft.repeats = Number(repeats.value); };
  const auto = element('input');
  auto.type = 'checkbox';
  auto.checked = timerDraft.auto;
  auto.onchange = () => { timerDraft.auto = auto.checked; };
  const autoLabel = element('label');
  autoLabel.className = 'timer-check';
  autoLabel.append(auto, element('span', t('timerAuto')));
  repeatSettings.append(timerField(t('timerRepeatCount'), repeats), autoLabel);
  const offset = element('p', t('timerOffset'));
  const error = element('p');
  error.className = 'timer-form-error';
  error.setAttribute('role', 'alert');
  const showMode = () => {
    timerDraft.mode = mode.value;
    repeatSettings.hidden = mode.value !== 'repeat';
    offset.hidden = mode.value !== 'stopwatch';
    error.textContent = '';
  };
  mode.onchange = () => {
    if (mode.value === 'stopwatch' && timerDraft.mode !== 'stopwatch') {
      for (const digit of digits) digit.value = '0';
      timerDraft.duration = 0;
    }
    showMode();
  };
  showMode();
  const submit = element('button', t('timerCreate'));
  submit.type = 'submit';
  form.append(timerField(t('timerName'), name), timerField(t('timerMode'), mode), time, offset, repeatSettings, submit, error);
  form.onsubmit = event => {
    event.preventDefault();
    const duration = readDuration();
    const isRepeat = mode.value === 'repeat';
    if (!digits.every(validDigit) || (mode.value !== 'stopwatch' && duration === 0) || (isRepeat && !validDigit(repeats))) {
      error.textContent = t('timerInvalid');
      return;
    }
    error.textContent = '';
    newTimer({ name: name.value.trim() || t(mode.value), mode: mode.value, duration,
      repeats: isRepeat ? Number(repeats.value) : 1, auto: isRepeat && auto.checked });
  };
  return form;
}

function validDigit(input) {
  const value = Number(input.value);
  return input.value !== '' && Number.isInteger(value) && value >= Number(input.min) && value <= Number(input.max);
}

function showCustomTimer(mode) {
  byId('timer-mode').value = mode;
  byId('timer-mode').dispatchEvent(new Event('change'));
  byId('timer-name').focus();
}

function renderTimers() {
  const title = element('h1', t('timerTitle'));
  title.id = 'timer-title';
  const links = element('div');
  links.className = 'actions';
  links.append(timerButton(t('timerHistory'), () => {
    active = 'timerHistory';
    render();
    byId('timer-history-title').focus();
  }));
  const sound = element('input');
  sound.type = 'checkbox';
  sound.checked = timerData.sound;
  sound.onchange = () => {
    timerData.sound = sound.checked;
    if (sound.checked) void unlockTimerSound();
    saveTimers();
    refreshTimerChrome();
  };
  const soundLabel = element('label');
  soundLabel.className = 'timer-check';
  soundLabel.append(sound, element('span', t('timerSound')));
  const feedback = element('p');
  feedback.setAttribute('role', 'status');
  feedback.className = 'timer-feedback';
  links.append(soundLabel, timerButton(t('timerSoundTest'), async () => {
    const ok = await unlockTimerSound();
    feedback.textContent = ok && playTimerSound('countdown') ? '' : t('timerSoundFail');
  }), timerButton(t('timerNotify'), async () => {
    let allowed = false;
    try { allowed = await window.Notification?.requestPermission() === 'granted'; } catch { /* Browser denied. */ }
    feedback.textContent = t(allowed ? 'timerNotifyOK' : 'timerNotifyFail');
  }));

  const quick = element('details');
  quick.className = 'timer-quick';
  quick.append(element('summary', t('timerQuick')));
  const buttons = element('div');
  buttons.className = 'actions';
  const longLabel = seconds => {
    if (seconds < 60) return seconds + t('timerShort');
    if (seconds <= 7200) return seconds / 60 + t('timerMinute');
    return seconds / 3600 + t('timerHour');
  };
  for (const seconds of [30, 60, 120, 180, 300, 600, 900, 1200, 1800, 2700, 3600, 5400, 7200, 86400, 172800, 259200]) {
    const label = longLabel(seconds);
    buttons.append(timerButton(label, () => newTimer({ name: timerDraft.name.trim() || label,
      mode: 'countdown', duration: seconds * 1000, repeats: 1, auto: false })));
  }
  buttons.append(timerButton(t('timerCustom'), () => showCustomTimer('countdown')));
  quick.append(buttons);

  const wash = element('div');
  wash.className = 'timer-wash';
  const washButtons = element('div');
  washButtons.className = 'actions';
  for (const [minutes, repeats] of [[5, 5], [5, 3], [10, 3]]) {
    const label = minutes + t('timerMinute') + ' × ' + repeats;
    washButtons.append(timerButton(label, () => newTimer({ name: timerDraft.name.trim() || t('timerWash'),
      mode: 'repeat', duration: minutes * 60000, repeats, auto: false }), repeats === 5 ? '' : 'secondary'));
  }
  washButtons.append(timerButton(t('timerCustomRepeat'), () => showCustomTimer('repeat')));
  wash.append(element('h2', t('timerWash')), washButtons);
  const list = element('div');
  list.id = 'timer-list';
  byId('timer').replaceChildren(title, links, feedback, element('p', t('timerLimit')), wash, quick, list, renderTimerForm());
  renderTimerList();
}

function timerHistoryRecord(record) {
  const validDate = value => Number.isFinite(value) && Math.abs(value) <= 8640000000000000;
  return record && typeof record.id === 'string' && typeof record.name === 'string' && record.name.length <= 80
    && ['countdown', 'repeat', 'stopwatch'].includes(record.mode) && Number.isInteger(record.duration)
    && record.duration >= (record.mode === 'stopwatch' ? 0 : 1000) && record.duration <= 36000000000
    && Number.isInteger(record.repeats) && record.repeats >= 1 && record.repeats <= 999 && typeof record.auto === 'boolean'
    && ['completed', 'stopped'].includes(record.status) && validDate(record.startedAt) && validDate(record.endedAt)
    && Number.isInteger(record.completed) && record.completed >= 0 && record.completed <= record.repeats
    && Number.isInteger(record.skipped) && record.skipped >= 0 && record.skipped + record.completed <= record.repeats
    && Number.isFinite(record.elapsed) && record.elapsed >= 0;
}

function renderTimerHistory() {
  const title = element('h1', t('timerHistory'));
  title.id = 'timer-history-title';
  title.tabIndex = -1;
  const actions = element('div');
  actions.className = 'actions';
  const file = element('input');
  file.type = 'file';
  file.accept = '.json,application/json';
  file.hidden = true;
  file.onchange = async () => {
    try {
      const selected = file.files[0];
      if (!selected) return;
      const data = JSON.parse(await selected.text());
      if (data?.format !== 'my-research-workbench-timer-history' || data.version !== 1
        || !Array.isArray(data.records) || !data.records.every(timerHistoryRecord)) throw new Error('Invalid timer backup');
      const entries = new Map(timerData.history.map(item => [item.id, item]));
      const before = entries.size;
      for (const item of data.records) if (!entries.has(item.id)) entries.set(item.id, item);
      timerData.history = [...entries.values()].sort((a, b) => b.endedAt - a.endedAt);
      saveTimers();
      timerMessage = t('imported') + ' · ' + (entries.size - before);
    } catch { timerMessage = t('timerImportError'); }
    refreshTimerChrome();
    if (active === 'timerHistory') renderTimerHistory();
  };
  const download = timerButton(t('exportHistory'), () => {
    const contents = JSON.stringify({ format: 'my-research-workbench-timer-history', version: 1, records: timerData.history }, null, 2);
    const url = URL.createObjectURL(new Blob([contents], { type: 'application/json' }));
    const link = element('a');
    link.href = url;
    link.download = 'research-timer-history.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const clear = timerButton(t('clear'), () => {
    if (!window.confirm(t('timerClearHistory'))) return;
    timerData.history = [];
    saveTimers();
    refreshTimerChrome();
    renderTimerHistory();
  }, 'danger');
  clear.disabled = download.disabled = !timerData.history.length;
  actions.append(timerButton(t('timerBack'), () => { active = 'timer'; render(); byId('timer-tab').focus(); }),
    timerButton(t('importHistory'), () => file.click()), download, clear, file);
  const status = element('p', timerMessage);
  status.className = 'timer-feedback';
  status.setAttribute('role', 'status');
  timerMessage = '';
  const section = byId('timerHistory');
  section.replaceChildren(title, actions, status);
  for (const item of timerData.history) {
    const details = element('details');
    details.className = 'history-entry';
    const list = element('dl');
    timerDetail(list, t('timerMode'), t(item.mode));
    timerDetail(list, t('timerSetting'), timerClock(item.duration));
    if (item.mode === 'stopwatch') timerDetail(list, t('stopwatch'), timerClock(item.elapsed, true));
    timerDetail(list, t('timerStartDate'), timerDate(item.startedAt));
    timerDetail(list, t('timerEndDate'), timerDate(item.endedAt));
    if (item.mode === 'repeat') {
      timerDetail(list, t('timerRepeatCount'), item.repeats);
      timerDetail(list, t('timerCompleted') + ' / ' + t('timerSkipped'), item.completed + ' / ' + item.skipped);
      timerDetail(list, t('timerAuto'), item.auto ? '✓' : '—');
    }
    const controls = element('div');
    controls.className = 'actions';
    controls.append(timerButton(t('timerReuse'), () => {
      const { name, mode, duration, repeats, auto } = item;
      timerDraft = { name, mode, duration, repeats, auto };
      active = 'timer';
      render();
      byId('timer-name').focus();
    }), timerButton(t('remove'), () => {
      timerData.history = timerData.history.filter(record => record.id !== item.id);
      saveTimers();
      refreshTimerChrome();
      renderTimerHistory();
    }, 'danger'));
    details.append(element('summary', item.name + ' · ' + timerStatus(item) + ' · ' + timerDate(item.endedAt)), list, controls);
    section.append(details);
  }
  if (!timerData.history.length) section.append(element('p', t('timerEmptyHistory')));
}

function tickTimers() {
  if (reconcileTimers(Date.now())) {
    refreshTimerChrome();
    if (active === 'timer') renderTimerList();
    else if (active === 'timerHistory') renderTimerHistory();
  }
  if (active === 'timer') paintTimerList();
}

loadTimers();
tickTimers();
setInterval(tickTimers, 250);
document.addEventListener('visibilitychange', tickTimers);
window.addEventListener('pageshow', tickTimers);
window.addEventListener('focus', tickTimers);
window.addEventListener('storage', event => {
  if (event.key !== timerKey && event.key !== null) return;
  loadTimers();
  tickTimers();
  refreshTimerChrome();
  if (active === 'timer') renderTimerList();
  else if (active === 'timerHistory') renderTimerHistory();
});
