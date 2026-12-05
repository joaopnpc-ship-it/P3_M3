// Lógica de fragmentação e perfuração do texto editorial
export function punchHoleNearScroll(step) {
  const paras = Array.from(document.querySelectorAll('.story-para'));
  const targetY = window.innerHeight * 0.32;
  let bestPara = paras[0];
  let bestDist = Infinity;

  for (const p of paras) {
    const r = p.getBoundingClientRect();
    const dist = Math.abs(r.top - targetY);
    if (dist < bestDist && r.textContent.length > 140) {
      bestDist = dist;
      bestPara = p;
    }
  }

  if (!bestPara) return;

  bestPara.classList.add('fragmented');

  const hole = document.createElement('div');
  hole.className = `puncture-hole ${step.holeSize.side}`;
  hole.style.width = step.holeSize.w;
  hole.style.height = step.holeSize.h;
  hole.innerHTML = `
    <div class="hole-top"><span>§ SCAR</span><span>REFUSED</span></div>
    <div class="hole-msg">${step.holeMsg}</div>
  `;

  bestPara.insertBefore(hole, bestPara.firstChild);
}

export function clearAllHoles() {
  document.querySelectorAll('.puncture-hole').forEach(h => h.remove());
}
