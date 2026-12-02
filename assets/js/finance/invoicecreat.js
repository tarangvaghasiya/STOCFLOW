/* Page behaviour: FINANCE/invoicecreat.html */

let items = [
      { name: 'Wireless Mouse', sku: 'WM10', qty: 10, price: 850, discount: 500, gst: 18 },
      { name: 'Mechanical Keyboard', sku: 'MK40', qty: 8, price: 3200, discount: 1000, gst: 18 },
      { name: 'USB-C Hub 7-in-1', sku: 'UH70', qty: 6, price: 1450, discount: 0, gst: 18 }
    ];

    const lineItemsBody = document.getElementById('lineItemsBody');
    const subtotalVal = document.getElementById('subtotalVal');
    const discountVal = document.getElementById('discountVal');
    const gstVal = document.getElementById('gstVal');
    const grandTotalVal = document.getElementById('grandTotalVal');
    const addRowBtn = document.getElementById('addRowBtn');
    const invoiceForm = document.getElementById('invoiceForm');
    const saveDraftBtn = document.getElementById('saveDraftBtn');
    const formAlert = document.getElementById('formAlert');

    function formatINR(num) {
      return '₹' + Math.round(num).toLocaleString('en-IN');
    }

    function recalc() {
      let sub = 0, disc = 0, gst = 0;
      items.forEach(it => {
        const lineBase = it.qty * it.price;
        const taxable = Math.max(0, lineBase - it.discount);
        const tax = taxable * (it.gst / 100);
        sub += lineBase;
        disc += it.discount;
        gst += tax;
      });
      subtotalVal.textContent = formatINR(sub);
      discountVal.textContent = '-' + formatINR(disc);
      gstVal.textContent = formatINR(gst);
      grandTotalVal.textContent = formatINR(sub - disc + gst);
    }

    function renderRows() {
      lineItemsBody.innerHTML = '';
      items.forEach((it, idx) => {
        const taxable = Math.max(0, it.qty * it.price - it.discount);
        const tax = taxable * (it.gst / 100);
        const lineTotal = taxable + tax;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="py-gutter-sm px-gutter-md">
            <input type="text" data-idx="${idx}" data-field="name" value="${it.name}" class="w-44 px-2 py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-body text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md">
            <input type="text" data-idx="${idx}" data-field="sku" value="${it.sku}" class="w-20 px-2 py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md text-right">
            <input type="number" min="1" data-idx="${idx}" data-field="qty" value="${it.qty}" class="w-16 text-right px-2 py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md text-right">
            <input type="number" min="0" data-idx="${idx}" data-field="price" value="${it.price}" class="w-24 text-right px-2 py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md text-right">
            <input type="number" min="0" data-idx="${idx}" data-field="discount" value="${it.discount}" class="w-20 text-right px-2 py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md text-right">
            <input type="number" min="0" max="28" data-idx="${idx}" data-field="gst" value="${it.gst}" class="w-16 text-right px-2 py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md text-right font-mono text-mono-sm text-text-muted tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${formatINR(tax)}</td>
          <td class="py-gutter-sm px-gutter-md text-right font-mono text-mono-sm text-on-surface-card tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${formatINR(lineTotal)}</td>
          <td class="py-gutter-sm px-gutter-md text-right">
            <button type="button" data-remove="${idx}" aria-label="Remove row" class="text-status-warning hover:underline font-label text-label-md" data-design-text-token="label-md">Remove</button>
          </td>
        `;
        lineItemsBody.appendChild(tr);
      });
      recalc();
    }

    lineItemsBody.addEventListener('input', (e) => {
      const idx = Number(e.target.getAttribute('data-idx'));
      const field = e.target.getAttribute('data-field');
      if (Number.isNaN(idx) || !field) return;
      items[idx][field] = (field === 'name' || field === 'sku') ? e.target.value : Number(e.target.value || 0);
      renderRows();
    });

    lineItemsBody.addEventListener('click', (e) => {
      const rem = e.target.getAttribute('data-remove');
      if (rem === null) return;
      items.splice(Number(rem), 1);
      renderRows();
    });

    addRowBtn.addEventListener('click', () => {
      items.push({ name: 'Laptop Stand', sku: 'LS20', qty: 1, price: 1800, discount: 0, gst: 18 });
      renderRows();
    });

    function showNotice(msg, isErr) {
      formAlert.textContent = msg;
      formAlert.className = isErr
        ? 'rounded-lg p-gutter-md border font-body text-body-sm bg-status-warning-tint text-status-warning border-status-warning/20'
        : 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    }

    saveDraftBtn.addEventListener('click', () => {
      showNotice('Invoice INV-2045 saved as Draft.', false);
    });

    invoiceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (items.length === 0) {
        showNotice('Please add at least one product line item before issuing the invoice.', true);
        return;
      }
      showNotice(`Invoice INV-2045 issued for ${document.getElementById('customerSelect').value} (${grandTotalVal.textContent}).`, false);
    });

    renderRows();
