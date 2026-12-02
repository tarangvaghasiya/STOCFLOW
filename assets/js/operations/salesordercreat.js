/* Page behaviour: OPERATIONS/salesordercreat.html */

const detailBanner = document.getElementById('detailBanner');
    const orderStatusBadge = document.getElementById('orderStatusBadge');
    const invoiceStatusText = document.getElementById('invoiceStatusText');

    document.getElementById('processOrderBtn').addEventListener('click', () => {
      orderStatusBadge.textContent = 'Processing';
      detailBanner.textContent = 'SO-2001 moved to Processing. Reserved stock is staged for packing.';
      detailBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
    });

    document.getElementById('generateInvoiceBtn').addEventListener('click', () => {
      invoiceStatusText.textContent = 'INV-3041 Generated (₹15,000)';
      detailBanner.textContent = 'Invoice INV-3041 generated directly from confirmed sales order SO-2001 (₹15,000).';
      detailBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
    });

    document.getElementById('cancelOrderBtn').addEventListener('click', () => {
      orderStatusBadge.textContent = 'Cancelled';
      orderStatusBadge.className = 'inline-flex items-center px-2.5 py-0.5 rounded bg-status-warning-tint text-status-warning font-label text-label-md';
      detailBanner.textContent = 'SO-2001 cancelled. All 14 reserved units have been released back to Main Warehouse.';
      detailBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
    });
