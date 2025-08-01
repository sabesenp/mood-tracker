function saveMood(mood) {
  const today = new Date().toISOString().split('T')[0];
  let moods = JSON.parse(localStorage.getItem('moods')) || [];
  moods.unshift({ date: today, mood });
  localStorage.setItem('moods', JSON.stringify(moods));
  renderTable();
}

function renderTable() {
  const table = document.getElementById('mood-table');
  const moods = JSON.parse(localStorage.getItem('moods')) || [];

  // Remove old rows
  table.innerHTML = `
    <tr>
      <th>Date</th>
      <th>Mood</th>
    </tr>
  `;

  moods.forEach(entry => {
    const row = table.insertRow();
    row.insertCell(0).textContent = entry.date;
    row.insertCell(1).textContent = entry.mood;
  });
}

function clearHistory() {
  localStorage.removeItem('moods');
  renderTable();
}

// Initial load
renderTable();
