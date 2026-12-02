/* Page behaviour: WORKSPACE/customerpayment.html */

const payments = [
      { inv: 'INV-2041', so: 'SO-1001', date: '01 Dec 2026', method: 'NEFT Transfer', amount: '₹25,000', status: 'Partial' },
      { inv: 'INV-2019', so: 'SO-0988', date: '23 Nov 2026', method: 'RTGS', amount: '₹92,000', status: 'Paid' },
      { inv: 'INV-1994', so: 'SO-0964', date: '10 Nov 2026', method: 'NEFT Transfer', amount: '₹74,500', status: 'Paid' },
      { inv: 'INV-1970', so: 'SO-0942', date: '28 Oct 2026', method: 'UPI Business', amount: '₹1,18,000', status: 'Paid' },
      { inv: 'INV-1948', so: 'SO-0915', date: '—', method: 'Pending', amount: '₹0', status: 'Pending' }
    ];

    const payBody = document.getElementById('payBody');
    const invSearch = document.getElementById('invSearch');
    const payFilter = document.getElementById('payFilter');

    function renderPayments() {
      const q = invSearch.value.trim().toLowerCase();
      const st = payFilter.value;
      const filtered = payments.filter(p => (!q || p.inv.toLowerCase().includes(q) || p.so.toLowerCase().includes(q)) && (st === 'all' || p.status === st));

      payBody.innerHTML = '';
      filtered.forEach(p => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap" data-design-text-token="mono-sm">${p.inv}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <a href="../OPERATIONS/salesdetails.html" class="font-mono text-mono-sm text-on-surface-card hover:text-primary hover:underline" data-design-text-token="mono-sm">${p.so}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${p.date}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${p.method}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${p.amount}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md whitespace-nowrap ${p.status === 'Paid' ? 'text-primary' : 'text-on-surface-card'}" data-design-text-token="label-md">${p.status}</td>
        `;
        payBody.appendChild(tr);
      });
    }

    invSearch.addEventListener('input', renderPayments);
    payFilter.addEventListener('change', renderPayments);
    renderPayments();
