/* Page behaviour: WORKSPACE/addwarehouse.html */

(function () {
      const form = document.getElementById('wh-form');
      const maxCap = document.getElementById('wf-maxcap');
      const curCap = document.getElementById('wf-curcap');
      const errCap = document.getElementById('err-cap');
      const feedback = document.getElementById('wf-feedback');
      const modeAdd = document.getElementById('wh-mode-add');
      const modeEdit = document.getElementById('wh-mode-edit');
      const title = document.getElementById('wh-form-title');
      const crumb = document.getElementById('wh-form-crumb');

      modeEdit.addEventListener('click', function () {
        title.textContent = 'Edit Warehouse';
        crumb.textContent = 'Edit WH-AMD-01';
        document.getElementById('wf-name').value = 'Main Warehouse';
        document.getElementById('wf-code').value = 'WH-AMD-01';
        document.getElementById('wf-address').value = 'Plot 42, Sanand GIDC Phase II';
        document.getElementById('wf-city').value = 'Ahmedabad';
        document.getElementById('wf-state').value = 'Gujarat';
        document.getElementById('wf-pin').value = '382110';
        document.getElementById('wf-mgr').value = 'Rohan Patel';
        document.getElementById('wf-phone').value = '+91 98250 11234';
      });
      modeAdd.addEventListener('click', function () {
        title.textContent = 'Add Warehouse';
        crumb.textContent = 'Add Warehouse';
        form.reset();
        errCap.classList.add('hidden');
        feedback.textContent = '';
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const invalidCap = Number(curCap.value) > Number(maxCap.value);
        errCap.classList.toggle('hidden', !invalidCap);
        feedback.textContent = invalidCap ? '' : 'Warehouse configuration saved.';
      });
    })();
