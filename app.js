/* Thanawiya Lab — app logic
   Author: Amer Karim */

(function () {
  'use strict';

  var QUESTIONS = (window.QUESTIONS || []).slice();

  /* ------------------------------------------------------------- helpers */

  function $(id) { return document.getElementById(id); }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function subjectLabel(s) { return s === 'chemistry' ? 'Chemistry' : 'Physics'; }

  /* ---------------------------------------------------------------- state */

  var state = {
    subject: 'all',
    topic: 'all',
    mode: 'practice',
    length: '20',
    pool: [],
    idx: 0,
    answers: [],
    phase: 'idle',
    picked: null,
    secondsLeft: 0,
    timerId: null,
    wrongOnly: false
  };

  /* --------------------------------------------------------------- setup */

  function poolFor(subject, topic) {
    return QUESTIONS.filter(function (q) {
      if (subject !== 'all' && q.subject !== subject) return false;
      if (topic !== 'all' && q.topic !== topic) return false;
      return true;
    });
  }

  function fillTopics() {
    var sel = $('topicSelect');
    var list = poolFor(state.subject, 'all');
    var topics = [];
    list.forEach(function (q) { if (topics.indexOf(q.topic) === -1) topics.push(q.topic); });
    topics.sort();

    sel.innerHTML = '<option value="all">All topics</option>';
    topics.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t;
      o.textContent = t;
      sel.appendChild(o);
    });

    if (topics.indexOf(state.topic) === -1) state.topic = 'all';
    sel.value = state.topic;
  }

  function updatePoolNote() {
    var pool = poolFor(state.subject, state.topic);
    var n = state.length === 'all' ? pool.length : Math.min(Number(state.length), pool.length);
    var word = n === 1 ? 'question' : 'questions';
    $('poolNote').textContent = pool.length === 0
      ? 'No questions match that choice yet.'
      : n + ' ' + word + ' from a pool of ' + pool.length + ' · ' +
        (state.mode === 'practice' ? 'marked as you go' : 'marked at the end');
    $('startBtn').disabled = pool.length === 0;
  }

  function bestKey() { return 'thanawiya-lab:best:' + state.subject + ':' + state.mode; }

  function showBest() {
    var raw = null;
    try { raw = window.localStorage.getItem(bestKey()); } catch (e) { raw = null; }
    if (!raw) { $('bestLine').textContent = ''; return; }
    var b = JSON.parse(raw);
    $('bestLine').textContent = 'Your best in this mode: ' + b.percent + '% (' + b.score + ' of ' + b.total + ')';
  }

  function saveBest(score, total) {
    var percent = Math.round((score / total) * 100);
    var key = bestKey();
    var prev = null;
    try { prev = window.localStorage.getItem(key); } catch (e) { prev = null; }
    if (!prev || JSON.parse(prev).percent < percent) {
      try {
        window.localStorage.setItem(key, JSON.stringify({
          percent: percent, score: score, total: total, at: new Date().toISOString()
        }));
      } catch (e) { /* storage can be off; the session still works */ }
    }
  }

  /* --------------------------------------------------------------- start */

  function startSession() {
    var pool = poolFor(state.subject, state.topic);
    if (!pool.length) return;

    var picked = shuffle(pool);
    if (state.length !== 'all') picked = picked.slice(0, Number(state.length));

    state.pool = picked;
    state.idx = 0;
    state.answers = [];
    state.picked = null;
    state.phase = 'answering';
    state.wrongOnly = false;

    $('setupPanel').hidden = true;
    $('resultsSection').hidden = true;
    $('quizSection').hidden = false;
    window.scrollTo({ top: $('quizSection').offsetTop - 90, behavior: 'smooth' });

    if (state.mode === 'exam') {
      state.secondsLeft = picked.length * 90;
      $('qTimer').hidden = false;
      startTimer();
    } else {
      $('qTimer').hidden = true;
      stopTimer();
    }

    renderQuestion();
  }

  function startTimer() {
    stopTimer();
    paintTimer();
    state.timerId = window.setInterval(function () {
      state.secondsLeft -= 1;
      paintTimer();
      if (state.secondsLeft <= 0) {
        stopTimer();
        finish(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) { window.clearInterval(state.timerId); state.timerId = null; }
  }

  function paintTimer() {
    var s = Math.max(0, state.secondsLeft);
    $('qTimer').textContent = Math.floor(s / 60) + ':' + pad(s % 60);
    $('qTimer').classList.toggle('is-low', s <= 60);
  }

  /* ------------------------------------------------------------ question */

  function current() { return state.pool[state.idx]; }

  function renderQuestion() {
    var q = current();
    state.picked = null;
    state.phase = 'answering';

    $('qSubject').textContent = subjectLabel(q.subject);
    $('qSubject').className = 'pill ' + (q.subject === 'chemistry' ? 'pill-chem' : 'pill-physics');
    $('qTopic').textContent = q.topic;
    $('qLevel').textContent = 'Level ' + q.level;
    $('qCounter').textContent = 'Question ' + (state.idx + 1) + ' of ' + state.pool.length;
    $('progressBar').style.width = ((state.idx) / state.pool.length * 100) + '%';
    $('qText').textContent = q.q;

    var list = $('optionsList');
    list.innerHTML = '';
    q.options.forEach(function (text, i) {
      var li = document.createElement('li');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'opt';
      btn.setAttribute('data-index', String(i));
      btn.innerHTML = '<span class="opt-key">' + (i + 1) + '</span>' + text;
      btn.addEventListener('click', function () { pickOption(i); });
      li.appendChild(btn);
      list.appendChild(li);
    });

    $('solutionBox').hidden = true;
    $('nextBtn').textContent = 'Check answer';
    $('nextBtn').disabled = true;
  }

  function pickOption(i) {
    if (state.phase !== 'answering') return;
    state.picked = i;
    var opts = $('optionsList').querySelectorAll('.opt');
    for (var k = 0; k < opts.length; k++) {
      opts[k].classList.toggle('is-picked', k === i);
    }
    $('nextBtn').disabled = false;
  }

  function checkAnswer() {
    var q = current();
    if (state.picked === null) return;

    state.phase = 'checked';
    var correct = state.picked === q.answer;

    state.answers.push({
      qid: q.id,
      picked: state.picked,
      correct: correct
    });

    var opts = $('optionsList').querySelectorAll('.opt');
    for (var k = 0; k < opts.length; k++) {
      opts[k].disabled = true;
      opts[k].classList.remove('is-picked');
      if (k === q.answer) opts[k].classList.add('is-right');
      else if (k === state.picked) opts[k].classList.add('is-wrong');
    }

    var verdict = $('solutionVerdict');
    verdict.className = 'solution-head ' + (correct ? 'is-right' : 'is-wrong');
    verdict.textContent = correct
      ? 'Correct.'
      : 'Not quite. The answer is ' + q.options[q.answer] + '.';

    var steps = $('solutionSteps');
    steps.innerHTML = '';
    q.solution.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      steps.appendChild(li);
    });
    $('solutionBox').hidden = false;

    $('nextBtn').textContent = state.idx === state.pool.length - 1 ? 'See results' : 'Next question';
    $('progressBar').style.width = ((state.idx + 1) / state.pool.length * 100) + '%';
  }

  function nextQuestion() {
    if (state.phase === 'answering') { checkAnswer(); return; }
    if (state.phase !== 'checked') return;

    if (state.idx === state.pool.length - 1) { finish(false); return; }
    state.idx += 1;
    renderQuestion();
    window.scrollTo({ top: $('quizSection').offsetTop - 90, behavior: 'smooth' });
  }

  /* ------------------------------------------------------------- results */

  function finish(timedOut) {
    stopTimer();
    state.phase = 'done';

    var total = state.pool.length;
    var answered = state.answers.length;
    var score = state.answers.filter(function (a) { return a.correct; }).length;
    var percent = total ? Math.round((score / total) * 100) : 0;

    $('quizSection').hidden = true;
    $('resultsSection').hidden = false;

    var ring = $('scoreRing');
    var deg = Math.round((percent / 100) * 360);
    var colour = percent >= 70 ? 'var(--good)' : percent >= 40 ? 'var(--amber)' : 'var(--bad)';
    ring.style.background = 'conic-gradient(' + colour + ' ' + deg + 'deg, var(--line-soft) ' + deg + 'deg)';
    $('scorePercent').textContent = percent + '%';

    var title = timedOut ? 'Time is up' : 'Session finished';
    $('resultsTitle').textContent = title;
    $('resultsLine').textContent = score + ' of ' + total + ' correct' +
      (answered < total ? ' · ' + (total - answered) + ' left unanswered' : '') +
      ' · ' + (state.mode === 'practice' ? 'practice mode' : 'exam mode');

    saveBest(score, total);
    renderBreakdown();
    renderReview();
    window.scrollTo({ top: $('resultsSection').offsetTop - 90, behavior: 'smooth' });
  }

  function renderBreakdown() {
    var byTopic = {};
    state.pool.forEach(function (q, i) {
      var a = state.answers[i];
      if (!byTopic[q.topic]) byTopic[q.topic] = { right: 0, total: 0 };
      byTopic[q.topic].total += 1;
      if (a && a.correct) byTopic[q.topic].right += 1;
    });

    var box = $('breakdown');
    box.innerHTML = '';
    Object.keys(byTopic).sort().forEach(function (topic) {
      var d = byTopic[topic];
      var pct = Math.round((d.right / d.total) * 100);
      var row = document.createElement('div');
      row.className = 'breakdown-row';
      row.innerHTML =
        '<h4>' + topic + '</h4>' +
        '<div class="bar"><span style="width:' + pct + '%"></span></div>' +
        '<small>' + d.right + ' of ' + d.total + ' right</small>';
      box.appendChild(row);
    });
  }

  function renderReview() {
    var list = $('reviewList');
    list.innerHTML = '';
    var shown = 0;

    state.pool.forEach(function (q, i) {
      var a = state.answers[i];
      var right = !!(a && a.correct);
      if (state.wrongOnly && right) return;
      shown += 1;

      var item = document.createElement('article');
      item.className = 'review-item ' + (a ? (right ? 'is-right' : 'is-wrong') : 'is-skipped');

      var pickedText = a ? q.options[a.picked] : 'Not answered';
      var steps = q.solution.map(function (s) { return '<li>' + s + '</li>'; }).join('');

      item.innerHTML =
        '<div class="review-top">' +
          '<span>' + subjectLabel(q.subject) + ' · ' + q.topic + '</span>' +
          '<span>Question ' + (i + 1) + '</span>' +
        '</div>' +
        '<p class="review-q">' + q.q + '</p>' +
        '<div class="review-answers">' +
          '<span class="' + (a ? (right ? 'right' : 'wrong') : '') + '">Your answer: <strong>' + pickedText + '</strong></span>' +
          '<span class="right">Correct: <strong>' + q.options[q.answer] + '</strong></span>' +
        '</div>' +
        '<div class="review-solution"><strong>Solution</strong><ol>' + steps + '</ol></div>';

      list.appendChild(item);
    });

    if (!shown) {
      list.innerHTML = '<p class="pool-note">Nothing here — every question in this session was correct.</p>';
    }
  }

  /* ---------------------------------------------------------------- topics */

  function buildTopicGrid() {
    var grid = $('topicGrid');
    var map = {};
    QUESTIONS.forEach(function (q) {
      var key = q.subject + '|' + q.topic;
      if (!map[key]) map[key] = { subject: q.subject, topic: q.topic, n: 0, levels: [] };
      map[key].n += 1;
      if (map[key].levels.indexOf(q.level) === -1) map[key].levels.push(q.level);
    });

    Object.keys(map).sort().forEach(function (key) {
      var d = map[key];
      var card = document.createElement('article');
      card.className = 'topic-card';
      card.innerHTML =
        '<span class="tag ' + (d.subject === 'chemistry' ? 'tag-chem' : 'tag-physics') + '">' +
          subjectLabel(d.subject) + '</span>' +
        '<h3>' + d.topic + '</h3>' +
        '<p>' + d.n + (d.n === 1 ? ' question' : ' questions') +
          ' · level ' + d.levels.sort().join(' and ') + ' · worked solutions</p>';
      grid.appendChild(card);
    });

    $('statQuestions').textContent = String(QUESTIONS.length);
    var topicCount = Object.keys(map).length;
    $('statTopics').textContent = String(topicCount);
  }

  /* ---------------------------------------------------------------- wiring */

  function wireChoices(groupId, key, after) {
    var group = $(groupId);
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('.choice');
      if (!btn) return;
      var children = group.querySelectorAll('.choice');
      for (var i = 0; i < children.length; i++) children[i].classList.remove('is-on');
      btn.classList.add('is-on');
      state[key] = btn.getAttribute('data-' + key);
      if (after) after();
    });
  }

  function init() {
    buildTopicGrid();
    fillTopics();
    updatePoolNote();
    showBest();

    wireChoices('subjectChoice', 'subject', function () {
      fillTopics();
      updatePoolNote();
      showBest();
    });
    wireChoices('modeChoice', 'mode', function () { updatePoolNote(); showBest(); });
    wireChoices('lengthChoice', 'length', updatePoolNote);

    $('topicSelect').addEventListener('change', function () {
      state.topic = this.value;
      updatePoolNote();
    });

    $('startBtn').addEventListener('click', startSession);
    $('nextBtn').addEventListener('click', nextQuestion);
    $('quitBtn').addEventListener('click', function () { finish(false); });

    $('againBtn').addEventListener('click', function () {
      $('resultsSection').hidden = true;
      $('setupPanel').hidden = false;
      $('quizSection').hidden = true;
      showBest();
      window.scrollTo({ top: $('start').offsetTop - 90, behavior: 'smooth' });
    });

    $('wrongOnlyBtn').addEventListener('click', function () {
      state.wrongOnly = !state.wrongOnly;
      this.textContent = state.wrongOnly ? 'Show all questions' : 'Show only the ones I missed';
      renderReview();
    });

    document.addEventListener('keydown', function (e) {
      if ($('quizSection').hidden) return;
      if (e.key >= '1' && e.key <= '4') {
        var i = Number(e.key) - 1;
        if (i < current().options.length) pickOption(i);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        nextQuestion();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
