'use strict';

function mountPractice(host, root, book, test, skill, data, initialPart) {
  const life = new AbortController();
  let closed = false;
  function askConfirm(message, okLabel, danger) {
    return new Promise(resolve => {
      const dialog = document.createElement('dialog');
      dialog.className = 'confirm-dialog';
      const text = document.createElement('p');
      text.textContent = message;
      const actions = document.createElement('div');
      actions.className = 'confirm-actions';
      const cancel = document.createElement('button');
      cancel.type = 'button'; cancel.textContent = 'Cancel';
      const ok = document.createElement('button');
      ok.type = 'button'; ok.textContent = okLabel;
      ok.className = danger ? 'confirm-danger' : 'confirm-ok';
      actions.append(cancel, ok);
      dialog.append(text, actions);
      let answer = false;
      cancel.onclick = () => dialog.close();
      ok.onclick = () => { answer = true; dialog.close(); };
      dialog.addEventListener('close', () => { dialog.remove(); resolve(answer); });
      root.append(dialog);
      dialog.showModal();
      cancel.focus();
    });
  }
  const draftKey = id(book,test,skill,'draft');
  const single=data.standaloneTask;
  const testName = single?'Custom - '+data.title.replaceAll('/','-'):'Cambridge '+book+' - Test '+test;
  const partType = partLabels[skill].toLowerCase();
  const tabs=single?'':data.parts.map((_,i)=>`<button type="button" data-tab="${i+1}" aria-controls="part${i+1}">${partLabels[skill]} ${i+1}</button>`).join('');
  const nav=single?'':skills.map(s=>`<a href="${url(book,test,s)}" ${s===skill?'aria-current="page"':''}>${s}</a>`).join('');
  const timerControls=skill==='Speaking'
    ? '<span id="timer-status" role="status">Starts with audio</span><button id="reset-timer" hidden>Reset timer</button>'
    : '<button id="timer">Start timer</button>';
  const clockMarkup=skill==='Listening'?'':`<div class="clock"><span id="clock" aria-label="Time remaining"></span>${timerControls}</div>`;
  host.dataset.skill=skill;
  root.innerHTML=`<link rel="stylesheet" href="practice/practice.css?v=dialog1">
    <main><div class="toolbar"><h1>${skill}</h1><nav aria-label="Test sections">${nav}</nav>${clockMarkup}</div>
    <div class="parts" aria-label="${skill} parts">${tabs}</div>${data.tracks || ''}${data.parts.join('')}</main>
    <footer><span id="save-state" role="status"></span><button id="submit-part"></button><span id="result-notice" role="status"></span><button id="download">${objective(skill)?'Download marked answers':skill==='Speaking'?'Download all speaking answers (.zip)':'Download answers'}</button></footer>`;
  if(single){
    root.querySelector('.toolbar nav').remove();
    root.querySelector('.toolbar').style.gridTemplateColumns='1fr auto';
    root.querySelector('.parts').hidden=true;
  }
  const responseNotice=root.getElementById('result-notice');
  if (objective(skill)) root.querySelector('footer').append(link('Review answer sheet',answerSheetUrl(book,test,skill)+'&attempt=browser','sheet-review-link'));
  const savePart=root.getElementById('submit-part');
  savePart.textContent=(objective(skill)?'Mark this ':'Save this ')+partType;
  const storageKey = 'cambridge-academic-' + book + '-test-' + test + '-v1-' + skill;
  const sections = [...root.querySelectorAll('.section')];
  const fields = [...root.querySelectorAll('[name]')].filter(el => el.matches('input,textarea,select'));
  const names = [...new Set(fields.map(el => el.name))];
  const statusText = root.getElementById('save-state');
  const clock = root.getElementById('clock');
  const timer = root.getElementById('timer');
  const timerStatus = root.getElementById('timer-status');
  const resetTimer = root.getElementById('reset-timer');
  const duration = data.minutes * 60;
  let state = { answers: {}, tab: 1, remaining: duration, deadline: 0 };
  let storageAvailable = true;
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && stored.answers && typeof stored.answers === 'object') Object.assign(state, stored);
  } catch { storageAvailable = false; }

  function persist() {
    if (closed) return;
    if ((read(draftKey)?.attemptStartedAt || 0) > (state.attemptStartedAt || 0)) {
      responseNotice.textContent='This attempt was restarted. Reload to continue.';
      return;
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      storageAvailable = true;
    } catch { storageAvailable = false; }
    updateStatus();
    if (!write(draftKey,structuredClone(state))) {storageAvailable=false; updateStatus();}
  }

  function updateStatus() {
    let message = storageAvailable ? 'Saved in this browser' : 'Browser storage unavailable · download your answers';
    if (skill === 'Reading' || skill === 'Listening') {
      const count = Object.values(state.answers).reduce((sum, val) => sum + (Array.isArray(val) ? val.length : Number(Boolean(val.trim()))), 0);
      message += ' · ' + count + ' / 40 answered';
    }
    statusText.textContent = message;
  }

  function updateCounts() {
    if (skill === 'Reading' || skill === 'Listening') {
      root.querySelectorAll('[data-tab]').forEach((button,index) => {
        const controls = [...sections[index].querySelectorAll('input,select')];
        const grouped = new Set(controls.map(el => el.name));
        let total = 0, answered = 0;
        for (const name of grouped) {
          const pair = name.includes('-');
          total += pair ? 2 : 1;
          const value = state.answers[name];
          answered += pair ? (Array.isArray(value) ? value.length : 0) : Number(Boolean(value?.trim()));
        }
        let count = button.querySelector('small');
        if (!count) { count = document.createElement('small'); button.append(' ',count); }
        count.textContent = answered + '/' + total;
        count.setAttribute('aria-label',answered+' of '+total+' answered');
      });
    }
    root.querySelectorAll('.count').forEach(el => {
      const words = root.getElementById(el.dataset.for).value.trim();
      const count = words ? words.split(/\s+/u).length : 0;
      el.textContent = count + (count === 1 ? ' word' : ' words');
    });
    root.querySelectorAll('[data-pair]').forEach(group => {
      const full = group.querySelectorAll(':checked').length >= 2;
      group.querySelectorAll('input').forEach(el => { el.disabled = full && !el.checked; });
    });
  }

  function clearCorrection(panel,name) {
    const note=panel.querySelector('#feedback-'+name);
    if (!note) return;
    for (const field of panel.querySelectorAll('[name="'+name+'"]')) {
      const ids=(field.getAttribute('aria-describedby') || '').split(' ').filter(id=>id && id!==note.id);
      if (ids.length) field.setAttribute('aria-describedby',ids.join(' '));
      else field.removeAttribute('aria-describedby');
      field.classList.remove('missed-answer');
    }
    note.remove();
  }

  function showCorrections(n) {
    if (!objective(skill)) return;
    const panel=sections[n-1];
    for (const note of panel.querySelectorAll('.answer-correction')) clearCorrection(panel,note.dataset.field);
    const saved=report(book,test,skill,n);
    if (!saved?.review || saved.status==='Skipped') return;
    for (const q of saved.review) {
      if (q.points>=answeredSlots(q)) continue;
      const name='q'+String(q.question).replace('–','-');
      const inputs=[...panel.querySelectorAll('[name="'+name+'"]')];
      if (!inputs.length) continue;
      const value=state.answers[name];
      const current=Array.isArray(value)?value.join(', '):value;
      if (normalize(current)!==normalize(q.response)) continue;
      const first=inputs[0], choice=first.type==='radio' || first.type==='checkbox';
      const note=node('span',undefined,'answer-correction');
      note.id='feedback-'+name; note.dataset.field=name;
      const status=q.points?'Partly correct ('+q.points+'/'+q.max+')':'Incorrect';
      note.append(node('strong',status),q.key?' · Correct '+(q.max===1?'answer: ':'answers: ')+q.key:' · 1 choice unanswered');
      if (choice && first.closest('fieldset')) first.closest('fieldset').append(note);
      else (first.closest('label') || first).after(note);
      for (const field of inputs) {
        field.setAttribute('aria-describedby',[field.getAttribute('aria-describedby'),note.id].filter(Boolean).join(' '));
        if (!choice || (field.checked && !q.key.split(', ').some(v=>normalize(v)===normalize(field.value)))) {
          field.classList.add('missed-answer');
        }
      }
    }
  }

  function restoreFields() {
    for (const el of fields) {
      const value = state.answers[el.name];
      if (el.type === 'checkbox') el.checked = Array.isArray(value) && value.includes(el.value);
      else if (el.type === 'radio') el.checked = value === el.value;
      else el.value = value || '';
    }
  }
  restoreFields();
  for (const el of fields) {
    el.addEventListener('input', () => {
      if (el.type === 'checkbox') {
        state.answers[el.name] = fields.filter(item => item.name === el.name && item.checked).map(item => item.value);
      } else {
        state.answers[el.name] = el.value;
      }
      if (objective(skill)) clearCorrection(el.closest('.section'),el.name);
      state.editedAt = Date.now();
      updateCounts();
      persist();
    });
  }

  if(skill==='Writing') {
    const items=reviewsForTest(book,test);
    sections.forEach((section,index)=>appendTaskReviewButton(section.querySelector('.response'),items,single || index+1));
  }

  let activeRecorder = null;
  let readingTools;
  const flushListening=[];
  if (skill==='Listening') {
    for (const track of root.querySelectorAll('.listening-track')) {
      const audio=track.querySelector('audio');
      const key=id(book,test,skill,'playback',Number(track.dataset.track));
      let ready=false, lastSaved=0, lastWrite=0;
      function savePosition() {
        if (!ready || audio.readyState<1 || !Number.isFinite(audio.currentTime)) return;
        const seconds=audio.currentTime;
        if (seconds===lastSaved || (read(draftKey)?.attemptStartedAt || 0)>(state.attemptStartedAt || 0)) return;
        if (seconds>0) write(key,{seconds});
        else clearRecord(key);
        lastSaved=seconds;
        lastWrite=Date.now();
      }
      audio.addEventListener('loadstart',()=>{ready=false;},{signal:life.signal});
      audio.addEventListener('loadedmetadata',()=>{
        const seconds=read(key)?.seconds;
        if (Number.isFinite(seconds) && seconds>0) {
          audio.currentTime=Number.isFinite(audio.duration)?Math.min(seconds,audio.duration):seconds;
        }
        lastSaved=audio.currentTime;
        ready=true;
      },{signal:life.signal});
      for (const event of ['pause','seeked','ended']) audio.addEventListener(event,savePosition,{signal:life.signal});
      audio.addEventListener('timeupdate',()=>{
        if (Date.now()-lastWrite>=5000) savePosition();
      },{signal:life.signal});
      flushListening.push(savePosition);
    }
    const flush=()=>flushListening.forEach(save=>save());
    window.addEventListener('pagehide',flush,{signal:life.signal});
    document.addEventListener('visibilitychange',()=>{if (document.hidden) flush();},{signal:life.signal});
  }

  function showPart(n) {
    readingTools?.close();
    if (!sections[n-1]) n = 1;
    sections.forEach((section, i) => {
      section.hidden = i !== n-1;
      if (section.hidden) {
        section.querySelector('.recorder')?.dispatchEvent(new Event('leave-part'));
        section.querySelectorAll('audio').forEach(player => player.pause());
      }
    });
    root.querySelectorAll('[data-tab]').forEach(btn => btn.setAttribute('aria-pressed', String(Number(btn.dataset.tab) === n)));
    root.querySelectorAll('.listening-track').forEach(track => {
      track.hidden = Number(track.dataset.track) !== n;
      const audio = track.querySelector('audio');
      if (track.hidden) audio.pause();
      else if (host.dataset.ready) loadMedia(audio,life.signal);
    });
    state.tab = n;
    showCorrections(n);
    if (host.dataset.ready) sections[n-1].querySelectorAll('[data-src]').forEach(asset=>loadMedia(asset,life.signal));
  }
  root.querySelectorAll('[data-tab]').forEach(btn => btn.addEventListener('click', () => {
    if (Number(btn.dataset.tab) === state.tab) return;
    if (activeRecorder?.state === 'recording') activeRecorder.stop();
    showPart(Number(btn.dataset.tab));
    if (skill === 'Speaking') {
      panePicker.children[1].click();
      sections[state.tab-1].querySelector('.recorder').dispatchEvent(new Event('enter-part'));
    }
    changeAddress(url(book,test,skill,state.tab),true);
    persist();
  }));

  function secondsLeft() {
    return state.deadline ? Math.max(0, (state.deadline - Date.now()) / 1000) : state.remaining;
  }
  function tick() {
    if (!clock) return;
    const seconds = Math.ceil(secondsLeft());
    clock.textContent = String(Math.floor(seconds / 60)).padStart(2,'0') + ':' + String(seconds % 60).padStart(2,'0');
    if (!seconds && state.deadline) {
      state.deadline = 0;
      state.remaining = 0;
      delete state.mediaTimer;
      persist();
    }
    if (timerStatus) {
      const label = state.deadline ? 'Running' : seconds === 0 ? 'Time up' : state.remaining === duration ? 'Starts with audio' : 'Paused';
      if (timerStatus.textContent !== label) timerStatus.textContent = label;
      resetTimer.hidden = seconds > 0;
      return;
    }
    timer.textContent = state.deadline ? 'Pause timer' : seconds === 0 ? 'Restart timer' : seconds === duration ? 'Start timer' : 'Resume timer';
  }
  const speakingMedia = new Set();
  function startSpeakingTimer(source) {
    if (speakingMedia.has(source)) return;
    speakingMedia.add(source);
    if (secondsLeft() <= 0) return;
    state.mediaTimer = true;
    if (!state.deadline) state.deadline = Date.now() + state.remaining * 1000;
    saveTimer();
  }
  function stopSpeakingTimer(source) {
    if (closed) return;
    if (speakingMedia.delete(source) && !speakingMedia.size && state.mediaTimer) {
      pauseTimer();
      saveTimer();
    }
  }
  function pauseTimer() {
    state.remaining = secondsLeft();
    state.deadline = 0;
    delete state.mediaTimer;
  }
  function saveTimer() {
    state.editedAt = Date.now();
    tick();
    persist();
  }
  timer?.addEventListener('click', () => {
    if (state.deadline) pauseTimer();
    else {
      state.deadline = Date.now() + (state.remaining || duration) * 1000;
      if (speakingMedia.size) state.mediaTimer = true;
    }
    saveTimer();
  });
  if (skill === 'Speaking') {
    resetTimer?.addEventListener('click', () => {
      state.remaining = duration;
      if (speakingMedia.size) {
        state.deadline = Date.now() + duration * 1000;
        state.mediaTimer = true;
      }
      saveTimer();
    });
    window.addEventListener('pagehide', () => {
      if (activeRecorder?.state === 'recording') activeRecorder.stop();
      if (state.mediaTimer) {
        pauseTimer();
        saveTimer();
      }
    },{signal:life.signal});
  }
  const clockInterval = clock ? setInterval(tick, 500) : null;

  const recordingScope = n => book+'-'+test+'/'+n;
  const clipLists = [];
  const downloadAnswers = root.getElementById('download');
  downloadAnswers.addEventListener('click', async () => {
    let sheet;
    if (objective(skill)) {
      sheet=markedAnswerSheet(book,test,skill,state.answers);
    } else {
      const lines=[testName+' · '+skill,''];
      if(single)lines.push(data.prompt,'');
      for (const name of names) {
        const title=name.replace(/^task/,'Writing task ').replace(/^notes/,'Speaking notes, part ');
        lines.push(title,state.answers[name] || '(blank)','');
      }
      sheet=lines.join('\n');
    }
    let blob = new Blob([sheet], {type:'text/plain;charset=utf-8'});
    let extension = 'txt';
    if (skill === 'Speaking') {
      if (activeRecorder?.state === 'recording') {
        responseNotice.textContent = 'Stop recording to include your current reply in the download.';
        return;
      }
      downloadAnswers.disabled = true;
      responseNotice.textContent = 'Preparing speaking download…';
      try {
        const files = [{path:'Speaking notes.txt',blob}];
        const counts = [];
        let storageUnavailable = false;
        for (const [i,list] of clipLists.entries()) {
          const {takes,fromPage} = await list();
          storageUnavailable ||= fromPage;
          counts.push(takes.length);
          const paths = new Set();
          for (const take of takes) {
            const name = (take.label ? take.label+' - ' : '')+'Take '+take.number+(take.partial?' (recovered)':'');
            const ext = speakingAudioExtension(take.blob.type || take.mime);
            let path = 'Part '+(i+1)+'/'+name+'.'+ext;
            for (let n=2;paths.has(path);n++) path = 'Part '+(i+1)+'/'+name+' ('+n+').'+ext;
            paths.add(path);
            files.push({path,blob:take.blob});
          }
        }
        blob = await speakingZip(files);
        extension = 'zip';
        responseNotice.textContent = 'Recordings included · '+counts.map((n,i)=>'Part '+(i+1)+': '+n).join(' · ')+
          (storageUnavailable ? '. Browser storage unavailable. Included the replies loaded on this page.' : '');
      } catch (error) {
        responseNotice.textContent = 'Could not prepare the speaking download. '+(error.message || 'Please try again.');
        return;
      } finally { downloadAnswers.disabled = false; }
    }
    if (closed) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = testName + ' - ' + skill + '.' + extension;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  });

  for (const box of root.querySelectorAll('.recorder')) {
    const btn = box.querySelector('.record');
    box.closest('.response').prepend(box);
    const note = box.querySelector('.rec-status');
    const clips = box.querySelector('.clips');
    const scope = recordingScope(box.dataset.part);
    let takeNumber = 0, generation = 0, currentRecorder, takeFinished;
    let restoring = true;
    const visibleTakes = new Map();
    const elapsed = document.createElement('span');
    elapsed.className = 'rec-elapsed';
    elapsed.setAttribute('role', 'timer');
    elapsed.setAttribute('aria-label', 'Recording duration');
    elapsed.hidden = true;
    btn.after(elapsed);
    function discardClip(clip) {
      visibleTakes.delete(clip.dataset.take);
      const player = clip.querySelector('audio');
      player.pause();
      stopSpeakingTimer(player);
      player.removeAttribute('src');
      player.load();
      URL.revokeObjectURL(player.dataset.src);
      clip.remove();
    }
    box.addEventListener('restart-part', () => {
      generation++;
      if (currentRecorder?.state === 'recording') currentRecorder.stop();
      clips.querySelectorAll('.recorded-clip').forEach(discardClip);
      takeNumber = 0;
      delete box.dataset.recording;
      elapsed.hidden = true;
      note.textContent = '';
      btn.textContent = 'Record response';
      btn.disabled = false;
    });

    function renderClip(take, blob, saved = true) {
      const url = URL.createObjectURL(blob);
      const mimeType = blob.type || take.mime;
      const existing = [...clips.children].find(el => el.dataset.take === take.id);
      if (existing) discardClip(existing);
      visibleTakes.set(take.id,{id:take.id,label:take.label,number:take.number,created:take.created,mime:take.mime,partial:take.partial,blob,saved});
      const player = document.createElement('audio');
      player.addEventListener('playing', () => startSpeakingTimer(player));
      for (const event of ['pause','ended','waiting','emptied','error']) {
        player.addEventListener(event, () => stopSpeakingTimer(player));
      }
      player.dataset.src = url;
      player.dataset.seconds = take.seconds;
      player.setAttribute('aria-label','Speaking part '+box.dataset.part+' recording');

      const clip = document.createElement('div');
      clip.className = 'recorded-clip';
      clip.dataset.take = take.id;
      const title = document.createElement('strong');
      title.textContent = (take.label ? take.label + ' · ' : '') + 'Take ' + take.number;
      const actions = document.createElement('div');
      actions.className = 'clip-actions';
      const download = document.createElement('button');
      download.type = 'button';
      download.textContent = 'Download';
      download.setAttribute('aria-label', 'Download ' + title.textContent);
      download.onclick = () => {
        const link = document.createElement('a');
        link.href = url;
        const extension = speakingAudioExtension(mimeType);
        link.download = testName + ' - Speaking Part ' + box.dataset.part + ' - ' + title.textContent + '.' + extension;
        link.click();
      };
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + title.textContent);
      remove.onclick = async () => {
        if (!await askConfirm('Remove ' + title.textContent + ' from Speaking Part ' + box.dataset.part + '?', 'Remove', true)) return;
        try { await speakingRecordings.remove(scope,take.id); }
        catch {
          if (saved) { note.textContent = 'Could not remove this saved reply. Please try again.'; return; }
        }
        discardClip(clip);
        if (!box.dataset.recording) {
          const last = clips.querySelector('.recorded-clip:last-child audio');
          elapsed.hidden = !last;
          if (last) elapsed.textContent = mediaTime(Number(last.dataset.seconds));
          btn.textContent = last ? 'Record again' : 'Record response';
          note.textContent = 'Recording removed.';
        }
        btn.focus();
      };
      actions.append(download,remove);
      clip.append(title,player,actions);
      if (take.partial) clip.append(node('small','Recovered from an interrupted recording.'));
      if (!saved) clip.append(node('small','Browser storage unavailable. Download this reply to keep it.'));
      clips.append(clip);
      loadMedia(player,life.signal);
      takeNumber = Math.max(takeNumber,take.number);
    }

    async function restoreClips() {
      const version = generation;
      try {
        const takes = await speakingRecordings.load(scope);
        if (closed || generation !== version) return;
        for (const take of takes) renderClip(take,take.blob);
        if (takes.length) {
          elapsed.hidden = false;
          elapsed.textContent = mediaTime(takes.at(-1).seconds);
          btn.textContent = 'Record again';
          note.textContent = 'Recordings saved in this browser.';
        }
      } catch {
        note.textContent = 'Browser storage unavailable. Download your replies to keep them.';
      } finally {
        restoring = false;
        if (!closed && generation === version) { btn.disabled = false; examiner.manualBusy(false); }
      }
    }

    window.addEventListener('speaking-reply-saved', e => {
      if (e.detail.take.scope === scope) renderClip(e.detail.take,e.detail.blob);
    },{signal:life.signal});
    function startRecording(stream, label) {
      const takeGeneration = generation;
      let recorder;
      try {
        recorder = new MediaRecorder(stream);
        const buffers = [];
        const take = {scope,id:crypto.randomUUID(),number:++takeNumber,label:label || '',created:Date.now(),mime:recorder.mimeType};
        let opened;
        let settle;
        takeFinished = new Promise(resolve => { settle = resolve; });
        let started, refresh;
        function updateElapsed() {
          const seconds = (performance.now() - started) / 1000;
          elapsed.textContent = mediaTime(seconds);
          return seconds;
        }
        recorder.ondataavailable = async event => {
          if (!event.data.size || takeGeneration !== generation) return;
          const piece = buffers.push(event.data);
          const seconds = (performance.now() - started) / 1000;
          if (await opened && takeGeneration === generation) {
            try { await speakingRecordings.checkpoint(take,piece,event.data,seconds); }
            catch { if (!closed) note.textContent = 'Checkpoint unavailable. Finish and download this reply.'; }
          }
        };
        recorder.onstop = async () => {
          try {
            clearInterval(refresh);
            stopSpeakingTimer(recorder);
            if (activeRecorder === recorder) activeRecorder = null;
            stream.getTracks().forEach(track => track.stop());
            if (takeGeneration !== generation) return;
            if (!closed) { btn.disabled = true; note.textContent = 'Saving reply…'; }
            const mimeType = buffers[0]?.type || recorder.mimeType;
            const seconds = (performance.now() - started) / 1000;
            const blob = new Blob(buffers,{type:mimeType});
            let saved = false;
            if (blob.size && await opened && takeGeneration === generation) {
              try {
                saved = await speakingRecordings.finish(take,blob,seconds);
              } catch { /* Keep the in-memory take available for download. */ }
            }
            if (takeGeneration !== generation) return;
            const finishedTake = {...take,seconds};
            if (closed) {
              if (saved) window.dispatchEvent(new CustomEvent('speaking-reply-saved',{detail:{take:finishedTake,blob}}));
              return;
            }
            examiner.manualBusy(false);
            btn.disabled = false;
            delete box.dataset.recording;
            if (!blob.size) { note.textContent = 'No audio was captured. Please record again.'; return; }
            renderClip(finishedTake,blob,saved);
            elapsed.textContent = mediaTime(seconds);
            btn.textContent = 'Record again';
            note.textContent = saved ? 'Saved in this browser.' : 'Download this reply before leaving.';
          } finally { settle(); }
        };
        recorder.start(1000);
        opened = speakingRecordings.start(take).then(() => true, () => false);
        started = performance.now();
        updateElapsed();
        elapsed.hidden = false;
        refresh = setInterval(updateElapsed, 200);
        currentRecorder = activeRecorder = recorder;
        startSpeakingTimer(recorder);
        btn.textContent = 'Stop recording';
        note.textContent = 'Recording…';
        box.dataset.recording = 'true';
        window.showMicrophoneSignal?.(box.querySelector('.mic-signal'), recorder);
        return true;
      } catch {
        if (takeGeneration === generation) note.textContent = 'Microphone unavailable. Check browser permission or record on your phone.';
        return false;
      }
    }

    function stopRecording() {
      const recorder = currentRecorder;
      if (recorder?.state === 'recording') recorder.stop();
      return takeFinished;
    }
    const examiner = mountExaminer(box,book,test,{start:startRecording,stop:stopRecording},
      {start:startSpeakingTimer,stop:stopSpeakingTimer},{
        read: () => state.speakingTurns?.[box.dataset.part] || 0,
        save(next) {
          state.speakingTurns = {...state.speakingTurns,[box.dataset.part]:next};
          state.editedAt = Date.now();
          persist();
        }
      },life.signal);
    btn.disabled = true;
    examiner.manualBusy(true);
    const restored = restoreClips();
    clipLists.push(async () => {
      // A stopped recorder can still be writing its final chunk.
      const finishing = currentRecorder?.state === 'inactive' ? takeFinished : undefined;
      await Promise.all([restored,finishing]);
      try {
        const saved = await speakingRecordings.load(scope);
        const takes = new Map(saved.map(take => [take.id,take]));
        for (const take of visibleTakes.values()) if (!take.saved) takes.set(take.id,take);
        return {takes:[...takes.values()].sort((a,b)=>a.created-b.created),fromPage:false};
      } catch {
        return {takes:[...visibleTakes.values()],fromPage:true};
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && currentRecorder?.state === 'recording') currentRecorder.requestData();
    },{signal:life.signal});
    box.addEventListener('restart-part', () => examiner.manualBusy(false));
    btn.addEventListener('click', async () => {
      if (restoring) return;
      if (activeRecorder?.state === 'recording') { btn.disabled = true; activeRecorder.stop(); return; }
      const takeGeneration = generation;
      examiner.manualBusy(true);
      btn.disabled = true;
      let stream, started = false;
      try {
        stream = await navigator.mediaDevices.getUserMedia({audio:true});
        if (closed || takeGeneration !== generation || box.closest('.section').hidden) return;
        started = startRecording(stream);
      } catch {
        if (takeGeneration === generation) note.textContent = 'Microphone unavailable. Check browser permission or record on your phone.';
      } finally {
        if (!started) {
          stream?.getTracks().forEach(track => track.stop());
          if (takeGeneration === generation) examiner.manualBusy(false);
        }
        if (takeGeneration === generation) btn.disabled = false;
      }
    });
  }

  const panePicker = document.createElement('div');
  panePicker.className = 'pane-picker';
  panePicker.setAttribute('role','group');
  panePicker.setAttribute('aria-label','Practice view');
  const paneLabels = {
    Reading: ['Passage','Questions'], Listening: ['Instructions','Questions'],
    Writing: ['Prompt','Response'], Speaking: ['Prompt','Response']
  };
  for (const [index,label] of paneLabels[skill].entries()) {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.setAttribute('aria-pressed',String(index===(skill==='Speaking'?1:0)));
    btn.onclick = () => {
      host.dataset.pane = index===0?'prompt':'response';
      for (const item of panePicker.children) item.setAttribute('aria-pressed',String(item===btn));
    };
    panePicker.append(btn);
  }
  host.dataset.pane = skill==='Speaking'?'response':'prompt';
  root.querySelector('.parts').after(panePicker);
  const restart = document.createElement('button');
  restart.id = 'restart-skill';
  restart.type = 'button';
  restart.textContent = 'Restart ' + skill;
  root.querySelector('footer').append(restart);
  restart.onclick = async () => {
    const contents = skill === 'Speaking' ? 'recordings saved in this browser, notes' : skill === 'Reading' ? 'answers and annotations' : 'answers';
    const question=single?'Restart this writing assignment? This clears your essay, timer and saved result. It cannot be undone.':
      'Restart ' + skill + ' for ' + testName + '? This clears your ' + contents +
      ', saved results and feedback for all ' + sections.length + ' parts of this skill. It cannot be undone.';
    if (!await askConfirm(question,'Restart ' + skill,true)) return;
    restart.disabled = true;
    if (skill === 'Speaking') {
      try { await speakingRecordings.clear(sections.map((_,i) => recordingScope(i+1))); }
      catch { restart.disabled = false; responseNotice.textContent = 'Could not clear saved recordings. Please try again.'; return; }
      sections.forEach(section => section.querySelector('.recorder').dispatchEvent(new Event('restart-part')));
    }
    restartSkill(book,test,skill);
  };
  const partName = n => partType[0].toUpperCase() + partType.slice(1) + ' ' + n;
  if(!single)sections.forEach((section, i) => {
    const n = i + 1;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'restart-part';
    button.textContent = 'Restart ' + partName(n);

    button.onclick = async () => {
      const contents = skill === 'Speaking' ? 'notes and recordings' : skill === 'Reading' ? 'answers and annotations' : 'answers';
      if (await askConfirm('Restart ' + skill + ' ' + partName(n) + ' for ' + testName +
          '? This clears the ' + contents + ', result and feedback for this ' + partType + '. It cannot be undone.', 'Restart ' + partName(n), true)) {
        restartPart(n);
      }
    };
    section.querySelector('.response').prepend(button);
  });
  savePart.onclick=async()=>{
    const panel=sections[state.tab-1];
    const answerFields=[...panel.querySelectorAll('input[name],select[name],textarea[name]')];
    const hasAnswer=answerFields.some(el=>['radio','checkbox'].includes(el.type)?el.checked:el.value.trim());
    if(!hasAnswer && skill!=='Speaking'){responseNotice.textContent='Enter an answer first.';return;}
    if(skill==='Speaking' && activeRecorder?.state==='recording'){responseNotice.textContent='Stop your recording before saving this part.';return;}
    if(skill==='Reading'||skill==='Listening'){
      const blanks=answerFields.some(el=>{
        if(el.type==='radio')return !answerFields.some(x=>x.name===el.name && x.checked);
        if(el.type==='checkbox')return answerFields.filter(x=>x.name===el.name && x.checked).length<2;
        return !el.value.trim();
      });
      if(blanks && !await askConfirm('Mark this '+partType+' with unanswered questions? You can revise it and mark it again.','Mark anyway',false))return;
    }
    responseNotice.textContent = markPart(book,test,skill,single || state.tab,state);
    showCorrections(state.tab);
  };
  async function restartPart(n) {
    const saved=read(draftKey);
    if ((saved?.attemptStartedAt || 0)!==(state.attemptStartedAt || 0)) {
      responseNotice.textContent='This attempt changed in another tab. Reload before restarting.';
      return;
    }
    if (skill === 'Speaking') {
      try { await speakingRecordings.clear([recordingScope(n)]); }
      catch { responseNotice.textContent='Could not clear saved recordings. Please try again.'; return; }
    }
    const answers={...(saved?.answers || state.answers)};
    for(const key of Object.keys(snapshot(book,test,skill,n,answers))) delete answers[key];
    state.answers=answers;
    readingTools?.clear(n);
    if (state.speakingTurns) delete state.speakingTurns[n];
    state.attemptStartedAt=state.editedAt=Math.max(Date.now(),(state.attemptStartedAt || 0)+1);
    clearRecord(id(book,test,skill,'part',n));
    sections[n-1].querySelector('.recorder')?.dispatchEvent(new Event('restart-part'));
    const audio=root.querySelector('.listening-track[data-track="'+n+'"] audio');
    if(audio){clearRecord(id(book,test,skill,'playback',n));audio.pause();audio.currentTime=0;}
    restoreFields();showCorrections(n);updateCounts();persist();
    responseNotice.textContent=partName(n)+' restarted.';
  }
  const draft=read(draftKey);
  if(draft?.answers && ((draft.attemptStartedAt || 0)>(state.attemptStartedAt || 0) ||
      (draft.attemptStartedAt || 0)===(state.attemptStartedAt || 0) && (draft.editedAt || 0)>=(state.editedAt || 0))) {
    state={remaining:duration,deadline:0,tab:1,...draft};
    restoreFields();
  }
  if(!clock)state.deadline=0;
  if(skill==='Speaking' && state.deadline)pauseTimer();
  if (skill==='Reading') {
    readingTools=mountReadingTools(root,state,()=>{state.editedAt=Date.now();persist();},life.signal);
  }
  host.dataset.ready='true';
  showPart(initialPart || state.tab);
  updateCounts();tick();persist();

  return () => {
    if(state.mediaTimer){pauseTimer();persist();}
    flushListening.forEach(save=>save());
    closed=true;
    life.abort();
    clearInterval(clockInterval);
    if(activeRecorder?.state==='recording')activeRecorder.stop();
    root.querySelectorAll('audio').forEach(audio=>audio.pause());
    root.querySelectorAll('.recorded-clip audio').forEach(audio=>URL.revokeObjectURL(audio.dataset.src));
    root.replaceChildren();
    delete host.dataset.ready;
  };
}
