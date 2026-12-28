const STORAGE_KEY = 'cse122_ex22_theme';
const toggleButton = document.getElementById('theme-toggle');
const statusText = document.getElementById('theme-status');

function applyTheme(isDark) {
  document.body.classList.toggle('toi', isDark);
  document.documentElement.classList.toggle('light-override', !isDark);
  toggleButton.setAttribute('aria-checked', String(isDark));

  statusText.textContent = isDark
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }

  return true;
}

toggleButton.addEventListener('click', () => {
  const isDarkNext = !document.body.classList.contains('toi');
  applyTheme(isDarkNext);

  try {
    localStorage.setItem(STORAGE_KEY, isDarkNext ? 'dark' : 'light');
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
});

applyTheme(getInitialTheme());
