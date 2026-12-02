/* Page behaviour: OPERATIONS/sales.html */

const orders = [
      { id: 'SO-2001', customer: 'Rahul Electronics', orderDate: '2026-12-01', orderDateLabel: '01 Dec 2026', deliveryLabel: '03 Dec 2026', total: '₹15,000', payment: 'Partial', status: 'Confirmed' },
      { id: 'SO-2002', customer: 'Modern Office Store', orderDate: '2026-12-02', orderDateLabel: '02 Dec 2026', deliveryLabel: '04 Dec 2026', total: '₹22,500', payment: 'Pending', status: 'Ready for Delivery' },
      { id: 'SO-2003', customer: 'Digital Solutions', orderDate: '2026-12-02', orderDateLabel: '02 Dec 2026', deliveryLabel: '05 Dec 2026', total: '₹32,000', payment: 'Paid', status: 'Delivered' },
      { id: 'SO-2004', customer: 'Metro Peripherals', orderDate: '2026-12-02', orderDateLabel: '02 Dec 2026', deliveryLabel: '06 Dec 2026', total: '₹11,400', payment: 'Pending', status: 'Draft' },
      { id: 'SO-2005', customer: 'Rahul Electronics', orderDate: '2026-11-29', orderDateLabel: '29 Nov 2026', deliveryLabel: '01 Dec 2026', total: '₹8,200', payment: 'Pending', status: 'Processing' }
    ];

    const tbody = document.getElementById('soTableBody');
    const emptyState = document.getElementById('emptyState');
    const soSearch = document.getElementById('soSearch');
    const customerFilter = document.getElementById('customerFilter');
    const statusFilter = document.getElementById('statusFilter');
    const dateFilter = document.getElementById('dateFilter');
    const cancelModal = document.getElementById('cancelModal');
    const cancelModalBody = document.getElementById('cancelModalBody');
    let pendingCancelId = null;

    function statusClass(status) {
      if (status === 'Delivered') return 'bg-primary-tint text-on-primary-tint';
      if (status === 'Confirmed' || status === 'Processing' || status === 'Ready for Delivery') return 'bg-surface-subtle text-on-surface-card';
      if (status === 'Cancelled') return 'bg-status-warning-tint text-status-warning';
      return 'bg-surface-subtle text-text-muted';
    }

    function renderTable() {
      const q = soSearch.value.trim().toLowerCase();
      const cust = customerFilter.value;
      const st = statusFilter.value;
      const dt = dateFilter.value;

      const filtered = orders.filter(o => {
        return (!q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q)) &&
               (cust === 'all' || o.customer === cust) &&
               (st === 'all' || o.status === st) &&
               (!dt || o.orderDate === dt);
      });

      tbody.innerHTML = '';
      if (filtered.length === 0) {
        emptyState.classList.remove('hidden');
        return;
      }
      emptyState.classList.add('hidden');

      filtered.forEach(o => {
        const canDeliver = o.status === 'Confirmed' || o.status === 'Processing' || o.status === 'Ready for Delivery';
        const canConfirm = o.status === 'Draft';
        const canCancel = o.status !== 'Delivered' && o.status !== 'Cancelled';

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap">
            <a href="salesdetails.html" class="hover:underline" data-design-text-token="mono-sm">${o.id}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${o.customer}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${o.orderDateLabel}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${o.deliveryLabel}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${o.total}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md text-on-surface-card whitespace-nowrap" data-design-text-token="label-md">${o.payment}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <span class="inline-flex items-center px-2 py-0.5 rounded font-label text-label-md ${statusClass(o.status)}" data-design-text-token="label-md">${o.status}</span>
          </td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-gutter-md">
              <a href="salesdetails.html" class="font-label text-label-md text-on-surface-card hover:text-primary" data-design-text-token="label-md">View</a>
              <a href="salesordercreat.html" class="font-label text-label-md text-on-surface-card hover:text-primary" data-design-text-token="label-md">Edit</a>
              ${canConfirm ? `<button type="button" data-confirm-id="${o.id}" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">Confirm</button>` : ''}
              ${canDeliver ? `<a href="salesorder.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">Deliver</a>` : ''}
              ${canCancel ? `<button type="button" data-cancel-id="${o.id}" class="font-label text-label-md text-status-warning hover:underline" data-design-text-token="label-md">Cancel</button>` : ''}
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });

      tbody.querySelectorAll('[data-confirm-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const target = orders.find(o => o.id === btn.getAttribute('data-confirm-id'));
          if (target) target.status = 'Confirmed';
          renderTable();
        });
      });

      tbody.querySelectorAll('[data-cancel-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          pendingCancelId = btn.getAttribute('data-cancel-id');
          cancelModalBody.textContent = `Cancel ${pendingCancelId}? Any stock reservations for this order will be released.`;
          cancelModal.classList.remove('hidden');
        });
      });
    }

    [soSearch, customerFilter, statusFilter, dateFilter].forEach(el => {
      el.addEventListener('input', renderTable);
      el.addEventListener('change', renderTable);
    });

    document.getElementById('clearFiltersBtn').addEventListener('click', () => {
      soSearch.value = '';
      customerFilter.value = 'all';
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
