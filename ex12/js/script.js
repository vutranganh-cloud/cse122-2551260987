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

function updateGreeting() {
    greetingEl.textContent = getGreetingByHour(new Date().getHours());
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

function validateInput(dayRaw, monthRaw, yearRaw) {
    if (dayRaw === '' || monthRaw === '' || yearRaw === '') {
        return 'Vui lòng nhập đầy đủ Ngày, Tháng và Năm.';
    }

    const day = Number(dayRaw);
    const month = Number(monthRaw);
    const year = Number(yearRaw);

    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
        return 'Ngày, tháng và năm phải là số nguyên.';
    }
    if (year < 1900 || year > 2100) {
        return 'Năm phải nằm trong khoảng từ 1900 đến 2100.';
    }
    if (month < 1 || month > 12) {
        return 'Tháng phải nằm trong khoảng từ 1 đến 12.';
    }
    if (day < 1 || day > 31) {
        return 'Ngày phải nằm trong khoảng từ 1 đến 31.';
    }

    const testDate = new Date(year, month - 1, day);
    if (
        testDate.getFullYear() !== year ||
        testDate.getMonth() !== month - 1 ||
        testDate.getDate() !== day
    ) {
        return `Ngày ${day}/${month}/${year} không tồn tại trong lịch.`;
    }

    return null;
}

// Khởi tạo theo ngày giờ hiện tại
updateGreeting();
renderCalendar(new Date());

// Tự cập nhật lời chào mỗi phút và khi quay lại tab
setInterval(updateGreeting, 60000);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateGreeting();
});

// Xóa thông báo lỗi ngay khi người dùng sửa dữ liệu
form.addEventListener('input', clearError);

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errorMessage = validateInput(
        inputDay.value.trim(),
        inputMonth.value.trim(),
        inputYear.value.trim()
    );

    if (errorMessage) {
        showError(errorMessage);
        return;
    }

    clearError();
    renderCalendar(new Date(Number(inputYear.value), Number(inputMonth.value) - 1, Number(inputDay.value)));
});
