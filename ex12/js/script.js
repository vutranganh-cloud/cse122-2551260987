const WEEKDAYS = [
  'Chủ nhật',
  'Thứ hai',
  'Thứ ba',
  'Thứ tư',
  'Thứ năm',
  'Thứ sáu',
  'Thứ bảy',
];

const form = document.getElementById('calendar-form');
const dayInput = document.getElementById('day-input');
const monthInput = document.getElementById('month-input');
const yearInput = document.getElementById('year-input');
const errorMessage = document.getElementById('error-message');
const greetingEl = document.getElementById('greeting');
const calMonthYear = document.getElementById('cal-month-year');
const calDay = document.getElementById('cal-day');
const calWeekday = document.getElementById('cal-weekday');

function updateGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    greetingEl.textContent = 'Chào buổi sáng! Chúc bạn một ngày tốt lành.';
  } else if (hour >= 12 && hour < 18) {
    greetingEl.textContent = 'Chào buổi chiều! Chúc bạn học tập hiệu quả.';
  } else {
    greetingEl.textContent = 'Chào buổi tối! Chúc bạn buổi tối vui vẻ.';
  }
}

function clearError() {
  errorMessage.textContent = '';
  errorMessage.classList.remove('visible');
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('visible');
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getDaysInMonth(month, year) {
  const days = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return days[month - 1];
}

function renderCalendar(day, month, year) {
  const dateObj = new Date(year, month - 1, day);
  calMonthYear.textContent = `Tháng ${month} năm ${year}`;
  calDay.textContent = String(day);
  calWeekday.textContent = WEEKDAYS[dateObj.getDay()];
}

function validateDate(rawDay, rawMonth, rawYear) {
  if (rawDay === '' || rawMonth === '' || rawYear === '') {
    return 'Vui lòng nhập đầy đủ Ngày, Tháng và Năm.';
  }

  const day = Number(rawDay);
  const month = Number(rawMonth);
  const year = Number(rawYear);

  if (!Number.isInteger(year) || year < 1900 || year > 2100) {
    return 'Năm không hợp lệ. Vui lòng nhập số nguyên từ 1900 đến 2100.';
  }

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return 'Tháng không hợp lệ. Vui lòng nhập số nguyên từ 1 đến 12.';
  }

  const maxDay = getDaysInMonth(month, year);
  if (!Number.isInteger(day) || day < 1 || day > maxDay) {
    return `Tháng ${month} năm ${year} chỉ có từ 1 đến ${maxDay} ngày.`;
  }

  return '';
}

form.addEventListener('input', clearError);

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const validationError = validateDate(
    dayInput.value.trim(),
    monthInput.value.trim(),
    yearInput.value.trim()
  );

  if (validationError) {
    showError(validationError);
    return;
  }

  clearError();
  renderCalendar(Number(dayInput.value), Number(monthInput.value), Number(yearInput.value));
});

// Hiển thị lời chào và tờ lịch ngày hiện tại khi tải trang
updateGreeting();
const today = new Date();
dayInput.value = String(today.getDate());
monthInput.value = String(today.getMonth() + 1);
yearInput.value = String(today.getFullYear());
renderCalendar(today.getDate(), today.getMonth() + 1, today.getFullYear());

// Tự động làm mới lời chào mỗi phút và khi quay lại tab
setInterval(updateGreeting, 60000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    updateGreeting();
  }
});
