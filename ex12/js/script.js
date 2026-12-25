const form = document.querySelector('#calendar-form');
const inputDay = document.querySelector('#input-day');
const inputMonth = document.querySelector('#input-month');
const inputYear = document.querySelector('#input-year');

const calYear = document.querySelector('#cal-year');
const calMonth = document.querySelector('#cal-month');
const calDay = document.querySelector('#cal-day');
const calWeekday = document.querySelector('#cal-weekday');
const greetingEl = document.querySelector('#greeting');
const errorEl = document.querySelector('#error-message');

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function getGreetingByHour(hour) {
    if (hour < 12) return 'Chào buổi sáng!';
    if (hour < 18) return 'Chào buổi chiều!';
    return 'Chào buổi tối!';
}

function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
}

function clearError() {
    errorEl.textContent = '';
    errorEl.hidden = true;
}

function renderCalendar(date) {
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    calYear.textContent = year;
    calMonth.textContent = `Tháng ${month}`;
    calDay.textContent = day;
    calWeekday.textContent = weekdayFormatter.format(date);

    inputDay.value = day;
    inputMonth.value = month;
    inputYear.value = year;
}

function isValidCalendarDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
        return false;
    }
    if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
        return false;
    }
    const testDate = new Date(year, month - 1, day);
    return (
        testDate.getFullYear() === year &&
        testDate.getMonth() === month - 1 &&
        testDate.getDate() === day
    );
}

// Khởi tạo theo ngày giờ hiện tại của máy tính
const now = new Date();
greetingEl.textContent = getGreetingByHour(now.getHours());
renderCalendar(now);

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const day = Number(inputDay.value);
    const month = Number(inputMonth.value);
    const year = Number(inputYear.value);

    if (!isValidCalendarDate(day, month, year)) {
        showError('Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.');
        return;
    }

    clearError();
    renderCalendar(new Date(year, month - 1, day));
});
