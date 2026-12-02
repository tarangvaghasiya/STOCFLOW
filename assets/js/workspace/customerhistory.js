/* Page behaviour: WORKSPACE/customerhistory.html */

const records = [
      { id: 'SO-1001', date: '01 Dec 2026', count: 18, amount: '₹45,000', payment: 'Partial', status: 'Shipped' },
      { id: 'SO-0988', date: '22 Nov 2026', count: 32, amount: '₹92,000', payment: 'Paid', status: 'Delivered' },
      { id: 'SO-0964', date: '09 Nov 2026', count: 25, amount: '₹74,500', payment: 'Paid', status: 'Delivered' },
      { id: 'SO-0942', date: '27 Oct 2026', count: 40, amount: '₹1,18,000', payment: 'Paid', status: 'Delivered' },
      { id: 'SO-0915', date: '11 Oct 2026', count: 14, amount: '₹38,500', payment: 'Pending', status: 'Confirmed' }
    ];

    const historyBody = document.getElementById('historyBody');
    const soSearch = document.getElementById('soSearch');
    const statusFilter = document.getElementById('statusFilter');

    function renderHistory() {
      const q = soSearch.value.trim().toLowerCase();
      const st = statusFilter.value;
      const filtered = records.filter(r => (!q || r.id.toLowerCase().includes(q)) && (st === 'all' || r.status === st));

      historyBody.innerHTML = '';
      filtered.forEach(r => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap" data-design-text-token="mono-sm">${r.id}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${r.date}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${r.count}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${r.amount}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md whitespace-nowrap ${r.payment === 'Paid' ? 'text-primary' : 'text-on-surface-card'}" data-design-text-token="label-md">${r.payment}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md whitespace-nowrap ${r.status === 'Delivered' ? 'text-primary' : 'text-on-surface-card'}" data-design-text-token="label-md">${r.status}</td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <a href="../OPERATIONS/salesdetails.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">View Order</a>
          </td>
        `;
        historyBody.appendChild(tr);
      });
    }

    soSearch.addEventListener('input', renderHistory);
    statusFilter.addEventListener('change', renderHistory);
    renderHistory();
