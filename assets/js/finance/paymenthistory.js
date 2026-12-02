/* Page behaviour: FINANCE/paymenthistory.html */

const data = {
      customer: [
        { id: 'PAY-8812', date: '01 Dec 2026', party: 'Rahul Electronics', doc: 'INV-2041', method: 'Bank Transfer', amount: '₹25,000', status: 'Completed' },
        { id: 'PAY-8804', date: '28 Nov 2026', party: 'Modern Office Store', doc: 'INV-2038', method: 'Cheque', amount: '₹35,000', status: 'Pending' },
        { id: 'PAY-8795', date: '23 Nov 2026', party: 'Rahul Electronics', doc: 'INV-2019', method: 'Bank Transfer', amount: '₹92,000', status: 'Completed' }
      ],
      supplier: [
        { id: 'PAY-8809', date: '30 Nov 2026', party: 'TechWorld Supplies', doc: 'PO-1001', method: 'Bank Transfer', amount: '₹10,000', status: 'Completed' },
        { id: 'PAY-8798', date: '24 Nov 2026', party: 'Digital Traders', doc: 'PO-0992', method: 'UPI', amount: '₹48,500', status: 'Completed' },
        { id: 'PAY-8782', date: '18 Nov 2026', party: 'Global Electronics', doc: 'PO-0984', method: 'Bank Transfer', amount: '₹64,000', status: 'Completed' }
      ]
    };

    let activeTab = 'customer';
    const tabCustomer = document.getElementById('tabCustomer');
    const tabSupplier = document.getElementById('tabSupplier');
    const partySearch = document.getElementById('partySearch');
    const methodFilter = document.getElementById('methodFilter');
    const partyColHeader = document.getElementById('partyColHeader');
    const histBody = document.getElementById('histBody');

    function render() {
      const q = partySearch.value.trim().toLowerCase();
      const mt = methodFilter.value;
      partyColHeader.textContent = activeTab === 'customer' ? 'Customer' : 'Supplier';

      const rows = data[activeTab].filter(r => (!q || r.party.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)) && (mt === 'all' || r.method === mt));
      histBody.innerHTML = '';
      rows.forEach(r => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface-subtle/40 transition-colors duration-state-change';
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg whitespace-nowrap">
            <a href="paymentdetails.html" class="font-mono text-mono-sm text-primary hover:underline" data-design-text-token="mono-sm">${r.id}</a>
          </td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted whitespace-nowrap" data-design-text-token="body-sm">${r.date}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${r.party}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card whitespace-nowrap" data-design-text-token="mono-sm">${r.doc}</td>
          <td class="py-gutter-md px-gutter-lg font-body text-body-sm text-on-surface-card whitespace-nowrap" data-design-text-token="body-sm">${r.method}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${r.amount}</td>
          <td class="py-gutter-md px-gutter-lg font-label text-label-md whitespace-nowrap ${r.status === 'Completed' ? 'text-primary' : 'text-on-surface-card'}" data-design-text-token="label-md">${r.status}</td>
        `;
        histBody.appendChild(tr);
      });
    }

    tabCustomer.addEventListener('click', () => {
      activeTab = 'customer';
      tabCustomer.className = 'px-gutter-md py-1.5 rounded bg-primary text-on-primary font-label text-label-md whitespace-nowrap';
      tabSupplier.className = 'px-gutter-md py-1.5 rounded text-text-muted hover:text-on-surface font-label text-label-md whitespace-nowrap';
      render();
    });

    tabSupplier.addEventListener('click', () => {
      activeTab = 'supplier';
      tabSupplier.className = 'px-gutter-md py-1.5 rounded bg-primary text-on-primary font-label text-label-md whitespace-nowrap';
      tabCustomer.className = 'px-gutter-md py-1.5 rounded text-text-muted hover:text-on-surface font-label text-label-md whitespace-nowrap';
      render();
    });

    partySearch.addEventListener('input', render);
    methodFilter.addEventListener('change', render);
    render();
