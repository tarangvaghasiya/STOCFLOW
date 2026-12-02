/* Page behaviour: FINANCE/reportsinventory.html */

const valMap = { fifo: '₹42,65,000', avg: '₹41,98,400', std: '₹42,10,000' };
    document.getElementById('valMethod').addEventListener('change', (e) => {
      document.getElementById('invVal').textContent = valMap[e.target.value] || valMap.fifo;
    });
