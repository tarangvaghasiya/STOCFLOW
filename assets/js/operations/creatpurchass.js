/* Page behaviour: OPERATIONS/creatpurchass.html */

const suppliers = {
      'TechWorld Supplies': { contact: '+91 98250 44120', address: '18 Electronics Hub, SG Highway, Ahmedabad', gst: '24AABCT1234F1Z5' },
      'Digital Traders': { contact: '+91 98980 22310', address: '42 Commerce House, Vadodara', gst: '24AABCD5678G1Z2' },
      'Global Electronics': { contact: '+91 97240 88912', address: 'Plot 9, Infocity, Gandhinagar', gst: '24AABCG9012H1Z8' }
    };

    const catalog = [
      { sku: 'WM102', name: 'Wireless Mouse', price: 650, gst: 18 },
      { sku: 'KB205', name: 'Mechanical Keyboard', price: 2400, gst: 18 },
      { sku: 'MN301', name: 'Monitor 27"', price: 14500, gst: 18 },
      { sku: 'UH410', name: 'USB Hub', price: 850, gst: 18 },
      { sku: 'LS510', name: 'Laptop Stand', price: 1100, gst: 12 }
    ];

    let lines = [
      { sku: 'WM102', qty: 20, price: 650, gst: 18 },
      { sku: 'KB205', qty: 5, price: 2400, gst: 18 }
    ];

    const supplierSelect = document.getElementById('supplierSelect');
    const supplierContact = document.getElementById('supplierContact');
    const supplierAddress = document.getElementById('supplierAddress');
    const supplierGst = document.getElementById('supplierGst');
    const lineItemsBody = document.getElementById('lineItemsBody');
    const discountInput = document.getElementById('discountInput');
    const summarySubtotal = document.getElementById('summarySubtotal');
    const summaryGst = document.getElementById('summaryGst');
    const summaryGrand = document.getElementById('summaryGrand');
    const formBanner = document.getElementById('formBanner');

    function syncSupplier() {
      const s = suppliers[supplierSelect.value];
      supplierContact.value = s.contact;
      supplierAddress.value = s.address;
      supplierGst.value = s.gst;
    }

    function recalcTotals() {
      let sub = 0;
      let gstAmt = 0;
      lines.forEach(l => {
        const lineSub = l.qty * l.price;
        sub += lineSub;
        gstAmt += (lineSub * l.gst) / 100;
      });
      const disc = Math.max(0, Number(discountInput.value) || 0);
      const grand = Math.max(0, Math.round(sub + gstAmt - disc));
      summarySubtotal.textContent = '₹' + sub.toLocaleString('en-IN');
      summaryGst.textContent = '₹' + Math.round(gstAmt).toLocaleString('en-IN');
      summaryGrand.textContent = '₹' + grand.toLocaleString('en-IN');
    }

    function renderLines() {
      lineItemsBody.innerHTML = '';
      lines.forEach((line, idx) => {
        const tr = document.createElement('tr');
        const lineTotal = line.qty * line.price;
        tr.innerHTML = `
          <td class="py-gutter-sm px-gutter-md">
            <select data-idx="${idx}" data-field="sku" aria-label="Select product" class="w-48 px-gutter-sm py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-body text-body-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
              ${catalog.map(c => `<option value="${c.sku}" ${c.sku === line.sku ? 'selected' : ''}>${c.name}</option>`).join('')}
            </select>
          </td>
          <td class="py-gutter-sm px-gutter-md font-mono text-mono-sm text-text-muted whitespace-nowrap" data-design-text-token="mono-sm">${line.sku}</td>
          <td class="py-gutter-sm px-gutter-md">
            <input data-idx="${idx}" data-field="qty" type="number" min="1" value="${line.qty}" aria-label="Quantity" class="w-20 px-gutter-sm py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md">
            <input data-idx="${idx}" data-field="price" type="number" min="1" value="${line.price}" aria-label="Purchase price" class="w-28 px-gutter-sm py-1.5 bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
          <td class="py-gutter-sm px-gutter-md font-mono text-mono-sm text-text-muted tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">${line.gst}%</td>
          <td class="py-gutter-sm px-gutter-md font-mono text-mono-sm text-on-surface-card text-right tabular-nums whitespace-nowrap" data-design-text-token="mono-sm">₹${lineTotal.toLocaleString('en-IN')}</td>
          <td class="py-gutter-sm px-gutter-md text-right">
            <button type="button" data-remove="${idx}" aria-label="Remove product row" class="text-status-warning hover:underline font-label text-label-md">Remove</button>
          </td>
        `;
        lineItemsBody.appendChild(tr);
      });

      lineItemsBody.querySelectorAll('select, input').forEach(el => {
        el.addEventListener('change', () => {
          const i = Number(el.getAttribute('data-idx'));
          const f = el.getAttribute('data-field');
          if (f === 'sku') {
            const prod = catalog.find(c => c.sku === el.value);
            lines[i].sku = prod.sku;
            lines[i].price = prod.price;
            lines[i].gst = prod.gst;
            renderLines();
          } else {
            lines[i][f] = Math.max(1, Number(el.value) || 1);
            renderLines();
          }
        });
      });

      lineItemsBody.querySelectorAll('[data-remove]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (lines.length > 1) {
            lines.splice(Number(btn.getAttribute('data-remove')), 1);
            renderLines();
          }
        });
      });

      recalcTotals();
    }

    document.getElementById('addLineBtn').addEventListener('click', () => {
      lines.push({ sku: 'UH410', qty: 10, price: 850, gst: 18 });
      renderLines();
    });

    supplierSelect.addEventListener('change', syncSupplier);
    discountInput.addEventListener('input', recalcTotals);

    document.getElementById('saveDraftBtn').addEventListener('click', () => {
      formBanner.textContent = `${document.getElementById('poNumber').value} saved as Draft. Warehouse stock remains unchanged.`;
      formBanner.className = 'rounded-lg p-gutter-md border border-border bg-surface-card text-on-surface-card font-body text-body-sm';
    });

    document.getElementById('confirmOrderBtn').addEventListener('click', () => {
      formBanner.textContent = `${document.getElementById('poNumber').value} confirmed for ${supplierSelect.value}. Ready to receive products at ${document.getElementById('destWarehouse').value}.`;
      formBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
    });

    syncSupplier();
    renderLines();
