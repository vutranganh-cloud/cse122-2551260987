const clockEl = document.querySelector('#clock');
const greetingEl = document.querySelector('#greeting');

const h1 = document.querySelector('#h1');
const h2 = document.querySelector('#h2');
const m1 = document.querySelector('#m1');
const m2 = document.querySelector('#m2');
const s1 = document.querySelector('#s1');
const s2 = document.querySelector('#s2');
const c1 = document.querySelector('#c1');
const c2 = document.querySelector('#c2');

function getDigitSrc(digit) {
    return `images/0${digit}.gif`;
}

function getGreetingByHour(hour) {
    if (hour < 12) return 'Chào buổi sáng!';
    if (hour < 18) return 'Chào buổi chiều!';
    return 'Chào buổi tối!';
}

function setDigit(imgEl, digit) {
    const src = getDigitSrc(digit);
    if (imgEl.getAttribute('src') !== src) {
        imgEl.src = src;
        imgEl.alt = String(digit);
    }
}

function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    setDigit(h1, Math.floor(hours / 10));
    setDigit(h2, hours % 10);
    setDigit(m1, Math.floor(minutes / 10));
    setDigit(m2, minutes % 10);
    setDigit(s1, Math.floor(seconds / 10));
    setDigit(s2, seconds % 10);

    // Nhấp nháy dấu hai chấm theo từng giây
    const isDim = seconds % 2 === 1;
    c1.classList.toggle('is-dim', isDim);
    c2.classList.toggle('is-dim', isDim);

    // Cập nhật mô tả thời gian cho trình đọc màn hình
    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');
    clockEl.setAttribute('aria-label', `Đồng hồ hiện tại: ${hh}:${mm}:${ss}`);

    // Cập nhật lời chào theo buổi
    greetingEl.textContent = getGreetingByHour(hours);
}

// Chạy ngay khi tải trang rồi lặp lại mỗi giây
updateClock();
setInterval(updateClock, 1000);
