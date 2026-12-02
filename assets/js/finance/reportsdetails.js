/* Page behaviour: FINANCE/reportsdetails.html */

const banner = document.getElementById('actionBanner');
    document.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        banner.textContent = btn.dataset.action + ' prepared for Monthly Sales & Gross Profit Summary.';
        banner.classList.remove('hidden');
      });
    });
