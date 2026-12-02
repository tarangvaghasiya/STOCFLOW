/* Page behaviour: WORKSPACE/supliersdetalis.html */

const supStatusBadge = document.getElementById('supStatusBadge');
    const deactivateBtn = document.getElementById('deactivateBtn');
    const createPoLink = document.getElementById('createPoLink');
    const detailBanner = document.getElementById('detailBanner');
    let isActive = true;

    deactivateBtn.addEventListener('click', () => {
      isActive = !isActive;
      if (!isActive) {
        supStatusBadge.textContent = 'Inactive';
        supStatusBadge.className = 'inline-flex items-center px-2.5 py-0.5 rounded bg-surface-subtle text-text-muted font-label text-label-md';
        deactivateBtn.textContent = 'Reactivate Supplier';
        createPoLink.className = 'px-gutter-md py-2 bg-surface-subtle text-text-muted border border-border rounded font-label text-label-md cursor-not-allowed whitespace-nowrap';
        detailBanner.textContent = 'TechWorld Supplies (SUP001) deactivated. Deactivated suppliers cannot be selected for new purchase orders, while existing purchase history remains available.';
        detailBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
      } else {
        supStatusBadge.textContent = 'Active';
        supStatusBadge.className = 'inline-flex items-center px-2.5 py-0.5 rounded bg-primary-tint text-on-primary-tint font-label text-label-md';
        deactivateBtn.textContent = 'Deactivate Supplier';
        createPoLink.className = 'px-gutter-md py-2 bg-primary text-on-primary border border-primary rounded font-label text-label-md hover:opacity-95 whitespace-nowrap';
        detailBanner.textContent = 'TechWorld Supplies (SUP001) reactivated and available for new purchase orders.';
        detailBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
      }
    });
