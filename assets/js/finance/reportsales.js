/* Page behaviour: FINANCE/reportsales.html */

const salesMap = {
      '7d': { rev: '₹3,98,000', orders: '41', aov: '₹9,707', comp: '+9.8% vs prior 7 days' },
      '30d': { rev: '₹14,44,500', orders: '148', aov: '₹9,760', comp: '+12.4% vs prior period' },
      year: { rev: '₹1,68,90,000', orders: '1,742', aov: '₹9,696', comp: '+18.2% YoY' }
    };
    document.getElementById('salesRange').addEventListener('change', (e) => {
      const d = salesMap[e.target.value] || salesMap['30d'];
      document.getElementById('sRev').textContent = d.rev;
      document.getElementById('sOrders').textContent = d.orders;
      document.getElementById('sAov').textContent = d.aov;
      document.getElementById('sComp').textContent = d.comp;
    });
