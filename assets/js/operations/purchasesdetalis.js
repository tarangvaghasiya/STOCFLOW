/* Page behaviour: OPERATIONS/purchasesdetalis.html */

const paymentModal = document.getElementById('paymentModal');
    const detailBanner = document.getElementById('detailBanner');
    const paymentBadge = document.getElementById('paymentBadge');
    const balanceDue = document.getElementById('balanceDue');

    document.getElementById('recordPaymentBtn').addEventListener('click', () => {
      paymentModal.classList.remove('hidden');
    });
    document.getElementById('closePayBtn').addEventListener('click', () => {
      paymentModal.classList.add('hidden');
    });
    document.getElementById('savePayBtn').addEventListener('click', () => {
      const amt = Number(document.getElementById('payAmount').value) || 0;
      paymentModal.classList.add('hidden');
      if (amt >= 15000) {
        paymentBadge.textContent = 'Paid (₹25,000)';
        paymentBadge.className = 'font-headline text-headline-sm text-primary';
        balanceDue.textContent = '₹0';
      }
      detailBanner.textContent = `Payment of ₹${amt.toLocaleString('en-IN')} recorded for PO-1001.`;
      detailBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
    });
    document.getElementById('printPoBtn').addEventListener('click', () => {
      detailBanner.textContent = 'Purchase Order PO-1001 formatted for print.';
      detailBanner.className = 'rounded-lg p-gutter-md border border-border bg-surface-card text-on-surface-card font-body text-body-sm';
    });
