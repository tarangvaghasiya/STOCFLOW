/* Page behaviour: OPERATIONS/purchasesreceive.html */

const receiveItems = [
      { name: 'Wireless Mouse', sku: 'WM102', ordered: 20, prevReceived: 0, newQty: 12 },
      { name: 'Mechanical Keyboard', sku: 'KB205', ordered: 4, prevReceived: 0, newQty: 4 }
    ];

    const tbody = document.getElementById('receiveTableBody');
    const receiveBanner = document.getElementById('receiveBanner');
    const poReceiveStatus = document.getElementById('poReceiveStatus');

    function renderReceiveRows() {
      tbody.innerHTML = '';
      receiveItems.forEach((item, idx) => {
        const remaining = item.ordered - item.prevReceived;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${item.name}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-text-muted whitespace-nowrap" data-design-text-token="mono-sm">${item.sku}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card text-right tabular-nums" data-design-text-token="mono-sm">${item.ordered}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-text-muted text-right tabular-nums" data-design-text-token="mono-sm">${item.prevReceived}</td>
          <td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-primary text-right tabular-nums" data-design-text-token="mono-sm">${remaining}</td>
          <td class="py-gutter-md px-gutter-lg text-right">
            <input type="number" min="0" max="${remaining}" value="${item.newQty}" data-idx="${idx}" aria-label="New receiving quantity for ${item.name}" class="w-24 px-gutter-sm py-1.5 text-right bg-surface-card text-on-surface-card border border-border rounded font-mono text-mono-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary">
          </td>
        `;
        tbody.appendChild(tr);
      });

      tbody.querySelectorAll('input[type="number"]').forEach(inp => {
        inp.addEventListener('input', () => {
          const i = Number(inp.getAttribute('data-idx'));
          receiveItems[i].newQty = Number(inp.value) || 0;
        });
      });
    }

    document.getElementById('receiveAllBtn').addEventListener('click', () => {
      receiveItems.forEach(item => {
        item.newQty = item.ordered - item.prevReceived;
      });
      renderReceiveRows();
    });

    document.getElementById('confirmReceiptBtn').addEventListener('click', () => {
      for (const item of receiveItems) {
        const remaining = item.ordered - item.prevReceived;
        if (item.newQty < 0 || item.newQty > remaining) {
          receiveBanner.textContent = `Cannot receive more than remaining quantity (${remaining}) for ${item.name}.`;
          receiveBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
          return;
        }
      }

      let totalNew = 0;
      receiveItems.forEach(item => {
        totalNew += item.newQty;
        item.prevReceived += item.newQty;
        item.newQty = 0;
      });

      if (totalNew === 0) {
        receiveBanner.textContent = 'Enter at least 1 unit to receive.';
        receiveBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
        return;
      }

      const allDone = receiveItems.every(i => i.prevReceived === i.ordered);
      poReceiveStatus.textContent = allDone ? 'Received' : 'Partially Received';
      poReceiveStatus.className = 'font-label text-label-lg text-primary';

      receiveBanner.textContent = `Received ${totalNew} units into Main Warehouse — Ahmedabad. Order status updated to ${poReceiveStatus.textContent}.`;
      receiveBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
      renderReceiveRows();
    });

    renderReceiveRows();
