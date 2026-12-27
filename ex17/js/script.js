const formEl = document.querySelector('#register-form');
const fullNameEl = document.querySelector('#full-name');
const emailEl = document.querySelector('#email');
const passwordEl = document.querySelector('#password');
const confirmPasswordEl = document.querySelector('#confirm-password');
const successEl = document.querySelector('#submit-success');

const msgEls = {
    fullName: document.querySelector('#full-name-msg'),
    email: document.querySelector('#email-msg'),
    password: document.querySelector('#password-msg'),
    confirmPassword: document.querySelector('#confirm-password-msg')
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(inputEl, msgEl, errorText) {
    if (errorText) {
        inputEl.classList.add('is-error');
        inputEl.classList.remove('is-ok');
        inputEl.setAttribute('aria-invalid', 'true');
        msgEl.className = 'message is-error';
        msgEl.textContent = `✗ ${errorText}`;
        return false;
    }

    inputEl.classList.add('is-ok');
    inputEl.classList.remove('is-error');
    inputEl.setAttribute('aria-invalid', 'false');
    msgEl.className = 'message is-ok';
    msgEl.textContent = '✓ Hợp lệ';
    return true;
}

function validateFullName() {
    const value = fullNameEl.value.trim();
    if (!value) {
        return setFieldState(fullNameEl, msgEls.fullName, 'Họ và tên không được để trống');
    }
    if (value.length < 2) {
        return setFieldState(fullNameEl, msgEls.fullName, 'Họ và tên phải có ít nhất 2 ký tự');
    }
    return setFieldState(fullNameEl, msgEls.fullName, '');
}

function validateEmail() {
    const value = emailEl.value.trim();
    if (!value) {
        return setFieldState(emailEl, msgEls.email, 'Email không được để trống');
    }
    if (!value.includes('@')) {
        return setFieldState(emailEl, msgEls.email, 'Email không hợp lệ (thiếu ký tự @)');
    }
    const parts = value.split('@');
    if (parts.length !== 2 || !parts[0]) {
        return setFieldState(emailEl, msgEls.email, 'Email không đúng định dạng');
    }
    if (!parts[1] || !parts[1].includes('.') || parts[1].endsWith('.')) {
        return setFieldState(emailEl, msgEls.email, 'Email không hợp lệ (thiếu tên miền)');
    }
    if (!EMAIL_REGEX.test(value)) {
        return setFieldState(emailEl, msgEls.email, 'Email không đúng định dạng chuẩn');
    }
    return setFieldState(emailEl, msgEls.email, '');
}

function validatePassword() {
    const value = passwordEl.value;
    if (!value) {
        return setFieldState(passwordEl, msgEls.password, 'Mật khẩu không được để trống');
    }
    if (value.length < 6) {
        return setFieldState(passwordEl, msgEls.password, 'Mật khẩu phải có ít nhất 6 ký tự');
    }
    return setFieldState(passwordEl, msgEls.password, '');
}

function validateConfirmPassword() {
    const value = confirmPasswordEl.value;
    if (!value) {
        return setFieldState(confirmPasswordEl, msgEls.confirmPassword, 'Vui lòng nhập lại mật khẩu');
    }
    if (value !== passwordEl.value) {
        return setFieldState(confirmPasswordEl, msgEls.confirmPassword, 'Mật khẩu xác nhận không khớp');
    }
    return setFieldState(confirmPasswordEl, msgEls.confirmPassword, '');
}

function hideSuccess() {
    successEl.hidden = true;
    successEl.textContent = '';
}

fullNameEl.addEventListener('input', () => {
    hideSuccess();
    validateFullName();
});

emailEl.addEventListener('input', () => {
    hideSuccess();
    validateEmail();
});

passwordEl.addEventListener('input', () => {
    hideSuccess();
    validatePassword();
    if (confirmPasswordEl.value.length > 0) {
        validateConfirmPassword();
    }
});

confirmPasswordEl.addEventListener('input', () => {
    hideSuccess();
    validateConfirmPassword();
});

formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameOk = validateFullName();
    const isEmailOk = validateEmail();
    const isPassOk = validatePassword();
    const isConfirmOk = validateConfirmPassword();

    if (isNameOk && isEmailOk && isPassOk && isConfirmOk) {
        successEl.textContent = `✓ Đăng ký thành công cho tài khoản ${emailEl.value.trim()}!`;
        successEl.hidden = false;
    } else {
        hideSuccess();
        const firstInvalid = formEl.querySelector('input.is-error');
        if (firstInvalid) firstInvalid.focus();
    }
});
