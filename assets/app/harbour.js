/* Dermaga Harapan: decides whether the hero's live 3D runs. A phone on data saver or a slow network,
   a small or weak device, or a browser without WebGL keeps the still poster, and three.js is never
   downloaded for it. Add ?3d=1 to the address to force the live scene. */
const canvas = document.querySelector('[data-harbour]');
const host = canvas && canvas.closest('.hero');
function capable() {
  if (new URL(location.href).searchParams.get('3d') === '1') return true;
  const c = navigator.connection || {};
  const phone = matchMedia('(max-width: 639px)').matches;
  if (c.saveData || /2g/.test(c.effectiveType || '') || (phone && c.effectiveType === '3g')) return false;
  if ((navigator.deviceMemory || 8) < 4) return false;
  if ((navigator.hardwareConcurrency || 8) < 4) return false;
  if (phone && (navigator.deviceMemory || 8) < 6) return false;
  try { const t = document.createElement('canvas'); if (!(t.getContext('webgl2') || t.getContext('webgl'))) return false; } catch { return false; }
  return true;
}
if (canvas && host) {
  if (capable()) import('./harbour-scene.js').catch(e => { console.warn('harbour:', e); host.classList.add('harbour--failed'); });
  else { host.classList.add('harbour--still'); document.documentElement.dataset.harbour = 'still'; }
}
