/* Page behaviour: WORKSPACE/suppliersadd.html */

const formBanner = document.getElementById('formBanner');
    document.getElementById('supplierForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('supName').value.trim();
      const contact = document.getElementById('contactName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const city = document.getElementById('city').value.trim();

      if (!name || !contact || !phone || !email || !city) {
        formBanner.textContent = 'Please fill in Supplier Name, Contact Person, Phone, Email, and City.';
        formBanner.className = 'rounded-lg p-gutter-md border border-status-warning bg-status-warning-tint text-status-warning font-body text-body-sm';
        return;
      }

      formBanner.textContent = `Supplier "${name}" (${document.getElementById('supId').value}) saved as ${document.getElementById('supStatus').value}.`;
      formBanner.className = 'rounded-lg p-gutter-md border border-primary bg-primary-tint text-on-primary-tint font-body text-body-sm';
    });
