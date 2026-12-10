'use strict';

function mountExaminer(box, book, test, recording, timers, signal) {
  const part = Number(box.dataset.part);
  const article = box.closest('.section').querySelector('article');
  const questions = part === 2
    ? [article.querySelector('h2,p').textContent]
    : [...article.querySelectorAll('li,p')].map(el => el.textContent
      .replace(/\[([^\]]+?) — [^\]]+\]/g, '$1')
      .replace('in ... / where', 'where')).filter(text => text.includes('?'));
  const panel = document.createElement('section');
  panel.className = 'examiner';
  panel.setAttribute('aria-label', 'Voice practice');
  panel.innerHTML = '<h3>Speaking examiner</h3><p class="turn-status" role="status"></p><p class="turn-question"></p><span class="prep-clock" role="timer" hidden></span><div class="turn-actions"><button class="turn-main"></button><button class="turn-aloud" hidden>Practise without recording</button><button class="turn-end" hidden>End conversation</button></div>';
  box.prepend(panel);
  const primary = panel.querySelector('.turn-main');
  const aloud = panel.querySelector('.turn-aloud');
  const end = panel.querySelector('.turn-end');
  const status = panel.querySelector('.turn-status');
  const question = panel.querySelector('.turn-question');
  const clock = panel.querySelector('.prep-clock');
  const autoLabel = document.createElement('label');
  const auto = document.createElement('input');
  auto.type = 'checkbox';
  auto.checked = true;
  autoLabel.className = 'turn-auto';
  autoLabel.append(auto, ' Ask the next question after I pause for 4 seconds');
  if (part !== 2) panel.querySelector('.turn-actions').after(autoLabel);
  let cueList;
  if (part === 2) {
    const hints = [...article.querySelectorAll('li,p')].filter(el => el.tagName === 'LI' || /^and explain/i.test(el.textContent));
    cueList = document.createElement('ul');
    cueList.className = 'turn-hints';
    hints.forEach(el => {
      const item = document.createElement('li');
      item.textContent = el.textContent;
      cueList.append(item);
    });
    question.after(cueList);
  }
  const audio = document.createElement('audio');
  audio.preload = 'auto';
  panel.append(audio);
  let phase, index = 0, run = 0, stream, interval, beginCue = false;

  function display(next, message, action) {
    phase = next;
    status.textContent = message;
    primary.textContent = action || '';
    primary.hidden = !action;
    const active = !['idle','complete'].includes(next);
    end.hidden = !active;
    aloud.hidden = next !== 'permission';
    clock.hidden = next !== 'prepare';
    if (cueList) cueList.hidden = !['prompt','prepare','reply','blocked','unavailable'].includes(next);
    panel.dataset.phase = next;
    box.toggleAttribute('data-conversation', active);
  }

  function stop(complete = false) {
    run++;
    clearInterval(interval);
    audio.onended = audio.onerror = null;
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    timers.stop(audio);
    if (phase === 'reply') recording.stop();
    stream?.getTracks().forEach(track => track.stop());
    stream = null;
    question.textContent = '';
    display(complete ? 'complete' : 'idle', complete ? 'Part complete.' : 'Hear each prompt, then answer aloud.', complete ? 'Practise again' : 'Start conversation');
  }

  function answer() {
    clearInterval(interval);
    timers.stop(audio);
    const name = part === 2 ? 'Long turn' : 'Question ' + (index + 1);
    const last = index + 1 === questions.length;
    display('reply', stream ? 'Your turn · recording' : 'Your turn · practising aloud', last ? 'Finish part' : 'Finish answer');
    const token = run;
    if (stream) {
      stream.getAudioTracks().forEach(track => { track.enabled = true; });
      const copy = stream.clone();
      let voiced = 0, lastVoice = 0, sampleAt = performance.now();
      function onLevel(rms) {
        if (phase !== 'reply' || token !== run || part === 2) return;
        const now = performance.now();
        if (rms >= 0.015) {
          if (now - lastVoice > 1000 && voiced < 400) voiced = 0;
          voiced += Math.min(100, now - sampleAt);
          lastVoice = now;
        } else if (auto.checked && voiced >= 400 && now - lastVoice >= 4000) {
          finishAnswer();
        }
        sampleAt = now;
      }
      if (!recording.start(copy, name, onLevel)) {
        copy.getTracks().forEach(track => track.stop());
        stream.getTracks().forEach(track => track.stop());
        stream = null;
        status.textContent = 'Recording unavailable. You can still answer aloud.';
      }
    }
    if (!stream) timers.start(audio);
    if (part === 2) interval = setTimeout(() => { if (token === run && phase === 'reply') finishAnswer(); }, 120000);
  }

  function prepare() {
    display('prepare', 'Prepare your long turn. You can make notes below.', 'I’m ready');
    const deadline = Date.now() + 60000;
    timers.start(audio);
    function tick() {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      clock.textContent = mediaTime(left);
      if (!left) playPrompt(true);
    }
    tick();
    interval = setInterval(tick, 250);
  }

  function afterQuestion() {
    if (part === 2 && !beginCue) prepare();
    else answer();
  }

  function playPrompt(begin = false) {
    clearInterval(interval);
    beginCue = begin;
    const token = run;
    const key = begin ? 'begin' : [book,test,part,index+1].join('-');
    const label = part === 2 ? 'Long turn' : 'Question ' + (index + 1) + ' of ' + questions.length;
    display('prompt', 'Examiner · ' + label, '');
    question.textContent = questions[index];
    audio.onended = () => { if (phase === 'prompt' && token === run) afterQuestion(); };
    function failed(blocked) {
      if (phase !== 'prompt' || token !== run) return;
      timers.stop(audio);
      display(blocked ? 'blocked' : 'unavailable', blocked ? 'Press play to hear the examiner.' : 'Audio unavailable. Read the prompt above.', blocked ? 'Play prompt' : 'Continue');
    }
    audio.onerror = () => failed(false);
    audio.src = 'practice/examiner-audio/' + key + '.m4a';
    audio.play().catch(error => failed(error.name === 'NotAllowedError'));
  }

  async function finishAnswer() {
    clearInterval(interval);
    // Wait for the recorder to publish the clip before opening another turn.
    const token = run;
    display('saving', 'Finishing your answer…', '');
    const finished = recording.stop();
    stream?.getAudioTracks().forEach(track => { track.enabled = false; });
    timers.stop(audio);
    await finished;
    if (token !== run) return;
    if (++index === questions.length) stop(true);
    else playPrompt();
  }

  async function start() {
    const token = ++run;
    index = 0;
    box.querySelectorAll('.recorded-clip audio').forEach(player => player.pause());
    display('request', 'Allow microphone access to record your replies.', '');
    try {
      if (!window.MediaRecorder) throw Error('Recording unavailable');
      const mic = await navigator.mediaDevices.getUserMedia({audio:true});
      if (token !== run) { mic.getTracks().forEach(track => track.stop()); return; }
      stream = mic;
      stream.getAudioTracks().forEach(track => { track.enabled = false; });
      playPrompt();
    } catch {
      if (token === run) display('permission', 'Microphone unavailable. Check your browser permission or answer aloud.', 'Try microphone again');
    }
  }

  audio.addEventListener('playing', () => { if (phase === 'prompt') timers.start(audio); });
  audio.addEventListener('waiting', () => timers.stop(audio));
  primary.onclick = () => {
    if (phase === 'reply') finishAnswer();
    else if (phase === 'prepare') playPrompt(true);
    else if (phase === 'blocked') playPrompt(beginCue);
    else if (phase === 'unavailable') afterQuestion();
    else start();
  };
  end.onclick = () => stop();
  aloud.onclick = () => playPrompt();
  box.addEventListener('play', event => {
    if (event.target !== audio && box.hasAttribute('data-conversation')) event.target.pause?.();
  }, true);
  const leave = () => { if (phase !== 'idle' && phase !== 'complete') stop(); };
  box.addEventListener('restart-part', () => stop());
  box.addEventListener('leave-part', leave);
  window.addEventListener('pagehide', leave, {signal});
  signal.addEventListener('abort', leave, {once:true});
  stop();
  return {manualBusy(busy) { primary.disabled = busy; }};
}
