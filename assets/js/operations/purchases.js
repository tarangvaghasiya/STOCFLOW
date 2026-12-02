/* Page behaviour: OPERATIONS/purchases.html */

const orders = [
      { id: 'PO-1001', supplier: 'TechWorld Supplies', orderDate: '2026-12-01', orderDateLabel: '01 Dec 2026', deliveryLabel: '04 Dec 2026', total: '₹25,000', payment: 'Partial', status: 'Confirmed' },
      { id: 'PO-1002', supplier: 'Digital Traders', orderDate: '2026-12-02', orderDateLabel: '02 Dec 2026', deliveryLabel: '05 Dec 2026', total: '₹18,500', payment: 'Pending', status: 'Partially Received' },
      { id: 'PO-1003', supplier: 'Global Electronics', orderDate: '2026-12-02', orderDateLabel: '02 Dec 2026', deliveryLabel: '06 Dec 2026', total: '₹42,000', payment: 'Paid', status: 'Received' },
      { id: 'PO-1004', supplier: 'Apex Components', orderDate: '2026-12-02', orderDateLabel: '02 Dec 2026', deliveryLabel: '08 Dec 2026', total: '₹14,200', payment: 'Pending', status: 'Draft' },
      { id: 'PO-1005', supplier: 'TechWorld Supplies', orderDate: '2026-11-28', orderDateLabel: '28 Nov 2026', deliveryLabel: '01 Dec 2026', total: '₹9,800', payment: 'Pending', status: 'Cancelled' }
    ];

    const tbody = document.getElementById('poTableBody');
    const emptyState = document.getElementById('emptyState');
    const poSearch = document.getElementById('poSearch');
    const supplierFilter = document.getElementById('supplierFilter');
    const statusFilter = document.getElementById('statusFilter');
    const dateFilter = document.getElementById('dateFilter');
    const cancelModal = document.getElementById('cancelModal');
    const cancelModalBody = document.getElementById('cancelModalBody');
    let pendingCancelId = null;

    function statusClass(status) {
      if (status === 'Received') return 'bg-primary-tint text-on-primary-tint';
      if (status === 'Confirmed' || status === 'Partially Received') return 'bg-surface-subtle text-on-surface-card';
      if (status === 'Cancelled') return 'bg-status-warning-tint text-status-warning';
      return 'bg-surface-subtle text-text-muted';
    }

    function paymentClass(payment) {
      if (payment === 'Paid') return 'text-primary';
      if (payment === 'Partial') return 'text-on-surface-card';
      return 'text-text-muted';
    }

    function renderTable() {
      const q = poSearch.value.trim().toLowerCase();
      const sup = supplierFilter.value;
      const st = statusFilter.value;
      const dt = dateFilter.value;

      const filtered = orders.filter(o => {
        const matchQ = !q || o.id.toLowerCase().includes(q) || o.supplier.toLowerCase().includes(q);
        const matchSup = sup === 'all' || o.supplier === sup;
        const matchSt = st === 'all' || o.status === st;
        const matchDt = !dt || o.orderDate === dt;
        return matchQ && matchSup && matchSt && matchDt;
      });

      tbody.innerHTML = '';
      if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
      }
      emptyState.classList.add('hidden');

      filtered.forEach(o => {
        const canReceive = o.status === 'Confirmed' || o.status === 'Partially Received';
        const canCancel = o.status !== 'Received' && o.status !== 'Cancelled';
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap">
            <a href="purchasesdetalis.html" class="hover:underline" data-design-text-token="mono-sm">${o.id}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${o.supplier}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${o.orderDateLabel}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${o.deliveryLabel}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${o.total}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md whitespace-nowrap ${paymentClass(o.payment)}" data-design-text-token="label-md">${o.payment}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <span class="inline-flex items-center px-2 py-0.5 rounded font-label text-label-md ${statusClass(o.status)}" data-design-text-token="label-md">${o.status}</span>
          </td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-gutter-md">
              <a href="purchasesdetalis.html" class="font-label text-label-md text-on-surface-card hover:text-primary" data-design-text-token="label-md">View</a>
              <a href="creatpurchass.html" class="font-label text-label-md text-on-surface-card hover:text-primary" data-design-text-token="label-md">Edit</a>
              ${canReceive ? `<a href="purchasesreceive.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">Receive</a>` : ''}
              ${canCancel ? `<button type="button" data-cancel-id="${o.id}" class="font-label text-label-md text-status-warning hover:underline" data-design-text-token="label-md">Cancel</button>` : ''}
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });

      tbody.querySelectorAll('[data-cancel-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          pendingCancelId = btn.getAttribute('data-cancel-id');
          cancelModalBody.textContent = `Cancel purchase order ${pendingCancelId}? This action cannot be undone.`;
          cancelModal.classList.remove('hidden');
        });
      });
    }

    [poSearch, supplierFilter, statusFilter, dateFilter].forEach(el => {
      el.addEventListener('input', renderTable);
      el.addEventListener('change', renderTable);
    });

    document.getElementById('clearFiltersBtn').addEventListener('click', () => {
      poSearch.value = '';
      supplierFilter.value = 'all';
      statusFilter.value = 'all';
      dateFilter.value = '';
      renderTable();
    });

    document.getElementById('dismissCancelBtn').addEventListener('click', () => {
      pendingCancelId = null;
      cancelModal.classList.add('hidden');
    });

    document.getElementById('confirmCancelBtn').addEventListener('click', () => {
      if (pendingCancelId) {
        const target = orders.find(o => o.id === pendingCancelId);
        if (target) target.status = 'Cancelled';
        pendingCancelId = null;
      }
      cancelModal.classList.add('hidden');
      renderTable();
    });

    renderTable();
