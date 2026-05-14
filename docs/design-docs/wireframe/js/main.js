document.addEventListener('DOMContentLoaded', () => {
  // Auth
  document.getElementById('btn-email-auth').addEventListener('click', () => {
    navigateTo('splash');
  });

  // Sidebar Toggle
  document.getElementById('btn-toggle-sidebar').addEventListener('click', () => {
    const sidebar = document.getElementById('sidebar');
    state.sidebarCollapsed = !state.sidebarCollapsed;
    if (state.sidebarCollapsed) {
      sidebar.classList.add('collapsed');
      document.querySelector('#btn-toggle-sidebar polyline').setAttribute('points', '9 18 15 12 9 6');
    } else {
      sidebar.classList.remove('collapsed');
      document.querySelector('#btn-toggle-sidebar polyline').setAttribute('points', '15 18 9 12 15 6');
    }
  });
  
  // Navigation
  document.querySelectorAll('.nav-to-workspace').forEach(el => {
    el.addEventListener('click', () => navigateTo('workspace'));
  });
  
  document.querySelectorAll('.nav-to-dashboard').forEach(el => {
    el.addEventListener('click', () => navigateTo('dashboard'));
  });

  // Flip Actions
  document.getElementById('btn-start').addEventListener('click', () => {
    flipCard('right-flip', 'back');
    // Simulate execution...
    const files = ['gathering context...', 'analyzing data...', 'generating insights...'];
    const container = document.getElementById('execution-files');
    container.innerHTML = '';
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < files.length) {
        const div = document.createElement('div');
        div.className = 'file-item fade-in';
        div.textContent = `⏱ ${files[i]}`;
        container.appendChild(div);
        i++;
      } else {
        clearInterval(interval);
        document.querySelector('.status-hud').textContent = 'Completed!';
        // Auto flip left card to output
        flipCard('left-flip', 'back');
      }
    }, 1000);
  });

  document.getElementById('btn-pause').addEventListener('click', () => {
    flipCard('right-flip', 'front');
  });

  // Tab Listeners
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      const target = e.currentTarget.getAttribute('data-target');
      if (!target) return;
      
      const side = target.split('-')[1]; // front or back
      const cardId = target.split('-')[0] + '-flip'; // left-flip or right-flip
      
      flipCard(cardId, side);
      
      // Update active state across both front and back views
      const flipContainer = document.getElementById(cardId);
      if (flipContainer) {
        flipContainer.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        flipContainer.querySelectorAll(`.tab[data-target="${target}"]`).forEach(t => t.classList.add('active'));
      }
    });
  });
});
