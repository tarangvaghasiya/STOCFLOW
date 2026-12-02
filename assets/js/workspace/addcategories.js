/* Page behaviour: WORKSPACE/addcategories.html */

(function () {
      const form = document.getElementById('cat-form');
      const nameInput = document.getElementById('cf-name');
      const codeInput = document.getElementById('cf-code');
      const descInput = document.getElementById('cf-desc');
      const errDup = document.getElementById('cf-err-dup');
      const feedback = document.getElementById('cf-feedback');
      const modeAdd = document.getElementById('cat-mode-add');
      const modeEdit = document.getElementById('cat-mode-edit');
      const title = document.getElementById('cat-form-title');
      const crumb = document.getElementById('cat-form-crumb');
      const existing = ['electronics', 'computer accessories', 'office equipment', 'networking', 'storage devices', 'furniture'];
      let isEdit = false;

      modeAdd.addEventListener('click', function () {
        isEdit = false;
        title.textContent = 'Add Category';
        crumb.textContent = 'Add Category';
        form.reset();
        errDup.classList.add('hidden');
        feedback.textContent = '';
      });

      modeEdit.addEventListener('click', function () {
        isEdit = true;
        title.textContent = 'Edit Category';
        crumb.textContent = 'Edit Electronics';
        nameInput.value = 'Electronics';
        codeInput.value = 'CAT-ELEC';
        descInput.value = 'Monitors, displays, power systems, and core commercial hardware.';
        errDup.classList.add('hidden');
        feedback.textContent = '';
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const val = nameInput.value.trim().toLowerCase();
        const dup = !isEdit && existing.includes(val);
        errDup.classList.toggle('hidden', !dup);
        feedback.textContent = (!dup && val) ? 'Category saved.' : '';
      });
    })();
