/* Page behaviour: FINANCE/reports.html */

const periodData = {
      today: { sales: '₹64,200', salesSub: '7 orders · +4.1%', purchases: '₹38,500', purchasesSub: '3 received POs', profit: '₹20,540', profitSub: '32.0% margin (Rev − COGS)', label: 'Hourly trend for Today (01 Dec 2026)' },
      '7d': { sales: '₹3,98,000', salesSub: '41 orders · +9.8%', purchases: '₹2,14,000', purchasesSub: '16 received POs', profit: '₹1,27,360', profitSub: '32.0% margin (Rev − COGS)', label: 'Daily trend for Last 7 Days' },
      '30d': { sales: '₹14,44,500', salesSub: '148 orders · +12.4%', purchases: '₹8,77,000', purchasesSub: '64 received POs', profit: '₹4,62,240', profitSub: '32.0% margin (Rev − COGS)', label: 'Weekly trend for Last 30 Days (02 Nov – 01 Dec 2026)' },
      month: { sales: '₹14,44,500', salesSub: '148 orders · This Month', purchases: '₹8,77,000', purchasesSub: '64 received POs', profit: '₹4,62,240', profitSub: '32.0% margin (Rev − COGS)', label: 'Weekly trend for This Month' },
      year: { sales: '₹1,68,90,000', salesSub: '1,742 orders · +18.2% YoY', purchases: '₹1,04,20,000', purchasesSub: '712 received POs', profit: '₹54,04,800', profitSub: '32.0% margin (Rev − COGS)', label: 'Monthly trend for This Year (2026)' },
      custom: { sales: '₹11,20,000', salesSub: '114 orders · Custom', purchases: '₹6,90,000', purchasesSub: '49 received POs', profit: '₹3,58,400', profitSub: '32.0% margin (Rev − COGS)', label: 'Trend for Custom Date Range' }
    };

    const select = document.getElementById('dateRangeSelect');
    const customBar = document.getElementById('customRangeBar');

    function updateDashboard(key) {
      const d = periodData[key] || periodData['30d'];
      document.getElementById('kpiSales').textContent = d.sales;
      document.getElementById('kpiSalesSub').textContent = d.salesSub;
      document.getElementById('kpiPurchases').textContent = d.purchases;
      document.getElementById('kpiPurchasesSub').textContent = d.purchasesSub;
      document.getElementById('kpiProfit').textContent = d.profit;
      document.getElementById('kpiProfitSub').textContent = d.profitSub;
      document.getElementById('chartPeriodLabel').textContent = d.label;
    }

    select.addEventListener('change', () => {
      if (select.value === 'custom') {
        customBar.classList.remove('hidden');
      } else {
        customBar.classList.add('hidden');
        updateDashboard(select.value);
      }
    });

    document.getElementById('applyCustomBtn').addEventListener('click', () => {
      updateDashboard('custom');
    });
