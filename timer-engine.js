'use strict';

const LabTimerEngine = (() => {
  function create(settings, id) {
    return { ...settings, id, status: 'ready', round: 1, completed: 0, skipped: 0,
      elapsed: settings.mode === 'stopwatch' ? settings.duration : 0,
      startedAt: null, resumedAt: null, deadline: null, endedAt: null };
  }

  function elapsed(timer, now) {
    const segment = timer.status === 'running' ? Math.max(0, now - timer.resumedAt) : 0;
    const value = timer.elapsed + segment;
    return timer.mode === 'stopwatch' ? value : Math.min(timer.duration, value);
  }

  function start(timer, now) {
    timer.startedAt ??= now;
    timer.resumedAt = now;
    timer.status = 'running';
    timer.deadline = timer.mode === 'stopwatch' ? null : now + (timer.duration - timer.elapsed);
  }

  function finish(timer, status, now) {
    timer.status = status;
    timer.endedAt = now;
    timer.resumedAt = timer.deadline = null;
  }

  function finishRound(timer, time, skipped = false) {
    if (skipped) timer.skipped++;
    else timer.completed++;
    if (timer.round === timer.repeats) {
      timer.elapsed = timer.duration;
      finish(timer, 'completed', time);
      return timer.mode === 'repeat' ? 'all' : 'countdown';
    }
    timer.round++;
    timer.elapsed = 0;
    if (timer.auto) start(timer, time);
    else {
      timer.status = 'waiting';
      timer.resumedAt = timer.deadline = null;
    }
    return 'round';
  }

  function advance(timer, now) {
    let alert;
    let rounds = 0;
    while (timer.status === 'running' && timer.deadline !== null && now >= timer.deadline) {
      alert = finishRound(timer, timer.deadline);
      rounds++;
    }
    return alert ? { alert, rounds } : null;
  }

  function act(timer, action, now) {
    if (action === 'start' && ['ready', 'paused', 'waiting'].includes(timer.status)) start(timer, now);
    if (action === 'pause' && timer.status === 'running') {
      timer.elapsed = elapsed(timer, now);
      timer.status = 'paused';
      timer.resumedAt = timer.deadline = null;
    }
    if (action === 'stop' && ['running', 'paused', 'waiting'].includes(timer.status)) {
      timer.elapsed = elapsed(timer, now);
      finish(timer, timer.mode === 'stopwatch' ? 'completed' : 'stopped', now);
    }
    if (action === 'skip' && timer.mode === 'repeat' && ['running', 'paused', 'waiting'].includes(timer.status)) {
      const alert = finishRound(timer, now, true);
      return alert === 'all' ? { alert, rounds: 0 } : null;
    }
    if (action === 'reset' || action === 'restart') {
      const { id, name, mode, duration, repeats, auto } = timer;
      Object.assign(timer, create({ name, mode, duration, repeats, auto }, id));
      if (action === 'restart') start(timer, now);
    }
    return null;
  }

  function snapshot(timer, now) {
    const measured = elapsed(timer, now);
    const remaining = timer.mode === 'stopwatch' ? 0 : timer.duration - measured;
    const remainingRounds = ['completed', 'stopped'].includes(timer.status) ? 0 : timer.repeats - timer.round + 1;
    return { measured, remaining, remainingRounds, remainingTotal: remainingRounds
      ? remaining + (remainingRounds - 1) * timer.duration : 0 };
  }

  return { create, advance, act, snapshot };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = LabTimerEngine;
