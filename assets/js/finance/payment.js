/* Page behaviour: FINANCE/payment.html */

const payments = [
      { id: 'PAY-8812', date: '01 Dec 2026', party: 'Rahul Electronics', doc: 'INV-2041', type: 'Customer Payment', method: 'Bank Transfer', amount: '₹25,000', ref: 'UTR-HDFC261201', status: 'Completed' },
      { id: 'PAY-8809', date: '30 Nov 2026', party: 'TechWorld Supplies', doc: 'PO-1001', type: 'Supplier Payment', method: 'Bank Transfer', amount: '₹10,000', ref: 'NEFT-ICIC261130', status: 'Completed' },
      { id: 'PAY-8804', date: '28 Nov 2026', party: 'Modern Office Store', doc: 'INV-2038', type: 'Customer Payment', method: 'Cheque', amount: '₹35,000', ref: 'CHQ-004912', status: 'Pending' },
      { id: 'PAY-8798', date: '24 Nov 2026', party: 'Digital Traders', doc: 'PO-0992', type: 'Supplier Payment', method: 'UPI', amount: '₹48,500', ref: 'UPI-432981022', status: 'Completed' },
      { id: 'PAY-8791', date: '21 Nov 2026', party: 'Digital Solutions', doc: 'INV-2029', type: 'Customer Payment', method: 'Card', amount: '₹18,000', ref: 'TXN-992014', status: 'Reversed' }
    ];

    const payTableBody = document.getElementById('payTableBody');
    const emptyState = document.getElementById('emptyState');
    const paySearch = document.getElementById('paySearch');
    const typeFilter = document.getElementById('typeFilter');
    const methodFilter = document.getElementById('methodFilter');
    const statusFilter = document.getElementById('statusFilter');
    const resetBtn = document.getElementById('resetBtn');
    const exportBtn = document.getElementById('exportBtn');
    const actionBanner = document.getElementById('actionBanner');

    function statusClass(s) {
      if (s === 'Completed') return 'bg-primary-tint text-on-primary-tint';
      if (s === 'Failed' || s === 'Reversed') return 'bg-status-warning-tint text-status-warning';
      return 'bg-surface-subtle text-on-surface-subtle';
    }

    function renderTable() {
      const q = paySearch.value.trim().toLowerCase();
      const tp = typeFilter.value;
      const mt = methodFilter.value;
      const st = statusFilter.value;

      const filtered = payments.filter(p => {
        const matchQ = !q || p.id.toLowerCase().includes(q) || p.party.toLowerCase().includes(q) || p.doc.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q);
        const matchTp = tp === 'all' || p.type === tp;
        const matchMt = mt === 'all' || p.method === mt;
        const matchSt = st === 'all' || p.status === st;
        return matchQ && matchTp && matchMt && matchSt;
      });

      payTableBody.innerHTML = '';
      if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
      }
      emptyState.classList.add('hidden');

      filtered.forEach(p => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <a href="paymentdetails.html" class="font-mono text-mono-sm text-primary hover:underline" data-design-text-token="mono-sm">${p.id}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${p.date}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${p.party}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card whitespace-nowrap" data-design-text-token="mono-sm">${p.doc}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${p.type}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${p.method}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-right tabular-nums whitespace-nowrap ${p.type === 'Customer Payment' ? 'text-primary' : 'text-on-surface-card'}" data-design-text-token="mono-sm">${p.amount}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-text-muted whitespace-nowrap" data-design-text-token="mono-sm">${p.ref}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <span class="px-2 py-0.5 rounded font-label text-label-md whitespace-nowrap ${statusClass(p.status)}" data-design-text-token="label-md">${p.status}</span>
          </td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <a href="paymentdetails.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">View</a>
          </td>
        `;
        payTableBody.appendChild(tr);
      });
    }

    exportBtn.addEventListener('click', () => {
      actionBanner.textContent = 'Payment ledger prepared for export. Completed financial transactions are preserved for audit compliance.';
      actionBanner.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    });

    [paySearch, typeFilter, methodFilter, statusFilter].forEach(el => {
      el.addEventListener('input', renderTable);
      el.addEventListener('change', renderTable);
    });

    resetBtn.addEventListener('click', () => {
      paySearch.value = '';
      typeFilter.value = 'all';
      methodFilter.value = 'all';
      statusFilter.value = 'all';
      actionBanner.className = 'hidden';
      renderTable();
    });

    renderTable();
