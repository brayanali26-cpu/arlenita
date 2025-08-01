document.addEventListener('DOMContentLoaded', function () {
  const heartBtn = document.getElementById('heartBtn');
  const modal = document.getElementById('letterModal');
  const closeBtn = document.getElementById('closeBtn');
  const heartAudio = document.getElementById('heartAudio');

  heartBtn.addEventListener('click', () => {
    modal.style.display = "block";
    heartAudio.currentTime = 0;
    heartAudio.play().catch(err => {
      console.error("No se pudo reproducir el audio del corazón:", err);
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.style.display = "none";
    heartAudio.pause();
    heartAudio.currentTime = 0;
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      heartAudio.pause();
      heartAudio.currentTime = 0;
    }
  });

  const musicBtn = document.getElementById('musicBtn');
  let fondo = new Audio('https://bcodestorague.anteroteobaldob.workers.dev/share/anteroteobaldob_gmail_com/SONG/musica.mp3');
  fondo.loop = true;
  let activo = false;

  musicBtn.addEventListener('click', () => {
    if (activo) {
      fondo.pause();
    } else {
      fondo.play();
    }
    activo = !activo;
  });
});
