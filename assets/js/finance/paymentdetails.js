/* Page behaviour: FINANCE/paymentdetails.html */

const payStatusBadge = document.getElementById('payStatusBadge');
    const detailBanner = document.getElementById('detailBanner');
    const downloadBtn = document.getElementById('downloadBtn');
    const printBtn = document.getElementById('printBtn');
    const reverseBtn = document.getElementById('reverseBtn');

    function showBanner(msg, isErr) {
      detailBanner.textContent = msg;
      detailBanner.className = isErr
        ? 'rounded-lg p-gutter-md border font-body text-body-sm bg-status-warning-tint text-status-warning border-status-warning/20'
        : 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    }

    downloadBtn.addEventListener('click', () => showBanner('Receipt PAY-8812 prepared. Use canvas Export to save.', false));
    printBtn.addEventListener('click', () => showBanner('Receipt PAY-8812 formatted for print.', false));
    reverseBtn.addEventListener('click', () => {
      payStatusBadge.textContent = 'Reversed';
      payStatusBadge.className = 'px-2 py-0.5 rounded bg-status-warning-tint text-status-warning font-label text-label-md whitespace-nowrap';
      showBanner('Payment PAY-8812 reversed. ₹25,000 outstanding balance restored on INV-2041; audit record preserved.', true);
    });
