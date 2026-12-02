/* Page behaviour: FINANCE/paymentrecord.html */

const catalog = {
      customer: {
        partyLabel: 'Customer',
        docLabel: 'Linked Invoice',
        parties: [
          { name: 'Rahul Electronics (CUS001)', docs: [{ id: 'INV-2041', out: 20000 }, { id: 'INV-1948', out: 38500 }] },
          { name: 'Modern Office Store (CUS002)', docs: [{ id: 'INV-2038', out: 78500 }] }
        ]
      },
      supplier: {
        partyLabel: 'Supplier',
        docLabel: 'Linked Purchase Order',
        parties: [
          { name: 'TechWorld Supplies (SUP001)', docs: [{ id: 'PO-1001', out: 15000 }] },
          { name: 'Digital Traders (SUP002)', docs: [{ id: 'PO-0995', out: 32000 }] }
        ]
      }
    };

    const payType = document.getElementById('payType');
    const partyLabel = document.getElementById('partyLabel');
    const partySelect = document.getElementById('partySelect');
    const docLabel = document.getElementById('docLabel');
    const docSelect = document.getElementById('docSelect');
    const outstandingField = document.getElementById('outstandingField');
    const payAmount = document.getElementById('payAmount');
    const sumType = document.getElementById('sumType');
    const sumDoc = document.getElementById('sumDoc');
    const sumOut = document.getElementById('sumOut');
    const sumAmt = document.getElementById('sumAmt');
    const sumRem = document.getElementById('sumRem');
    const paymentForm = document.getElementById('paymentForm');
    const formAlert = document.getElementById('formAlert');

    let currentOutstanding = 20000;

    function fmt(n) { return '₹' + Math.max(0, Math.round(n)).toLocaleString('en-IN'); }

    function populateParties() {
      const cfg = catalog[payType.value];
      partyLabel.textContent = cfg.partyLabel;
      docLabel.textContent = cfg.docLabel;
      partySelect.innerHTML = '';
      cfg.parties.forEach((p, i) => {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = p.name;
        partySelect.appendChild(opt);
      });
      populateDocs();
    }

    function populateDocs() {
      const cfg = catalog[payType.value];
      const party = cfg.parties[Number(partySelect.value || 0)];
      docSelect.innerHTML = '';
      party.docs.forEach((d, i) => {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = `${d.id} (Due ${fmt(d.out)})`;
        docSelect.appendChild(opt);
      });
      updateSummary();
    }

    function updateSummary() {
      const cfg = catalog[payType.value];
      const party = cfg.parties[Number(partySelect.value || 0)];
      const doc = party.docs[Number(docSelect.value || 0)];
      currentOutstanding = doc.out;
      outstandingField.value = fmt(currentOutstanding);
      const amt = Number(payAmount.value || 0);
      sumType.textContent = payType.value === 'customer' ? 'Customer Payment' : 'Supplier Payment';
      sumDoc.textContent = doc.id;
      sumOut.textContent = fmt(currentOutstanding);
      sumAmt.textContent = fmt(amt);
      sumRem.textContent = fmt(currentOutstanding - amt);
    }

    payType.addEventListener('change', populateParties);
    partySelect.addEventListener('change', populateDocs);
    docSelect.addEventListener('change', updateSummary);
    payAmount.addEventListener('input', updateSummary);

    paymentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const amt = Number(payAmount.value || 0);
      if (amt <= 0 || amt > currentOutstanding) {
        formAlert.textContent = `Payment amount must be between ₹1 and the outstanding balance of ${fmt(currentOutstanding)}.`;
        formAlert.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-status-warning-tint text-status-warning border-status-warning/20';
        return;
      }
      const docId = sumDoc.textContent;
      const statusText = amt === currentOutstanding ? 'Paid' : 'Partially Paid';
      formAlert.textContent = `Payment of ${fmt(amt)} recorded for ${docId}. Linked document status updated to ${statusText}.`;
      formAlert.className = 'rounded-lg p-gutter-md border font-body text-body-sm bg-primary-tint text-on-primary-tint border-primary/20';
    });

    populateParties();
