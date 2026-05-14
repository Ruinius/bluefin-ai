function navigateTo(screenId) {
  document.querySelectorAll('.screen').forEach(el => el.classList.add('hidden'));
  
  if (screenId === 'splash') {
    document.getElementById('screen-splash').classList.remove('hidden');
    const splashText = document.querySelector('.splash-text');
    splashText.classList.add('fade-in');
    
    setTimeout(() => {
      splashText.classList.remove('fade-in');
      splashText.classList.add('fade-out');
      
      setTimeout(() => {
        document.getElementById('screen-splash').classList.add('hidden');
        document.getElementById('app-layout').classList.remove('hidden');
        navigateTo('dashboard');
      }, 600);
    }, 1800);
  } else {
    if (screenId === 'dashboard' || screenId === 'workspace') {
      document.getElementById('app-layout').classList.remove('hidden');
    }
    document.getElementById(`screen-${screenId}`).classList.remove('hidden');
  }
  
  state.currentScreen = screenId;
}

function flipCard(cardId, side) {
  const container = document.getElementById(cardId);
  if (side === 'back') {
    container.classList.add('flipped');
  } else {
    container.classList.remove('flipped');
  }
}
