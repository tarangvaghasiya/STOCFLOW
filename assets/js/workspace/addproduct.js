/* Page behaviour: WORKSPACE/addproduct.html */

(function () {
      const form = document.getElementById('product-form');
      const modeAdd = document.getElementById('mode-add');
      const modeEdit = document.getElementById('mode-edit');
      const title = document.getElementById('form-title');
      const crumb = document.getElementById('form-breadcrumb');
      const fName = document.getElementById('f-name');
      const fSku = document.getElementById('f-sku');
      const fBarcode = document.getElementById('f-barcode');
      const fDesc = document.getElementById('f-desc');
      const fPurchase = document.getElementById('f-purchase');
      const fSelling = document.getElementById('f-selling');
      const fOpening = document.getElementById('f-opening');
      const fMin = document.getElementById('f-min');
      const fMax = document.getElementById('f-max');
      const errName = document.getElementById('err-name');
      const errSku = document.getElementById('err-sku');
      const errSelling = document.getElementById('err-selling');
      const feedback = document.getElementById('save-feedback');

      function setMode(isEdit) {
        feedback.textContent = '';
        [errName, errSku, errSelling].forEach(function (e) { e.classList.add('hidden'); });
        if (isEdit) {
          title.textContent = 'Edit Product';
          crumb.textContent = 'Edit WM102';
          fName.value = 'Wireless Mouse';
          fSku.value = 'WM102';
          fBarcode.value = '8901234567890';
          fDesc.value = 'Ergonomic 2.4GHz wireless optical mouse with silent click switches and USB-A nano receiver.';
          fPurchase.value = '1200';
          fSelling.value = '1850';
          fOpening.value = '4';
          fMin.value = '15';
          fMax.value = '200';
          modeEdit.className = 'px-gutter-md py-1.5 rounded bg-surface-card text-on-surface-card font-label text-label-md border border-border';
          modeAdd.className = 'px-gutter-md py-1.5 rounded text-text-muted font-label text-label-md hover:text-on-surface';
        } else {
          title.textContent = 'Add Product';
          crumb.textContent = 'Add Product';
          form.reset();
          modeAdd.className = 'px-gutter-md py-1.5 rounded bg-surface-card text-on-surface-card font-label text-label-md border border-border';
          modeEdit.className = 'px-gutter-md py-1.5 rounded text-text-muted font-label text-label-md hover:text-on-surface';
        }
      }

      modeAdd.addEventListener('click', function () { setMode(false); });
      modeEdit.addEventListener('click', function () { setMode(true); });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;
        errName.classList.toggle('hidden', !!fName.value.trim());
        if (!fName.value.trim()) valid = false;
        errSku.classList.toggle('hidden', !!fSku.value.trim());
        if (!fSku.value.trim()) valid = false;
        const sellVal = Number(fSelling.value);
        errSelling.classList.toggle('hidden', sellVal > 0);
        if (!(sellVal > 0)) valid = false;

        feedback.textContent = valid ? 'Product saved to StockFlow catalog.' : '';
      });
    })();
