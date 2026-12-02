/* Page behaviour: WORKSPACE/customeradd.html */

const form = document.getElementById('customerForm');
    const formAlert = document.getElementById('formAlert');
    const sameAddress = document.getElementById('sameAddress');
    const billingAddr = document.getElementById('billingAddr');
    const shippingAddr = document.getElementById('shippingAddr');

    sameAddress.addEventListener('change', () => {
      if (sameAddress.checked) {
        shippingAddr.value = billingAddr.value;
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cusName').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const phoneDigits = phone.replace(/\D/g, '');

      if (!name || phoneDigits.length < 10 || !emailOk) {
        formAlert.textContent = 'Please enter a valid Customer Name, 10-digit Phone Number, and Email Address.';
        formAlert.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-status-warning-tint text-status-warning border-status-warning/20';
        return;
      }

      formAlert.textContent = `Customer "${name}" (${document.getElementById('cusId').value}) saved successfully.`;
      formAlert.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    });
