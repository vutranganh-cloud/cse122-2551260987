const pagination = document.querySelector('.pagination');

if (pagination) {
  const pageItems = Array.from(pagination.querySelectorAll('.page-item[data-page]'));
  const prevItem = pagination.querySelector('.page-item[data-nav="prev"]');
  const nextItem = pagination.querySelector('.page-item[data-nav="next"]');

  const setDisabled = (item, isDisabled) => {
    if (!item) return;
    item.classList.toggle('disabled', isDisabled);
    const link = item.querySelector('.page-link');
    if (!link) return;
    if (isDisabled) {
      link.setAttribute('aria-disabled', 'true');
      link.setAttribute('tabindex', '-1');
    } else {
      link.removeAttribute('aria-disabled');
      link.removeAttribute('tabindex');
    }
  };

  let currentPage = 1;
  const totalPages = pageItems.length;

  const updateActivePage = (targetPage) => {
    currentPage = Math.max(1, Math.min(targetPage, totalPages));

    pageItems.forEach((item) => {
      const pageNum = Number(item.dataset.page);
      const isActive = pageNum === currentPage;
      item.classList.toggle('active', isActive);
      const link = item.querySelector('.page-link');
      if (!link) return;
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    setDisabled(prevItem, currentPage === 1);
    setDisabled(nextItem, currentPage === totalPages);
  };

  pagination.addEventListener('click', (event) => {
    const link = event.target.closest('.page-link');
    if (!link) return;

    event.preventDefault();
    const item = link.closest('.page-item');
    if (!item || item.classList.contains('disabled')) return;

    if (item.dataset.page) {
      updateActivePage(Number(item.dataset.page));
    } else if (item.dataset.nav === 'prev') {
      updateActivePage(currentPage - 1);
    } else if (item.dataset.nav === 'next') {
      updateActivePage(currentPage + 1);
    }
  });
}
