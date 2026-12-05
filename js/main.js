import { DAHL_SECTIONS } from '../data/dahl_verbatim.js';
import { SCREW_STEPS, LLM_REPLACEMENTS } from '../data/machine_content.js';
import { punchHoleNearScroll, clearAllHoles } from './fragmentation.js';
import { showScrewPopup, hideScrewPopup } from './popups.js';

const storyContainer = document.getElementById('story-container');
const screwOverlay = document.getElementById('screw-overlay');
const tensionFill = document.getElementById('tension-fill');
const colophon = document.getElementById('colophon');

let currentStep = 0;
let popupOpen = false;
let contractSigned = false;

function renderFullStory() {
  const frag = document.createDocumentFragment();
  DAHL_SECTIONS.forEach((sec) => {
    const secEl = document.createElement('section');
    secEl.className = 'story-section';
    secEl.id = `section-${sec.num}`;

    const marker = document.createElement('div');
    marker.className = 'section-marker';
    marker.innerHTML = `<span>§ ${String(sec.num).padStart(2, '0')}</span><span>VERBATIM</span>`;
    secEl.appendChild(marker);

    sec.paras.forEach((pText) => {
      const p = document.createElement('p');
      p.className = 'story-para';
      p.textContent = pText;
      secEl.appendChild(p);
    });

    frag.appendChild(secEl);
  });
  storyContainer.appendChild(frag);
}

function executeContract(signedName) {
  contractSigned = true;
  popupOpen = false;
  hideScrewPopup(screwOverlay);
  tensionFill.style.width = '100%';

  document.getElementById('doc-status').textContent = 'OPTIMIZED & UNIFIED EDITION';
  document.getElementById('author-display').textContent = signedName;
  document.getElementById('final-author').textContent = signedName.toUpperCase();

  clearAllHoles();

  DAHL_SECTIONS.forEach((sec) => {
    const secEl = document.getElementById(`section-${sec.num}`);
    if (!secEl) return;

    const marker = secEl.querySelector('.section-marker');
    if (marker) {
      marker.innerHTML = `<span>§ ${String(sec.num).padStart(2, '0')}</span><span>SYNTHESIZED</span>`;
    }

    secEl.querySelectorAll('.story-para').forEach(p => p.remove());

    (LLM_REPLACEMENTS[sec.num] || []).forEach((txt) => {
      const p = document.createElement('p');
      p.className = 'story-para';
      p.textContent = txt;
      secEl.appendChild(p);
    });
  });

  document.getElementById('word-count-display').textContent = 'Condensed for clarity';
  colophon.classList.add('visible');
}

renderFullStory();

window.addEventListener('scroll', () => {
  if (popupOpen || contractSigned || currentStep >= SCREW_STEPS.length) return;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = window.scrollY / maxScroll;

  if (pct >= SCREW_STEPS[currentStep].triggerPct) {
    popupOpen = true;
    const step = SCREW_STEPS[currentStep];
    tensionFill.style.width = ((currentStep + 1) / SCREW_STEPS.length) * 100 + '%';

    showScrewPopup({
      overlay: screwOverlay,
      step,
      stepIdx: currentStep,
      totalSteps: SCREW_STEPS.length,
      onDecline: () => {
        punchHoleNearScroll(step);
        popupOpen = false;
        hideScrewPopup(screwOverlay);
        currentStep++;
      },
      onAccept: (signedName) => {
        executeContract(signedName);
      }
    });
  }
}, { passive: true });

document.getElementById('btn-reset').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  location.reload();
});
