/* Page behaviour: PRESONAL SPACE/mytask.html */

const rows = Array.from(document.querySelectorAll('.task-row'));
    const emptyEl = document.getElementById('emptyTasks');
    let activeView = 'all';

    function filterTasks() {
      const q = document.getElementById('taskSearch').value.toLowerCase();
      const st = document.getElementById('statusFilter').value;
      const pr = document.getElementById('priorityFilter').value;
      let visible = 0;

      rows.forEach((r) => {
        const text = r.textContent.toLowerCase();
        const matchQ = !q || text.includes(q);
        const matchSt = st === 'all' || r.dataset.status === st;
        const matchPr = pr === 'all' || r.dataset.priority === pr;
        let matchView = true;
        if (activeView === 'mine') matchView = r.dataset.owner === 'Tarang';
        if (activeView === 'assigned') matchView = r.dataset.owner !== 'Tarang';
        if (activeView === 'completed') matchView = r.dataset.status === 'Completed';
        const show = matchQ && matchSt && matchPr && matchView;
        r.classList.toggle('hidden', !show);
        if (show) visible++;
      });
      emptyEl.classList.toggle('hidden', visible > 0);
    }

    document.querySelectorAll('.view-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeView = tab.dataset.view;
        document.querySelectorAll('.view-tab').forEach((t) => {
          t.className = 'view-tab px-gutter-md py-1.5 rounded bg-surface-subtle text-on-surface-subtle font-label text-label-md';
        });
        tab.className = 'view-tab px-gutter-md py-1.5 rounded bg-primary text-on-primary font-label text-label-md';
        filterTasks();
      });
    });

    document.getElementById('taskSearch').addEventListener('input', filterTasks);
    document.getElementById('statusFilter').addEventListener('change', filterTasks);
    document.getElementById('priorityFilter').addEventListener('change', filterTasks);
