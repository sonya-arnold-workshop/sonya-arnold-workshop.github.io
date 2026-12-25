// Dibs, the workshop robot. mouth 0-1, arm in degrees, blink true/false, look in pixels.
function dibs({ mouth = .25, arm = 0, blink = false, look = 0 } = {}) {
  const m = 4 + mouth * 15, k = '#1c2430';
  return `<svg viewBox="-4 -10 262 292" aria-hidden="true"><g stroke="${k}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M110 44V26" fill="none"/><path d="M101 25h18c0-5 6-7 6-14a15 15 0 0 0-30 0c0 7 6 9 6 14z" fill="#fff3c4"/>
  <circle cx="33" cy="92" r="14" fill="#a8245a"/><circle cx="187" cy="92" r="14" fill="#1f4fb5"/>
  <path d="M52 178c-22 8-26 26-24 46" fill="none" stroke-width="19"/><path d="M52 178c-22 8-26 26-24 46" fill="none" stroke="#ffc83d" stroke-width="10"/><circle cx="28" cy="230" r="11" fill="#fff"/>
  <g transform="translate(168 180)"><g class="wave"><g transform="rotate(${-arm}) translate(-168 -180)"><path d="M168 180c22 6 26 24 24 44" fill="none" stroke-width="19"/><path d="M168 180c22 6 26 24 24 44" fill="none" stroke="#ffc83d" stroke-width="10"/><circle cx="192" cy="230" r="11" fill="#fff"/></g></g></g>
  <rect x="96" y="138" width="28" height="20" fill="#8a95a5"/>
  <rect x="68" y="252" width="34" height="26" rx="9" fill="${k}"/><rect x="118" y="252" width="34" height="26" rx="9" fill="${k}"/>
  <rect x="50" y="156" width="120" height="102" rx="22" fill="#fff"/>
  <path d="M66 184h88v56a18 18 0 0 1-18 18H84a18 18 0 0 1-18-18z" fill="#a8245a"/><path d="M110 184h44v56a18 18 0 0 1-18 18h-26z" fill="#1f4fb5"/><path d="M76 184l10-28M144 184l-10-28" fill="none"/>
  <rect x="86" y="212" width="48" height="26" rx="5" fill="#ffc83d"/>
  <rect x="36" y="44" width="148" height="100" rx="30" fill="#ffc83d"/></g>
  <rect x="52" y="60" width="116" height="68" rx="18" fill="${k}"/>
  <g fill="#cfe9f7">${blink ? `<rect x="${72 + look}" y="86" width="20" height="5" rx="2"/><rect x="${128 + look}" y="86" width="20" height="5" rx="2"/>` : `<rect x="${74 + look}" y="74" width="16" height="24" rx="8"/><rect x="${130 + look}" y="74" width="16" height="24" rx="8"/>`}</g>
  <rect x="${110 - 15}" y="${113 - m / 2}" width="30" height="${m}" rx="${Math.min(m / 2, 8)}" fill="#ffc83d"/><circle cx="66" cy="106" r="5" fill="#d9487f"/><circle cx="154" cy="106" r="5" fill="#d9487f"/></svg>`;
}
