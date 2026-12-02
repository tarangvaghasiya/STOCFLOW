/* Page behaviour: WORKSPACE/customer.html */

let customers = [
      { id: 'CUS001', name: 'Rahul Electronics', phone: '+91 98250 11223', email: 'orders@rahulelectronics.in', type: 'Business', city: 'Ahmedabad', orders: 24, totalValueNum: 485000, totalValue: '₹4,85,000', status: 'Active' },
      { id: 'CUS002', name: 'Modern Office Store', phone: '+91 98980 33445', email: 'procurement@modernoffice.in', type: 'Business', city: 'Gandhinagar', orders: 18, totalValueNum: 342000, totalValue: '₹3,42,000', status: 'Active' },
      { id: 'CUS003', name: 'Amit Patel', phone: '+91 97240 55667', email: 'amit.patel@kalolmail.in', type: 'Individual', city: 'Kalol', orders: 6, totalValueNum: 68500, totalValue: '₹68,500', status: 'Active' },
      { id: 'CUS004', name: 'Digital Solutions', phone: '+91 98245 77889', email: 'accounts@digitalsolutions.in', type: 'Business', city: 'Surat', orders: 15, totalValueNum: 295000, totalValue: '₹2,95,000', status: 'Active' },
      { id: 'CUS005', name: 'Apex Traders', phone: '+91 98790 99001', email: 'info@apextraders.in', type: 'Business', city: 'Ahmedabad', orders: 0, totalValueNum: 0, totalValue: '₹0', status: 'Inactive' }
    ];

    const cusTableBody = document.getElementById('cusTableBody');
    const cusSearch = document.getElementById('cusSearch');
    const typeFilter = document.getElementById('typeFilter');
    const cityFilter = document.getElementById('cityFilter');
    const statusFilter = document.getElementById('statusFilter');
    const sortSelect = document.getElementById('sortSelect');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const actionBanner = document.getElementById('actionBanner');
    const paginationInfo = document.getElementById('paginationInfo');

    function showBanner(msg, isError) {
      actionBanner.textContent = msg;
      actionBanner.className = isError
        ? 'rounded-lg p-gutter-md border font-body text-body-sm bg-status-warning-tint text-status-warning border-status-warning/20'
        : 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    }

    function renderTable() {
      const q = cusSearch.value.trim().toLowerCase();
      const tp = typeFilter.value;
      const ct = cityFilter.value;
      const st = statusFilter.value;
      const sort = sortSelect.value;

      let filtered = customers.filter(c => {
        const matchesQ = !q || c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone.includes(q);
        const matchesTp = tp === 'all' || c.type === tp;
        const matchesCt = ct === 'all' || c.city === ct;
        const matchesSt = st === 'all' || c.status === st;
        return matchesQ && matchesTp && matchesCt && matchesSt;
      });

      if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
      else if (sort === 'sales') filtered.sort((a, b) => b.totalValueNum - a.totalValueNum);
      else filtered.sort((a, b) => a.id.localeCompare(b.id));

      cusTableBody.innerHTML = '';
      filtered.forEach(c => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <a href="customerdetails.html" class="font-label text-label-lg text-on-surface-card hover:text-primary" data-design-text-token="label-lg">${c.name}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap" data-design-text-token="mono-sm">${c.id}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${c.phone}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${c.email}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${c.type}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${c.city}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${c.orders}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${c.totalValue}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <span class="px-2 py-0.5 rounded font-label text-label-md whitespace-nowrap ${c.status === 'Active' ? 'bg-primary-tint text-on-primary-tint' : 'bg-surface-subtle text-text-muted'}" data-design-text-token="label-md">${c.status}</span>
          </td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-gutter-md">
              <a href="customerdetails.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">View Details</a>
              <a href="customeradd.html" class="font-label text-label-md text-on-surface-card hover:underline" data-design-text-token="label-md">Edit</a>
              <button type="button" data-delete-id="${c.id}" class="font-label text-label-md text-status-warning hover:underline" data-design-text-token="label-md">Delete</button>
            </div>
          </td>
        `;
        cusTableBody.appendChild(tr);
      });

      paginationInfo.textContent = filtered.length === 0
        ? 'No matching customers found'
        : `Showing 1–${filtered.length} of 420 customers`;
    }

    cusTableBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-delete-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-delete-id');
      const cus = customers.find(c => c.id === id);
      if (!cus) return;
      if (cus.orders > 0) {
        showBanner(`Cannot delete ${cus.name} (${cus.id}) because ${cus.orders} linked sales orders exist. Deactivate the customer account instead.`, true);
        return;
      }
      customers = customers.filter(c => c.id !== id);
      showBanner(`${cus.name} (${cus.id}) was removed.`, false);
      renderTable();
    });

    [cusSearch, typeFilter, cityFilter, statusFilter, sortSelect].forEach(el => {
      el.addEventListener('input', renderTable);
      el.addEventListener('change', renderTable);
    });

    resetFiltersBtn.addEventListener('click', () => {
      cusSearch.value = '';
      typeFilter.value = 'all';
      cityFilter.value = 'all';
      statusFilter.value = 'all';
      sortSelect.value = 'id';
      actionBanner.className = 'hidden';
      renderTable();
    });

    renderTable();
