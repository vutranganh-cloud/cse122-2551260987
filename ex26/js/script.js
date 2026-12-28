const form = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const fullName = document.getElementById('hoTen').value.trim();
  const studentId = document.getElementById('maSv').value.trim();
  const className = document.getElementById('lop').value;
  const selectedSkill = form.querySelector('input[name="kn"]:checked');
  const skillText = selectedSkill ? selectedSkill.value : '';

  resultBox.textContent = `Đăng ký thành công: ${fullName} (${studentId} - ${className}) \vert{} Kỹ năng: ${skillText}`;
  resultBox.classList.remove('d-none');
});

form.addEventListener('reset', () => {
  resultBox.textContent = '';
  resultBox.classList.add('d-none');
});
