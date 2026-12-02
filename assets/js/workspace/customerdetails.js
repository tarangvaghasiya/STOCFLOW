/* Page behaviour: WORKSPACE/customerdetails.html */

const deactivateBtn = document.getElementById('deactivateBtn');
    const statusBadge = document.getElementById('statusBadge');
    const statusNotice = document.getElementById('statusNotice');
    const createSoBtn = document.getElementById('createSoBtn');
    let isActive = true;

    deactivateBtn.addEventListener('click', () => {
      isActive = !isActive;
      if (!isActive) {
        statusBadge.textContent = 'Inactive';
        statusBadge.className = 'px-2 py-0.5 rounded bg-surface-subtle text-text-muted font-label text-label-md whitespace-nowrap';
        deactivateBtn.textContent = 'Reactivate Customer';
        createSoBtn.classList.add('opacity-50', 'pointer-events-none');
        createSoBtn.setAttribute('aria-disabled', 'true');
        statusNotice.textContent = 'Rahul Electronics (CUS001) is deactivated. Deactivated customers cannot be selected for new sales orders, while existing history remains available.';
        statusNotice.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-status-warning-tint text-status-warning border-status-warning/20';
      } else {
        statusBadge.textContent = 'Active';
        statusBadge.className = 'px-2 py-0.5 rounded bg-primary-tint text-on-primary-tint font-label text-label-md whitespace-nowrap';
        deactivateBtn.textContent = 'Deactivate Customer';
        createSoBtn.classList.remove('opacity-50', 'pointer-events-none');
        createSoBtn.removeAttribute('aria-disabled');
        statusNotice.textContent = 'Rahul Electronics (CUS001) is now Active and eligible for new sales orders.';
        statusNotice.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
      }
    });
