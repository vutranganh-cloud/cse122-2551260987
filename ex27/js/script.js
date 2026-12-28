const dialog = document.getElementById('md');
const dialogTitle = document.getElementById('mdTitle');
const dialogBody = document.getElementById('mdBody');

if (dialog && dialogTitle && dialogBody) {
  dialog.addEventListener('show.bs.dialog', (event) => {
    const triggerButton = event.relatedTarget;
    if (!triggerButton) return;

    dialogTitle.textContent = triggerButton.dataset.title || 'Chi tiết địa danh';
    dialogBody.textContent = triggerButton.dataset.info || '';
  });
}
