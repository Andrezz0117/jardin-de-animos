// ***************************************
// 🔑 TU ID DE VIDEO DE YOUTUBE (ya lo tienes)
// ***************************************
const YOUTUBE_VIDEO_ID = 'EIhGE_WEBCA';

(function() {
  'use strict';

  // ---------- LEER URL ----------
  const params = new URLSearchParams(window.location.search);
  const nombre = params.get('nombre') || 'muñeca';
  const mensajePersonalizado = params.get('mensaje') || 'Hoy quiero recordarte lo increíble que eres. Este jardín es para ti.';

  // ---------- FRASES MOTIVACIONALES (jardín claro) ----------
  const frasesClaras = [
    'Eres más fuerte de lo que imaginas',
    'Este momento también pasará',
    'Respira hondo, todo está bien',
    'Eres luz incluso en días grises',
    'Tú puedes con esto y con más',
    'El sol siempre vuelve a salir',
    'No estás sola, aquí estoy',
    'Confío en ti, siempre',
    'Eres un milagro andante',
    'Hoy es un buen día para brillar',
    'Eres amada, eres valiosa',
    'Un paso a la vez, vas bien'
  ];

  // 🌑 NUEVAS FRASES PARA EL JARDÍN OSCURO
  const frasesDark = [
    'A veces caerse es solo parte del vuelo',
    'Eres más poderosa de lo que crees',
    'Las estrellas brillan más en la oscuridad',
    'Hoy también es un buen día para renacer',
    'Dentro de ti hay una fuerza infinita',
    'No pasa nada por no estar bien',
    'Vas a salir de esta, como siempre',
    'Eres fuego que ni la lluvia apaga',
    'Cada cicatriz es una historia de victoria',
    'El mundo necesita tu luz, incluso cuando te escondes',
    'No estás rota, solo en reconstrucción',
    'Respira, pequeña, todo se está acomodando',
    'Mereces todo lo bonito que está por venir',
    'Eres amor, eres arte, eres magia',
    'Tu sonrisa es un acto de rebeldía preciosa',
    'Te están pasando cosas buenas, aunque no lo veas'
  ];

  const frasesGrandes = [
    '🌞 Eres increíble',
    '💪 Tú puedes con todo',
    '✨ Confía en ti',
    '🌸 Todo estará bien',
    '🫂 No te rindas',
    '💖 Eres muy amada'
  ];

  // ---------- ELEMENTOS DOM ----------
  const greetingText = document.getElementById('greeting-text');
  const personalMessage = document.getElementById('personal-message');
  const garden = document.getElementById('garden');
  const darkGarden = document.getElementById('dark-garden');
  const bigMessage = document.getElementById('big-message');
  const extraBtn = document.getElementById('extra-btn');
  const blackoutBtn = document.getElementById('blackout-btn');
  const petalsContainer = document.getElementById('petals-container');
  const blackOverlay = document.getElementById('black-overlay');
  const visualizer = document.getElementById('visualizer');

  // ---------- INICIALIZAR TEXTO ----------
  greetingText.textContent = `🌼 Hola, ${nombre}`;
  personalMessage.textContent = mensajePersonalizado;

  // ---------- FLOR INICIAL AUTOMÁTICA (jardín claro) ----------
  setTimeout(() => {
    crearFlorEn(garden, garden.clientWidth/2, garden.clientHeight/2, frasesClaras);
  }, 600);

  // ---------- PLANTAR FLOR EN JARDÍN CLARO ----------
  garden.addEventListener('click', (e) => {
    const rect = garden.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    crearFlorEn(garden, x, y, frasesClaras);
  });

  garden.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = garden.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    crearFlorEn(garden, x, y, frasesClaras);
  });

  // ---------- PLANTAR FLOR EN JARDÍN OSCURO ----------
  darkGarden.addEventListener('click', (e) => {
    const rect = darkGarden.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    crearFlorEn(darkGarden, x, y, frasesDark);
  });

  darkGarden.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = darkGarden.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    crearFlorEn(darkGarden, x, y, frasesDark);
  });

  // ---------- FUNCIÓN CREAR FLOR (reutilizable) ----------
  function crearFlorEn(contenedor, x, y, frasesArray) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('width', '50');
    svg.setAttribute('height', '50');
    svg.classList.add('flower-svg');
    svg.style.left = x + 'px';
    svg.style.top = y + 'px';

    const colores = ['#f8b4c8', '#fcd085', '#d4b8e6', '#fcc5a5', '#f8a5c2', '#c9e4de', '#f9e79f'];
    const color = colores[Math.floor(Math.random() * colores.length)];
    const colorCentro = '#fff3e0';

    for (let i = 0; i < 5; i++) {
      const petalo = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      petalo.setAttribute('cx', 50 + 20 * Math.cos((i * 72) * Math.PI / 180));
      petalo.setAttribute('cy', 50 + 20 * Math.sin((i * 72) * Math.PI / 180));
      petalo.setAttribute('r', '14');
      petalo.setAttribute('fill', color);
      petalo.setAttribute('opacity', '0.85');
      svg.appendChild(petalo);
    }

    const centro = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    centro.setAttribute('cx', '50');
    centro.setAttribute('cy', '50');
    centro.setAttribute('r', '10');
    centro.setAttribute('fill', colorCentro);
    centro.setAttribute('stroke', '#fff');
    centro.setAttribute('stroke-width', '1.5');
    svg.appendChild(centro);

    contenedor.appendChild(svg);

    // Mensaje flotante
    const mensaje = frasesArray[Math.floor(Math.random() * frasesArray.length)];
    const msgEl = document.createElement('div');
    msgEl.className = 'flower-message';
    msgEl.textContent = mensaje;
    msgEl.style.left = x + 'px';
    msgEl.style.top = (y - 30) + 'px';
    contenedor.appendChild(msgEl);
    setTimeout(() => msgEl.remove(), 3000);

    // Desvanecer flor después de un rato
    setTimeout(() => {
      svg.style.transition = 'opacity 0.5s';
      svg.style.opacity = '0';
      setTimeout(() => svg.remove(), 500);
    }, 8000);
  }

  // ---------- BOTÓN DOSIS EXTRA ----------
  extraBtn.addEventListener('click', () => {
    const frase = frasesGrandes[Math.floor(Math.random() * frasesGrandes.length)];
    bigMessage.textContent = frase;
    bigMessage.classList.remove('hidden');
    bigMessage.classList.add('show');
    setTimeout(() => {
      bigMessage.classList.remove('show');
      setTimeout(() => bigMessage.classList.add('hidden'), 400);
    }, 2500);
  });

  // ---------- LLUVIA DE PÉTALOS ----------
  function crearPetalo() {
    const petalo = document.createElement('div');
    petalo.className = 'petal';
    petalo.textContent = ['🌸', '💮', '🌷', '🌼', '🌻', '🪷'][Math.floor(Math.random() * 6)];
    petalo.style.left = Math.random() * 100 + '%';
    petalo.style.animationDuration = Math.random() * 5 + 6 + 's';
    petalo.style.fontSize = (Math.random() * 20 + 14) + 'px';
    petalsContainer.appendChild(petalo);
    petalo.addEventListener('animationend', () => petalo.remove());
  }

  setInterval(crearPetalo, 800);
  for (let i = 0; i < 8; i++) {
    setTimeout(crearPetalo, i * 200);
  }

  // ========== REPRODUCTOR DE MÚSICA ==========
  let player;

  window.onYouTubeIframeAPIReady = function() {
    player = new YT.Player('player-container', {
      videoId: YOUTUBE_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        modestbranding: 1,
        loop: 1,
        playlist: YOUTUBE_VIDEO_ID,
        mute: 1,
        playsinline: 1,
        enablejsapi: 1,
        origin: window.location.origin
      },
      events: {
        'onReady': (event) => {
          // Precarga silenciosa
          event.target.playVideo();
          setTimeout(() => {
            event.target.pauseVideo();
            event.target.seekTo(0);
          }, 500);
        },
        'onError': (e) => {
          console.error('Error en YouTube:', e.data);
        }
      }
    });
  };

  // ========== BOTÓN CLICK AQUÍ ==========
  blackoutBtn.addEventListener('click', () => {
    blackOverlay.classList.remove('hidden');
    setTimeout(() => {
      if (player && player.playVideo) {
        player.unMute();
        player.seekTo(0);
        player.playVideo();
      }
      visualizer.classList.add('pulse');
    }, 5000);
  });

})();