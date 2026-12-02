/* Page behaviour: OPERATIONS/salesorder.html */

const deliveryItems = [
      { name: 'Wireless Mouse', sku: 'WM102', ordered: 10, reserved: 10, delivered: 0, deliverNow: 10 },
      { name: 'USB Hub', sku: 'UH410', ordered: 4, reserved: 4, delivered: 0, deliverNow: 4 }
    ];

    const tbody = document.getElementById('deliveryTableBody');
    const deliveryBanner = document.getElementById('deliveryBanner');
    const soDeliveryStatus = document.getElementById('soDeliveryStatus');

    function renderRows() {
      tbody.innerHTML = '';
      deliveryItems.forEach((item, idx) => {
        const remainingReserved = item.reserved - item.delivered;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${item.name}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-text-muted whitespace-nowrap" data-design-text-token="mono-sm">${item.sku}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums" data-design-text-token="mono-sm">${item.ordered}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary text-right tabular-nums" data-design-text-token="mono-sm">${remainingReserved}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-text-muted text-right tabular-nums" data-design-text-token="mono-sm">${item.delivered}</td>
          <td class="py-gutter-md px-gutter-lg text-right">
            <input type="number" min="0" max="${remainingReserved}" value="${item.deliverNow}" data-idx="${idx}" aria-label="Deliver now quantity for ${item.name}" class="w-24 px-gutter-sm py-1.5 text-right bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
        `;
        tbody.appendChild(tr);
      });

      tbody.querySelectorAll('input[type="number"]').forEach(inp => {
        inp.addEventListener('input', () => {
          deliveryItems[Number(inp.getAttribute('data-idx'))].deliverNow = Number(inp.value) || 0;
        });
      });
    }

    document.getElementById('deliverAllBtn').addEventListener('click', () => {
      deliveryItems.forEach(item => { item.deliverNow = item.reserved - item.delivered; });
      renderRows();
    });

    document.getElementById('confirmDeliveryBtn').addEventListener('click', () => {
      for (const item of deliveryItems) {
        const remainingReserved = item.reserved - item.delivered;
        if (item.deliverNow < 0 || item.deliverNow > remainingReserved) {
          deliveryBanner.textContent = `Cannot deliver more than reserved quantity (${remainingReserved}) for ${item.name}.`;
          deliveryBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
          return;
        }
      }

      let totalDelivered = 0;
      deliveryItems.forEach(item => {
        totalDelivered += item.deliverNow;
        item.delivered += item.deliverNow;
        item.deliverNow = 0;
      });

      if (totalDelivered === 0) {
        deliveryBanner.textContent = 'Enter at least 1 unit to confirm delivery.';
        deliveryBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
        return;
      }

      const allDelivered = deliveryItems.every(i => i.delivered === i.reserved);
      soDeliveryStatus.textContent = allDelivered ? 'Delivered' : 'Processing';
      soDeliveryStatus.className = 'font-label text-label-lg text-primary';

      deliveryBanner.textContent = `Delivered ${totalDelivered} units. Physical stock deducted from Main Warehouse — Ahmedabad.`;
      deliveryBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
      renderRows();
    });

    renderRows();
