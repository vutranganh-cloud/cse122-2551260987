const targetImage = document.getElementById('target-image');
const buttons = Array.from(document.querySelectorAll('.filter-btn'));

const VALID_EFFECTS = new Set([
  'gray',
  'xray',
  'invert',
  'fliph',
  'flipv',
  'glow',
  'shadow',
  'bold-shadow',
  'drop-shadow',
  'blur',
  'wave',
  'mask',
  'alpha',
]);

function applyEffect(effectName) {
  if (!VALID_EFFECTS.has(effectName)) {
    return;
  }

  targetImage.className = `effect-${effectName}`;

  buttons.forEach((btn) => {
    const isActive = btn.dataset.effect === effectName;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });
}

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyEffect(btn.dataset.effect);
  });
});

// Áp dụng mặc định hiệu ứng Gray khi tải trang
applyEffect('gray');
