/* Page behaviour: WORKSPACE/warehouse.html */

(function () {
      const search = document.getElementById('wh-search');
      const loc = document.getElementById('wh-location');
      const cards = Array.from(document.querySelectorAll('.wh-card'));
      const count = document.getElementById('wh-count');
      const empty = document.getElementById('wh-empty');
      const resetBtn = document.getElementById('wh-reset-btn');
      const modal = document.getElementById('wh-del-modal');
      const desc = document.getElementById('wh-del-desc');
      let targetCard = null;

      function filter() {
        const q = search.value.trim().toLowerCase();
        const l = loc.value;
        let shown = 0;
        cards.forEach(function (c) {
          if (c.dataset.deleted === 'true') { c.classList.add('hidden'); return; }
          const matchQ = !q || c.dataset.name.toLowerCase().includes(q) || c.dataset.code.toLowerCase().includes(q);
          const matchL = l === 'all' || c.dataset.location === l;
          const ok = matchQ && matchL;
          c.classList.toggle('hidden', !ok);
          if (ok) shown++;
        });
        empty.classList.toggle('hidden', shown > 0);
        count.textContent = 'Showing ' + shown + ' warehouse' + (shown === 1 ? '' : 's');
      }

      [search, loc].forEach(function (el) {
        el.addEventListener('input', filter);
        el.addEventListener('change', filter);
      });
      resetBtn.addEventListener('click', function () { search.value = ''; loc.value = 'all'; filter(); });

      document.querySelectorAll('.wh-del-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          targetCard = btn.closest('.wh-card');
          desc.textContent = 'Are you sure you want to delete ' + btn.dataset.whName + '? Ensure all active stock has been transferred first.';
          modal.classList.remove('hidden');
        });
      });
      document.getElementById('wh-del-cancel').addEventListener('click', function () { modal.classList.add('hidden'); targetCard = null; });
      document.getElementById('wh-del-confirm').addEventListener('click', function () {
        if (targetCard) { targetCard.dataset.deleted = 'true'; filter(); }
        modal.classList.add('hidden'); targetCard = null;
      });
    })();
