(function () {
  // 10 December 2026, 00:00:00 Asia/Kolkata (UTC+05:30)
  var TARGET_TIMESTAMP_MS = Date.parse('2026-12-10T00:00:00+05:30');

  var MS_PER_SECOND = 1000;
  var MS_PER_MINUTE = 60 * MS_PER_SECOND;
  var MS_PER_HOUR = 60 * MS_PER_MINUTE;
  var MS_PER_DAY = 24 * MS_PER_HOUR;

  var gridEl = document.getElementById('countdown-grid');
  var celebrationEl = document.getElementById('celebration-view');
  var daysEl = document.getElementById('days');
  var hoursEl = document.getElementById('hours');
  var minutesEl = document.getElementById('minutes');
  var secondsEl = document.getElementById('seconds');

  var tickTimeoutId = null;
  var completed = false;

  function padTwo(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function showCelebration() {
    if (completed) {
      return;
    }
    completed = true;

    if (tickTimeoutId !== null) {
      clearTimeout(tickTimeoutId);
      tickTimeoutId = null;
    }

    if (gridEl) {
      gridEl.classList.add('is-fading');
      window.setTimeout(function () {
        gridEl.hidden = true;
        if (celebrationEl) {
          celebrationEl.hidden = false;
          window.requestAnimationFrame(function () {
            celebrationEl.classList.add('is-visible');
          });
        }
      }, 320);
    } else if (celebrationEl) {
      celebrationEl.hidden = false;
      celebrationEl.classList.add('is-visible');
    }
  }

  function renderRemaining() {
    var now = Date.now();
    var remainingMs = TARGET_TIMESTAMP_MS - now;

    if (remainingMs <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minutesEl) minutesEl.textContent = '00';
      if (secondsEl) secondsEl.textContent = '00';
      showCelebration();
      return false;
    }

    // Use whole remaining seconds so visual ticks align cleanly with 00:00:00
    var totalSeconds = Math.floor(remainingMs / MS_PER_SECOND);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = padTwo(days);
    if (hoursEl) hoursEl.textContent = padTwo(hours);
    if (minutesEl) minutesEl.textContent = padTwo(minutes);
    if (secondsEl) secondsEl.textContent = padTwo(seconds);

    return true;
  }

  function scheduleNextTick() {
    if (completed) {
      return;
    }

    var shouldContinue = renderRemaining();
    if (!shouldContinue) {
      return;
    }

    var remainingMs = TARGET_TIMESTAMP_MS - Date.now();
    var delay = (remainingMs % MS_PER_SECOND) || MS_PER_SECOND;
    // Add 15ms cushion to ensure Date.now() has crossed the second boundary
    tickTimeoutId = window.setTimeout(scheduleNextTick, delay + 15);
  }

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && !completed) {
      if (tickTimeoutId !== null) {
        clearTimeout(tickTimeoutId);
      }
      scheduleNextTick();
    }
  });

  scheduleNextTick();
})();
