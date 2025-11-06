document.getElementById('analyzeBtn').addEventListener('click', () => {
  const repo = document.getElementById('repoInput').value.trim();
  if (!repo) {
    alert('Please enter a GitHub username or repository name!');
    return;
  }

  // Placeholder stats (you can connect to the GitHub API later)
  document.getElementById('commitCount').textContent = Math.floor(Math.random() * 500);
  document.getElementById('branchCount').textContent = Math.floor(Math.random() * 20);
  document.getElementById('contribCount').textContent = Math.floor(Math.random() * 50);

  // Sample chart data
  const ctx = document.getElementById('commitChart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Commits per Day',
        data: Array.from({ length: 7 }, () => Math.floor(Math.random() * 50)),
        borderColor: '#58a6ff',
        backgroundColor: 'rgba(88,166,255,0.2)',
        borderWidth: 2,
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      plugins: {
        legend: { labels: { color: '#c9d1d9' } }
      },
      scales: {
        x: { ticks: { color: '#c9d1d9' } },
        y: { ticks: { color: '#c9d1d9' } }
      }
    }
  });
});
