/* Page behaviour: WORKSPACE/warehousestocktran.html */

(function () {
      const form = document.getElementById('trf-form');
      const src = document.getElementById('trf-src');
      const dst = document.getElementById('trf-dst');
      const prod = document.getElementById('trf-prod');
      const avail = document.getElementById('trf-avail');
      const qty = document.getElementById('trf-qty');
      const errSame = document.getElementById('err-same-wh');
      const errQty = document.getElementById('err-qty');
      const success = document.getElementById('trf-success');
      const summary = document.getElementById('trf-live-summary');
      const tbody = document.getElementById('trf-history-body');

      function updateAvail() {
        const opt = prod.options[prod.selectedIndex];
        avail.value = opt.dataset.avail + ' units';
        summary.textContent = 'Source: ' + opt.dataset.avail + ' · Dest: ' + opt.dataset.dest;
      }
      prod.addEventListener('change', updateAvail);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const opt = prod.options[prod.selectedIndex];
        const a = Number(opt.dataset.avail);
        const d = Number(opt.dataset.dest);
        const q = Number(qty.value);
        const same = src.value === dst.value;
        const badQty = !(q > 0 && q <= a);

        errSame.classList.toggle('hidden', !same);
        errQty.classList.toggle('hidden', !badQty);

        if (same || badQty) {
          success.textContent = '';
          return;
        }

        opt.dataset.avail = String(a - q);
        opt.dataset.dest = String(d + q);
        updateAvail();
        success.textContent = 'Transfer confirmed: ' + q + ' units moved to ' + dst.value + '.';

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-surface';
        tr.innerHTML = '<td class="py-gutter-md px-gutter-xl font-mono text-mono-sm text-on-surface-card">TRF-205</td>' +
          '<td class="py-gutter-md px-gutter-lg font-label text-label-lg text-on-surface-card">' + opt.textContent.split(' (')[0] + '</td>' +
          '<td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted">' + src.value + '</td>' +
          '<td class="py-gutter-md px-gutter-lg font-body text-body-sm text-text-muted">' + dst.value + '</td>' +
          '<td class="py-gutter-md px-gutter-lg font-mono text-mono-sm text-on-surface-card tabular-nums text-right">' + q + '</td>' +
          '<td class="py-gutter-md px-gutter-xl font-body text-body-sm text-text-muted">Dec 1, 2026</td>';
        tbody.prepend(tr);
      });
    })();
