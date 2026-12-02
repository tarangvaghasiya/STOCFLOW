/* Page behaviour: PRESONAL SPACE/mytaskcreat.html */

document.getElementById('taskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('tTitle').value.trim();
      const due = document.getElementById('tDue').value;
      document.getElementById('valError').classList.toggle('hidden', Boolean(title && due));
      document.getElementById('valSuccess').classList.toggle('hidden', !(title && due));
    });
