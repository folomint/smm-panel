function loadProfile() {
  const link = document.getElementById('instaLink').value;
  if (link.trim() === '') {
    alert('Please paste Instagram profile link');
    return;
  }
  document.getElementById('profile').classList.remove('hidden');
}

function startProcess() {
  document.getElementById('processing').classList.remove('hidden');
  let added = 0;
  const max = 20;
  const interval = setInterval(() => {
    added++;
    document.getElementById('added').innerText = added;
    if (added >= max) {
      clearInterval(interval);
    }
  }, 500);
}
