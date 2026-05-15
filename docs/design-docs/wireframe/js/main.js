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
    const activities = ['gathering context...', 'analyzing data...', 'generating insights...'];
    const generatedFiles = ['market_data.csv', 'analysis_draft.md', 'charts.pdf'];
    const execContainer = document.getElementById('execution-files');
    const workingContainer = document.getElementById('working-folder-content');
    
    if (execContainer) execContainer.innerHTML = '';
    if (workingContainer) workingContainer.innerHTML = '';
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < activities.length) {
        if (execContainer) {
          const div = document.createElement('div');
          div.className = 'file-item fade-in';
          div.textContent = `⏱ ${activities[i]}`;
          execContainer.appendChild(div);
        }
        
        if (workingContainer) {
          const fileDiv = document.createElement('div');
          fileDiv.className = 'file-item fade-in';
          fileDiv.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--success);"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg> ${generatedFiles[i]}`;
          workingContainer.appendChild(fileDiv);
        }
        i++;
      } else {
        clearInterval(interval);
        const statusHud = document.querySelector('.status-hud');
        if (statusHud) statusHud.textContent = 'Completed!';
        
        const outputContainer = document.getElementById('output-folder-content');
        if (outputContainer) {
          outputContainer.innerHTML = `<div class="file-item fade-in"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--accent-color);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Final_Report.pdf</div>`;
        }
        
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
