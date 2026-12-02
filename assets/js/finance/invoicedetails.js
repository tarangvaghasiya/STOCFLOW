/* Page behaviour: FINANCE/invoicedetails.html */

let grandTotal = 45000;
    let paidTotal = 25000;

    const togglePayFormBtn = document.getElementById('togglePayFormBtn');
    const recordPaymentPanel = document.getElementById('recordPaymentPanel');
    const confirmPayBtn = document.getElementById('confirmPayBtn');
    const payAmountInput = document.getElementById('payAmountInput');
    const payMethodInput = document.getElementById('payMethodInput');
    const payDateInput = document.getElementById('payDateInput');
    const paidAmountDisplay = document.getElementById('paidAmountDisplay');
    const balanceDisplay = document.getElementById('balanceDisplay');
    const maxPayLabel = document.getElementById('maxPayLabel');
    const invStatusBadge = document.getElementById('invStatusBadge');
    const detailBanner = document.getElementById('detailBanner');
    const paymentRows = document.getElementById('paymentRows');
    const downloadPdfBtn = document.getElementById('downloadPdfBtn');
    const cancelInvBtn = document.getElementById('cancelInvBtn');

    function showBanner(msg, isErr) {
      detailBanner.textContent = msg;
      detailBanner.className = isErr
        ? 'rounded-lg p-gutter-md border font-body text-body-sm bg-status-warning-tint text-status-warning border-status-warning/20'
        : 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    }

    togglePayFormBtn.addEventListener('click', () => {
      recordPaymentPanel.classList.toggle('hidden');
    });

    confirmPayBtn.addEventListener('click', () => {
      const amt = Number(payAmountInput.value || 0);
      const remaining = grandTotal - paidTotal;
      if (amt <= 0 || amt > remaining) {
        showBanner(`Payment amount must be between ₹1 and the remaining balance of ₹${remaining.toLocaleString('en-IN')}.`, true);
        return;
      }
      paidTotal += amt;
      const newRem = grandTotal - paidTotal;
      paidAmountDisplay.textContent = '₹' + paidTotal.toLocaleString('en-IN');
      balanceDisplay.textContent = '₹' + newRem.toLocaleString('en-IN');
      maxPayLabel.textContent = '₹' + newRem.toLocaleString('en-IN');
      payAmountInput.value = newRem;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap" data-design-text-token="mono-sm">PAY-8829</td>
        <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${payDateInput.value}</td>
        <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${payMethodInput.value}</td>
        <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">₹${amt.toLocaleString('en-IN')}</td>
      `;
      paymentRows.appendChild(tr);

      if (newRem === 0) {
        invStatusBadge.textContent = 'Paid';
        invStatusBadge.className = 'px-2 py-0.5 rounded bg-primary-tint text-on-primary-tint font-label text-label-md whitespace-nowrap';
        recordPaymentPanel.classList.add('hidden');
      }
      showBanner(`Payment of ₹${amt.toLocaleString('en-IN')} recorded successfully.`, false);
    });

    downloadPdfBtn.addEventListener('click', () => {
      showBanner('Printable PDF layout is available on the Invoice Preview screen.', false);
    });

    cancelInvBtn.addEventListener('click', () => {
      invStatusBadge.textContent = 'Cancelled';
      invStatusBadge.className = 'px-2 py-0.5 rounded bg-status-warning-tint text-status-warning font-label text-label-md whitespace-nowrap';
      showBanner('Invoice INV-2041 marked as Cancelled. History and payment records are preserved.', true);
    });
