/* Page behaviour: PRESONAL SPACE/mytaskdetails.html */

document.getElementById('completeBtn').addEventListener('click', () => {
      document.getElementById('statusBadge').textContent = 'Completed';
    });
    document.getElementById('deleteBtn').addEventListener('click', () => {
      document.getElementById('delModal').classList.remove('hidden');
    });
    document.getElementById('cancelDel').addEventListener('click', () => {
      document.getElementById('delModal').classList.add('hidden');
    });
