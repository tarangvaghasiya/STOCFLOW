/* Page behaviour: WORKSPACE/suppliers.html */

let suppliers = [
      { id: 'SUP001', name: 'TechWorld Supplies', contact: 'Raj Patel', phone: '+91 98250 44120', email: 'sales@techworld.in', city: 'Ahmedabad', purchases: 342000, poCount: 28, status: 'Active' },
      { id: 'SUP002', name: 'Digital Traders', contact: 'Amit Shah', phone: '+91 98980 22310', email: 'orders@digitaltraders.in', city: 'Gandhinagar', purchases: 218500, poCount: 19, status: 'Active' },
      { id: 'SUP003', name: 'Global Electronics', contact: 'Neha Mehta', phone: '+91 97240 88912', email: 'supply@globalelec.in', city: 'Surat', purchases: 195000, poCount: 15, status: 'Active' },
      { id: 'SUP004', name: 'Modern Wholesale', contact: 'Karan Desai', phone: '+91 98245 77100', email: 'karan@modernwholesale.in', city: 'Vadodara', purchases: 89500, poCount: 7, status: 'Inactive' },
      { id: 'SUP005', name: 'Apex Peripherals', contact: 'Sonal Joshi', phone: '+91 99090 11223', email: 'contact@apexperipherals.in', city: 'Ahmedabad', purchases: 0, poCount: 0, status: 'Active' }
    ];

    const tbody = document.getElementById('supTableBody');
    const actionBanner = document.getElementById('actionBanner');
    const supSearch = document.getElementById('supSearch');
    const statusFilter = document.getElementById('statusFilter');
    const cityFilter = document.getElementById('cityFilter');
    const sortSelect = document.getElementById('sortSelect');

    function renderTable() {
      const q = supSearch.value.trim().toLowerCase();
      const st = statusFilter.value;
      const city = cityFilter.value;
      const sortBy = sortSelect.value;

      let filtered = suppliers.filter(s => {
        return (!q || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.contact.toLowerCase().includes(q)) &&
               (st === 'all' || s.status === st) &&
               (city === 'all' || s.city === city);
      });

      if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
      else if (sortBy === 'purchases') filtered.sort((a, b) => b.purchases - a.purchases);
      else filtered.sort((a, b) => a.id.localeCompare(b.id));

      tbody.innerHTML = '';
      filtered.forEach(s => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">
            <a href="supliersdetalis.html" class="hover:text-primary">${s.name}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary whitespace-nowrap" data-design-text-token="mono-sm">${s.id}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${s.contact}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-text-muted whitespace-nowrap" data-design-text-token="mono-sm">${s.phone}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${s.email}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${s.city}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">₹${s.purchases.toLocaleString('en-IN')}</td>
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <span class="inline-flex items-center px-2 py-0.5 rounded font-label text-label-md ${s.status === 'Active' ? 'bg-primary-tint text-on-primary-tint' : 'bg-surface-subtle text-text-muted'}" data-design-text-token="label-md">${s.status}</span>
          </td>
          <td class="py-gutter-md px-gutter-lg text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-gutter-md">
              <a href="supliersdetalis.html" class="font-label text-label-md text-primary hover:underline" data-design-text-token="label-md">View Details</a>
              <a href="suppliersadd.html" class="font-label text-label-md text-on-surface-card hover:text-primary" data-design-text-token="label-md">Edit</a>
              <button type="button" data-delete-id="${s.id}" class="font-label text-label-md text-status-warning hover:underline" data-design-text-token="label-md">Delete</button>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });

      document.getElementById('pageInfo').textContent = `Showing ${filtered.length} of ${suppliers.length} suppliers`;

      tbody.querySelectorAll('[data-delete-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-delete-id');
          const sup = suppliers.find(x => x.id === id);
          if (sup && sup.poCount > 0) {
            actionBanner.textContent = `Cannot delete ${sup.name} (${sup.id}) because ${sup.poCount} purchase orders are linked to this supplier. Deactivate the supplier instead.`;
            actionBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
            return;
          }
          suppliers = suppliers.filter(x => x.id !== id);
          actionBanner.textContent = `Supplier ${sup.name} (${sup.id}) removed.`;
          actionBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
          renderTable();
        });
      });
    }

    [supSearch, statusFilter, cityFilter, sortSelect].forEach(el => {
      el.addEventListener('input', renderTable);
      el.addEventListener('change', renderTable);
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
      supSearch.value = '';
      statusFilter.value = 'all';
      cityFilter.value = 'all';
      sortSelect.value = 'id';
      renderTable();
    });

    renderTable();
