/* Page behaviour: WORKSPACE/categories.html */

(function () {
      const search = document.getElementById('cat-search');
      const cards = Array.from(document.querySelectorAll('.cat-card'));
      const empty = document.getElementById('cat-empty-state');
      const resetBtn = document.getElementById('cat-reset-btn');
      const modal = document.getElementById('cat-delete-modal');
      const modalDesc = document.getElementById('cat-modal-desc');
      const cancelBtn = document.getElementById('cat-cancel-btn');
      const confirmBtn = document.getElementById('cat-confirm-btn');
      let targetCard = null;

      function filterCats() {
        const q = search.value.trim().toLowerCase();
        let shown = 0;
        cards.forEach(function (card) {
          if (card.dataset.deleted === 'true') {
            card.classList.add('hidden');
            return;
          }
          const match = !q || card.dataset.name.toLowerCase().includes(q);
          card.classList.toggle('hidden', !match);
          if (match) shown++;
        });
        empty.classList.toggle('hidden', shown > 0);
      }

      search.addEventListener('input', filterCats);
      resetBtn.addEventListener('click', function () {
        search.value = '';
        filterCats();
      });

      document.querySelectorAll('.cat-delete-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          targetCard = btn.closest('.cat-card');
          modalDesc.textContent = btn.dataset.catName + ' currently has ' + btn.dataset.catCount + ' assigned products. Reassign them to another category before deleting.';
          modal.classList.remove('hidden');
        });
      });

      cancelBtn.addEventListener('click', function () {
        modal.classList.add('hidden');
        targetCard = null;
      });

      confirmBtn.addEventListener('click', function () {
        if (targetCard) {
          targetCard.dataset.deleted = 'true';
          filterCats();
        }
        modal.classList.add('hidden');
        targetCard = null;
      });
    })();
