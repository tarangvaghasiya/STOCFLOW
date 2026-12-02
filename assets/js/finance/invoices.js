/* Page behaviour: FINANCE/invoices.html */

const invoices = [
      { id: 'INV-2041', customer: 'Rahul Electronics', so: 'SO-1001', date: '01 Dec 2026', month: 'dec', due: '31 Dec 2026', total: '₹45,000', paid: '₹25,000', balance: '₹20,000', status: 'Partially Paid', payStatus: 'Partial' },
      { id: 'INV-2038', customer: 'Modern Office Store', so: 'SO-0996', date: '28 Nov 2026', month: 'nov', due: '12 Dec 2026', total: '₹78,500', paid: '₹0', balance: '₹78,500', status: 'Issued', payStatus: 'Pending' },
      { id: 'INV-2029', customer: 'Digital Solutions', so: 'SO-0990', date: '15 Nov 2026', month: 'nov', due: '25 Nov 2026', total: '₹62,000', paid: '₹0', balance: '₹62,000', status: 'Overdue', payStatus: 'Overdue' },
      { id: 'INV-2019', customer: 'Rahul Electronics', so: 'SO-0988', date: '22 Nov 2026', month: 'nov', due: '22 Dec 2026', total: '₹92,000', paid: '₹92,000', balance: '₹0', status: 'Paid', payStatus: 'Paid' },
      { id: 'INV-2012', customer: 'Amit Patel', so: 'SO-0981', date: '10 Nov 2026', month: 'nov', due: '25 Nov 2026', total: '₹18,400', paid: '₹18,400', balance: '₹0', status: 'Paid', payStatus: 'Paid' }
    ];

    const invTableBody = document.getElementById('invTableBody');
    const emptyState = document.getElementById('emptyState');
    const invSearch = document.getElementById('invSearch');
    const statusFilter = document.getElementById('statusFilter');
    const payFilter = document.getElementById('payFilter');
    const dateFilter = document.getElementById('dateFilter');
    const resetBtn = document.getElementById('resetBtn');
    const exportBtn = document.getElementById('exportBtn');
    const actionBanner = document.getElementById('actionBanner');

    function statusClass(payStatus) {
      if (payStatus === 'Paid') return 'bg-primary-tint text-on-primary-tint';
      if (payStatus === 'Overdue') return 'bg-status-warning-tint text-status-warning';
      return 'bg-surface-subtle text-on-surface-subtle';
    }

    function renderTable() {
      const q = invSearch.value.trim().toLowerCase();
      const st = statusFilter.value;
      const pf = payFilter.value;
      const df = dateFilter.value;

      const filtered = invoices.filter(inv => {
        const matchQ = !q || inv.id.toLowerCase().includes(q) || inv.customer.toLowerCase().includes(q) || inv.so.toLowerCase().includes(q);
        const matchSt = st === 'all' || inv.status === st;
        const matchPf = pf === 'all' || inv.payStatus === pf;
        const matchDf = df === 'all' || inv.month === df;
        return matchQ && matchSt && matchPf && matchDf;
      });

      invTableBody.innerHTML = '';
      if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
      }
      emptyState.classList.add('hidden');

      filtered.forEach(inv => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <a href="invoicedetails.html" class="font-mono text-mono-sm text-primary hover:underline" data-design-text-token="mono-sm">${inv.id}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${inv.customer}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <a href="../OPERATIONS/salesdetails.html" class="font-mono text-mono-sm text-on-surface-card hover:text-primary hover:underline" data-design-text-token="mono-sm">${inv.so}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${inv.date}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${inv.due}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${inv.total}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${inv.paid}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${inv.balance}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <span class="px-2 py-0.5 rounded font-label text-label-md whitespace-nowrap ${statusClass(inv.payStatus)}" data-design-text-token="label-md">${inv.payStatus}</span>
          </td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-gutter-md">
              <a href="invoicedetails.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">View</a>
              <a href="invoicepreview.html" class="font-label text-label-md text-on-surface-card hover:underline" data-design-text-token="label-md">Preview</a>
              <a href="invoicecreat.html" class="font-label text-label-md text-on-surface-card hover:underline" data-design-text-token="label-md">Edit</a>
            </div>
          </td>
        `;
        invTableBody.appendChild(tr);
      });
    }

    exportBtn.addEventListener('click', () => {
      actionBanner.textContent = 'Invoice ledger prepared for export. Use the canvas Export action or view individual printable invoices.';
      actionBanner.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    });

    [invSearch, statusFilter, payFilter, dateFilter].forEach(el => {
      el.addEventListener('input', renderTable);
      el.addEventListener('change', renderTable);
    });

    resetBtn.addEventListener('click', () => {
      invSearch.value = '';
      statusFilter.value = 'all';
      payFilter.value = 'all';
      dateFilter.value = 'all';
      actionBanner.className = 'hidden';
      renderTable();
    });

    renderTable();
