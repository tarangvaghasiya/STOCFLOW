/* Product catalogue: localStorage demo data, search, filters and CRUD actions. */
(function () {
  'use strict';
  const STORAGE_KEY = 'stockflow_products';
  const starterProducts = [
    { id: 'p-wm102', name: 'Wireless Mouse', sku: 'WM102', category: 'Peripherals', barcode: '8901234567890', description: 'Wireless optical mouse', purchase: 1200, selling: 1850, gst: 18, stock: 4, min: 15, max: 200, warehouse: 'Bengaluru Central', status: 'Active', track: true },
    { id: 'p-kb208', name: 'Mechanical Keyboard', sku: 'KB208', category: 'Peripherals', barcode: '', description: 'Mechanical keyboard', purchase: 2400, selling: 3499, gst: 18, stock: 2, min: 12, max: 150, warehouse: 'Mumbai West Hub', status: 'Active', track: true },
    { id: 'p-mn301', name: 'LED Monitor', sku: 'MN301', category: 'Displays', barcode: '', description: '24 inch LED monitor', purchase: 7200, selling: 8999, gst: 18, stock: 20, min: 5, max: 80, warehouse: 'Delhi NCR Depot', status: 'Active', track: true },
    { id: 'p-uh410', name: 'USB Hub', sku: 'UH410', category: 'Accessories', barcode: '', description: '4 port USB hub', purchase: 350, selling: 599, gst: 18, stock: 3, min: 10, max: 100, warehouse: 'Bengaluru Central', status: 'Inactive', track: true }
  ];
  const $ = id => document.getElementById(id);
  function load() {
    try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); if (Array.isArray(saved)) return saved; } catch (e) { console.warn('Could not read saved products', e); }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(starterProducts));
    return starterProducts.slice();
  }
  let products = load();
  const money = value => '₹' + Number(value || 0).toLocaleString('en-IN');
  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(products)); }
  function render() {
    const search = $('product-search').value.trim().toLowerCase();
    const category = $('category-filter').value;
    const status = $('status-filter').value;
    const filtered = products.filter(p => (!search || [p.name, p.sku, p.barcode].some(v => String(v || '').toLowerCase().includes(search))) && (!category || p.category === category) && (!status || p.status === status));
    $('total-products').textContent = products.length;
    $('active-products').textContent = products.filter(p => p.status === 'Active').length;
    $('low-stock').textContent = products.filter(p => p.track !== false && Number(p.stock) <= Number(p.min)).length;
    $('products-table').innerHTML = filtered.map(p => `<tr class="border-b border-slate-100 hover:bg-slate-50"><td class="p-3"><div class="font-semibold text-slate-800">${escapeHTML(p.name)}</div><div class="text-xs text-slate-500">${escapeHTML(p.description || '')}</div></td><td class="p-3 font-mono">${escapeHTML(p.sku)}</td><td class="p-3">${escapeHTML(p.category || '—')}</td><td class="p-3 text-right ${Number(p.stock) <= Number(p.min) ? 'text-amber-700 font-semibold' : ''}">${Number(p.stock || 0)}</td><td class="p-3 text-right">${money(p.selling)}</td><td class="p-3"><span class="rounded-full px-2 py-1 text-xs ${p.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}">${escapeHTML(p.status || 'Active')}</span></td><td class="p-3 whitespace-nowrap"><a class="action inline-block" href="addproduct.html?id=${encodeURIComponent(p.id)}">Edit</a> <button class="action text-red-700" data-delete="${escapeHTML(p.id)}" type="button">Delete</button></td></tr>`).join('');
    $('empty-state').classList.toggle('hidden', filtered.length !== 0);
    if (!filtered.length) $('products-table').innerHTML = '';
  }
  function escapeHTML(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  ['product-search', 'category-filter', 'status-filter'].forEach(id => $(id).addEventListener('input', render));
  $('products-table').addEventListener('click', e => {
    const button = e.target.closest('[data-delete]');
    if (!button) return;
    const item = products.find(p => p.id === button.dataset.delete);
    if (!item || !confirm(`Delete ${item.name}?`)) return;
    products = products.filter(p => p.id !== item.id); save(); render();
  });
  window.addEventListener('storage', e => { if (e.key === STORAGE_KEY) { products = load(); render(); } });
  render();
})();
