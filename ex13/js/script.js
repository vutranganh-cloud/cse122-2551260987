const clockEl = document.querySelector('#clock');
const greetingEl = document.querySelector('#greeting');

const digitPairs = [
    [document.querySelector('#h1'), document.querySelector('#h2')],
    [document.querySelector('#m1'), document.querySelector('#m2')],
    [document.querySelector('#s1'), document.querySelector('#s2')]
];
const colons = [document.querySelector('#c1'), document.querySelector('#c2')];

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

function formatCurrentTime(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function updateClock() {
    const now = new Date();
    const parts = [now.getHours(), now.getMinutes(), now.getSeconds()];

    parts.forEach((value, idx) => {
        const [tensEl, onesEl] = digitPairs[idx];
        setDigit(tensEl, Math.floor(value / 10));
        setDigit(onesEl, value % 10);
    });

    const isDim = parts[2] % 2 === 1;
    colons.forEach((colon) => colon.classList.toggle('is-dim', isDim));

    const newGreeting = getGreetingByHour(parts[0]);
    if (greetingEl.textContent !== newGreeting) {
        greetingEl.textContent = newGreeting;
    }
}

// Chỉ cập nhật aria-label khi người dùng focus vào đồng hồ để tránh đọc lặp mỗi giây
clockEl.addEventListener('focus', () => {
    clockEl.setAttribute('aria-label', `Đồng hồ hiện tại: ${formatCurrentTime(new Date())}`);
});

// Đồng bộ với biên giây thực rồi tiếp tục bằng setInterval mỗi 1000ms
updateClock();
const msUntilNextSecond = 1000 - (Date.now() % 1000);
setTimeout(() => {
    updateClock();
    setInterval(updateClock, 1000);
}, msUntilNextSecond);
