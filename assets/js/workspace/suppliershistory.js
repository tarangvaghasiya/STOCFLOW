/* Page behaviour: WORKSPACE/suppliershistory.html */

const records = [
      { id: 'PO-1001', date: '01 Dec 2026', amount: '₹25,000', received: '0 / 24', payment: 'Partial', status: 'Confirmed' },
      { id: 'PO-0992', date: '24 Nov 2026', amount: '₹48,500', received: '30 / 45', payment: 'Paid', status: 'Partially Received' },
      { id: 'PO-0984', date: '18 Nov 2026', amount: '₹64,000', received: '80 / 80', payment: 'Paid', status: 'Received' },
      { id: 'PO-0971', date: '04 Nov 2026', amount: '₹1,12,000', received: '120 / 120', payment: 'Paid', status: 'Received' },
      { id: 'PO-0958', date: '20 Oct 2026', amount: '₹92,500', received: '95 / 95', payment: 'Paid', status: 'Received' }
    ];

    const historyBody = document.getElementById('historyBody');
    const poSearch = document.getElementById('poSearch');
    const statusFilter = document.getElementById('statusFilter');

    function renderHistory() {
      const q = poSearch.value.trim().toLowerCase();
      const st = statusFilter.value;
      const filtered = records.filter(r => (!q || r.id.toLowerCase().includes(q)) && (st === 'all' || r.status === st));

      historyBody.innerHTML = '';
      filtered.forEach(r => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap" data-design-text-token="mono-sm">${r.id}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${r.date}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${r.amount}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${r.received}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md whitespace-nowrap ${r.payment === 'Paid' ? 'text-primary' : 'text-on-surface-card'}" data-design-text-token="label-md">${r.payment}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md text-on-surface-card whitespace-nowrap" data-design-text-token="label-md">${r.status}</td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <a href="../OPERATIONS/purchasesdetalis.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">View PO</a>
          </td>
        `;
        historyBody.appendChild(tr);
      });
    }

    poSearch.addEventListener('input', renderHistory);
    statusFilter.addEventListener('change', renderHistory);
    renderHistory();
