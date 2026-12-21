/* Typing exercise: an input with ä ö ü ß keys, a hint button and one "almost" retry. */
(function (KL) {
  const tm = KL.core.textmatch;

  /* container: element to fill. onAnswer(ok, { hint, note }) is called once. */
  KL.ui.mountTyping = function (container, word, onAnswer) {
    container.innerHTML = `<div class="typing">
      <input id="answer" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de"
        placeholder="Type it in German…" aria-label="Your answer in German">
      <div class="keys" aria-label="German letters">${['ä', 'ö', 'ü', 'ß'].map((c) => `<button class="key" data-ch="${c}" type="button">${c}</button>`).join('')}</div>
      <div class="hintline" id="hintline" aria-live="polite"></div>
      <div class="row"><button class="btn ghost small" id="hint" type="button">💡 Hint</button>
        <button class="btn" id="check" type="button">Check ✓</button></div>
    </div>`;
    const input = container.querySelector('#answer');
    const hintLine = container.querySelector('#hintline');
    let reveal = 0;
    let retried = false;
    let finished = false;
    let hinted = false;

    container.querySelectorAll('.key').forEach((k) => {
      k.onclick = () => {
        if (finished) return;
        const s = input.selectionStart == null ? input.value.length : input.selectionStart;
        const e = input.selectionEnd == null ? s : input.selectionEnd;
        input.value = input.value.slice(0, s) + k.dataset.ch + input.value.slice(e);
        input.focus();
        input.setSelectionRange(s + 1, s + 1);
      };
    });

    container.querySelector('#hint').onclick = () => {
      if (finished) return;
      hinted = true;
      reveal++;
      hintLine.textContent = tm.hint(word.de.replace(/[.!?…]/g, ''), reveal);
      input.focus();
    };

    function finish(ok, note) {
      finished = true;
      input.disabled = true;
      container.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      onAnswer(ok, { hint: hinted, note });
    }

    function submit() {
      if (finished) return;
      const res = tm.check(input.value, word.de);
      if (res === 'exact') finish(true, '');
      else if (res === 'no-article') finish(true, 'Tip: with the article, ' + word.de);
      else if (res === 'close' && !retried) {
        retried = true;
        hintLine.textContent = 'Almost! Check the spelling and try once more.';
        input.focus();
      } else finish(false, '');
    }

    container.querySelector('#check').onclick = submit;
    input.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); submit(); } };
    setTimeout(() => input.focus(), 50);
  };
})(window.KL);
