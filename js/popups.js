// Motor dos pop-ups (o parafuso)
export function showScrewPopup({ overlay, step, stepIdx, totalSteps, onDecline, onAccept }) {
  const isFinal = !!step.final;

  overlay.classList.add('blocking');
  overlay.innerHTML = '';

  const box = document.createElement('div');
  box.className = `screw-box lvl-${stepIdx + 1}`;
  box.innerHTML = `
    <div>
      <div class="sb-head">
        <span>${step.tag}</span>
        <span class="${stepIdx >= 3 ? 'alert' : ''}">TURN 0${stepIdx + 1} / 0${totalSteps}</span>
      </div>
      <div class="sb-title">${step.title}</div>
      <div class="sb-desc">${step.desc}</div>
      <div class="sb-clause">${step.clause}</div>
      ${isFinal ? `
        <div class="sb-sign-wrap">
          <label class="sb-sign-label" for="sign-input">Signature (Required to proceed)</label>
          <input type="text" id="sign-input" class="sb-sign-input" placeholder="Type your name..." autocomplete="off" />
        </div>
      ` : ''}
    </div>
    <div class="sb-actions">
      ${isFinal ? '' : '<button class="sb-btn" id="btn-decline">Decline &amp; Continue Reading</button>'}
      <button class="sb-btn accept" id="btn-accept">${isFinal ? 'Sign Contract &amp; Unlock Ending' : 'Accept Terms'}</button>
    </div>
  `;

  overlay.appendChild(box);

  if (isFinal) {
    setTimeout(() => box.querySelector('#sign-input').focus(), 50);
  }

  const btnDecline = box.querySelector('#btn-decline');
  if (btnDecline) {
    btnDecline.addEventListener('click', onDecline);
  }

  box.querySelector('#btn-accept').addEventListener('click', () => {
    let signedName = 'Roald Dahl';
    if (isFinal) {
      const input = box.querySelector('#sign-input');
      const val = input.value.trim();
      if (!val) {
        input.style.borderColor = '#d93025';
        input.placeholder = 'A signature is required.';
        return;
      }
      signedName = val;
    }
    onAccept(signedName);
  });
}

export function hideScrewPopup(overlay) {
  overlay.classList.remove('blocking');
  overlay.innerHTML = '';
}
