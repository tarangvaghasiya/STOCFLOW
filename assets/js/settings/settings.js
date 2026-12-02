/* Page behaviour: SETTINGS/settings.html */

const navButtons = document.querySelectorAll('.settings-nav-btn');
    const panels = document.querySelectorAll('.settings-panel');
    const mobileSelect = document.getElementById('mobileSectionSelect');

    function activateSection(id) {
      panels.forEach(p => p.classList.toggle('hidden', p.id !== 'panel-' + id));
      navButtons.forEach(btn => {
        const active = btn.dataset.section === id;
        btn.className = active
          ? 'settings-nav-btn w-full flex items-center gap-gutter-md px-gutter-md py-2.5 rounded bg-primary-tint text-on-primary-tint font-label text-label-lg text-left transition-colors duration-state-change'
          : 'settings-nav-btn w-full flex items-center gap-gutter-md px-gutter-md py-2.5 rounded text-on-surface-card hover:bg-surface-subtle font-label text-label-lg text-left transition-colors duration-state-change';
      });
      if (mobileSelect) mobileSelect.value = id;
    }

    navButtons.forEach(btn => btn.addEventListener('click', () => activateSection(btn.dataset.section)));
    if (mobileSelect) mobileSelect.addEventListener('change', (e) => activateSection(e.target.value));

    function showToast(msg) {
      const toast = document.getElementById('statusToast');
      const text = document.getElementById('statusToastText');
      text.textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
    }

    document.getElementById('profileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Profile details saved.');
    });
    document.getElementById('companyForm').addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Company information saved.');
    });
    document.getElementById('toggleEditProfileBtn').addEventListener('click', () => {
      const firstInput = document.querySelector('#profileForm input');
      if (firstInput) firstInput.focus();
    });

    // User Management
    const addUserForm = document.getElementById('addUserForm');
    document.getElementById('openAddUserBtn').addEventListener('click', () => addUserForm.classList.remove('hidden'));
    document.getElementById('cancelAddUserBtn').addEventListener('click', () => addUserForm.classList.add('hidden'));
    addUserForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newUserName').value.trim();
      const email = document.getElementById('newUserEmail').value.trim();
      const role = document.getElementById('newUserRole').value;
      if (!name || !email) return;
      const tr = document.createElement('tr');
      tr.innerHTML = `<td class="py-gutter-md px-gutter-md"><div class="flex flex-col"><span class="font-label text-label-lg text-on-surface-card" data-design-text-token="label-lg">${name}</span><span class="font-body text-body-sm text-text-muted" data-design-text-token="body-sm">${email}</span></div></td><td class="py-gutter-md px-gutter-md font-label text-label-md text-on-surface-card" data-design-text-token="label-md">${role}</td><td class="py-gutter-md px-gutter-md"><span class="user-status-badge px-2 py-0.5 rounded bg-primary-tint text-on-primary-tint font-label text-label-md" data-design-text-token="label-md">Active</span></td><td class="py-gutter-md px-gutter-md text-right whitespace-nowrap"><button type="button" onclick="editUserRow(this)" class="font-label text-label-md text-primary hover:underline mr-3">Edit</button><button type="button" onclick="toggleUserStatus(this)" class="font-label text-label-md text-status-warning hover:underline">Deactivate</button></td>`;
      document.getElementById('usersTableBody').appendChild(tr);
      addUserForm.reset();
      addUserForm.classList.add('hidden');
      showToast('User added to workspace.');
    });

    function toggleUserStatus(btn) {
      const row = btn.closest('tr');
      const badge = row.querySelector('.user-status-badge');
      const isActive = badge.textContent.trim() === 'Active';
      if (isActive) {
        openConfirm('Deactivate user account?', 'This user will lose access to StockFlow ERP until reactivated.', () => {
          badge.textContent = 'Inactive';
          badge.className = 'user-status-badge px-2 py-0.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-md';
          btn.textContent = 'Activate';
          btn.className = 'font-label text-label-md text-primary hover:underline';
          showToast('User deactivated.');
        });
      } else {
        badge.textContent = 'Active';
        badge.className = 'user-status-badge px-2 py-0.5 rounded bg-primary-tint text-on-primary-tint font-label text-label-md';
        btn.textContent = 'Deactivate';
        btn.className = 'font-label text-label-md text-status-warning hover:underline';
        showToast('User activated.');
      }
    }

    function editUserRow(btn) {
      const row = btn.closest('tr');
      const name = row.querySelector('[data-design-text-token="label-lg"]').textContent;
      const email = row.querySelector('[data-design-text-token="body-sm"]').textContent;
      document.getElementById('newUserName').value = name;
      document.getElementById('newUserEmail').value = email;
      addUserForm.classList.remove('hidden');
    }

    // Roles & Permissions Matrix
    const modules = ['Dashboard', 'Products', 'Inventory', 'Purchases', 'Sales', 'Suppliers', 'Customers', 'Invoices', 'Payments', 'Reports', 'AI Assistant', 'Settings'];
    const roleDefaults = {
      Owner: [1, 1, 1, 1, 1],
      Admin: [1, 1, 1, 1, 1],
      Manager: [1, 1, 1, 0, 1],
      Employee: [1, 1, 0, 0, 0]
    };

    function renderPermissions(role) {
      const tbody = document.getElementById('permissionsBody');
      const perms = roleDefaults[role] || [1, 0, 0, 0, 0];
      tbody.innerHTML = modules.map(mod => {
        const isSettings = mod === 'Settings' && role === 'Employee';
        return `<tr><td class="py-gutter-sm px-gutter-md font-label text-label-lg text-on-surface-card whitespace-nowrap" data-design-text-token="label-lg">${mod}</td>${perms.map((checked, idx) => `<td class="py-gutter-sm px-gutter-md text-center"><input type="checkbox" ${checked && !isSettings ? 'checked' : ''} aria-label="${mod} permission ${idx + 1}" class="w-4 h-4 rounded text-primary focus:ring-primary"></td>`).join('')}</tr>`;
      }).join('');
    }
    renderPermissions('Owner');

    document.querySelectorAll('.role-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.role-tab').forEach(t => {
          t.className = 'role-tab px-gutter-md py-1.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-md hover:bg-surface';
        });
        tab.className = 'role-tab px-gutter-md py-1.5 rounded bg-primary text-on-primary font-label text-label-md';
        renderPermissions(tab.dataset.role);
      });
    });

    // Security
    function togglePwd(id, btn) {
      const input = document.getElementById(id);
      const icon = btn.querySelector('.material-symbols-outlined');
      if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = 'visibility_off';
      } else {
        input.type = 'password';
        icon.textContent = 'visibility';
      }
    }

    document.getElementById('passwordForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const n = document.getElementById('newPwd').value;
      const c = document.getElementById('confPwd').value;
      if (n !== c) {
        showToast('New passwords do not match.');
        return;
      }
      e.target.reset();
      showToast('Password updated successfully.');
    });

    // Confirmation Modal
    let _confirmAction = null;
    function openConfirm(title, body, onConfirm) {
      document.getElementById('confirmTitle').textContent = title;
      document.getElementById('confirmBody').textContent = body;
      _confirmAction = onConfirm;
      document.getElementById('confirmModal').classList.remove('hidden');
    }
    function closeConfirm() {
      document.getElementById('confirmModal').classList.add('hidden');
      _confirmAction = null;
    }
    document.getElementById('confirmProceedBtn').addEventListener('click', () => {
      if (_confirmAction) _confirmAction();
      closeConfirm();
    });
