/* Add and edit products. Data is shared with the catalogue through localStorage. */
(function () {
  'use strict';
  const KEY = 'stockflow_products';
  const $ = id => document.getElementById(id);
  const form = $('product-form');
  if (!form) return;
  const params = new URLSearchParams(location.search);
  let editingId = params.get('id');
  const fields = { name: 'f-name', sku: 'f-sku', category: 'f-category', barcode: 'f-barcode', description: 'f-desc', purchase: 'f-purchase', selling: 'f-selling', gst: 'f-gst', stock: 'f-opening', min: 'f-min', max: 'f-max', warehouse: 'f-warehouse' };
  function getProducts() { try { const data = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(data) ? data : []; } catch (_) { return []; } }
  function setMode(isEdit) {
    $('form-title').textContent = isEdit ? 'Edit Product' : 'Add Product';
    $('form-breadcrumb').textContent = isEdit ? 'Edit Product' : 'Add Product';
    $('mode-add').classList.toggle('bg-surface-card', !isEdit);
    $('mode-edit').classList.toggle('bg-surface-card', isEdit);
  }
  function loadProduct(product) {
    Object.keys(fields).forEach(key => { const field = $(fields[key]); if (field) field.value = product[key] ?? ''; });
    const track = $('f-track'); if (track) track.checked = product.track !== false;
    const status = form.querySelector(`input[name="product-status"][value="${product.status || 'Active'}"]`); if (status) status.checked = true;
  }
  if (editingId) {
    const product = getProducts().find(p => p.id === editingId);
    if (product) { loadProduct(product); setMode(true); $('mode-add').addEventListener('click', () => { location.href = 'addproduct.html'; }); $('mode-edit').addEventListener('click', () => setMode(true)); }
    else { editingId = null; setMode(false); }
  } else {
    setMode(false);
    $('mode-add').addEventListener('click', () => { form.reset(); });
    $('mode-edit').addEventListener('click', () => { $('save-feedback').textContent = 'Choose Edit on a product in the catalogue to update it.'; });
  }
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = $('f-name').value.trim();
    const sku = $('f-sku').value.trim();
    const selling = Number($('f-selling').value);
    const products = getProducts();
    const duplicate = products.some(p => p.sku.toLowerCase() === sku.toLowerCase() && p.id !== editingId);
    $('err-name').classList.toggle('hidden', !!name);
    $('err-sku').classList.toggle('hidden', !!sku && !duplicate);
    $('err-selling').classList.toggle('hidden', selling > 0);
    if (!name || !sku || duplicate || !(selling > 0)) {
      if (duplicate) $('err-sku').textContent = 'This SKU already exists. Please use a unique SKU.';
      else $('err-sku').textContent = 'SKU code is required.';
      return;
    }
    const existing = products.find(p => p.id === editingId);
    const product = {
      id: editingId || `p-${Date.now()}`,
      name, sku, category: $('f-category').value, barcode: $('f-barcode').value.trim(), description: $('f-desc').value.trim(),
      purchase: Number($('f-purchase').value) || 0, selling, gst: Number($('f-gst').value) || 0,
      stock: Number($('f-opening').value) || 0, min: Number($('f-min').value) || 0, max: Number($('f-max').value) || 0,
      warehouse: $('f-warehouse').value, status: (form.querySelector('input[name="product-status"]:checked') || {}).value || 'Active',
      track: $('f-track').checked, createdAt: existing ? existing.createdAt : new Date().toISOString()
    };
    if (editingId) { const index = products.findIndex(p => p.id === editingId); if (index >= 0) products[index] = product; else products.push(product); }
    else products.push(product);
    localStorage.setItem(KEY, JSON.stringify(products));
    $('save-feedback').textContent = editingId ? 'Product updated successfully.' : 'Product added successfully.';
    setTimeout(() => { location.href = 'product.html'; }, 500);
  });
})();
