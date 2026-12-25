
/* =========================================================
   WVM LAB — SCRIPT PRINCIPAL
   Menu, filtros, demonstrações, formulário e fundo animado
========================================================= */


/* =========================================================
   1. CONFIGURAÇÕES GERAIS
========================================================= */

const reduceMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


/* =========================================================
   2. MENU RESPONSIVO
========================================================= */

const menuButton = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

menuButton?.addEventListener('click', () => {
  const isOpen = menu?.classList.toggle('open') ?? false;

  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});

menu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');

    if (menuButton) {
      menuButton.textContent = '☰';
    }
  });
});


/* =========================================================
   3. PROGRESSO DA ROLAGEM E ANO
========================================================= */

const progress = document.getElementById('scroll-progress');
const year = document.getElementById('year');

function updateProgress() {
  if (!progress) return;

  const doc = document.documentElement;
  const maxScroll = doc.scrollHeight - doc.clientHeight;

  const percentage = maxScroll > 0
    ? (window.scrollY / maxScroll) * 100
    : 0;

  progress.style.width = `${percentage}%`;
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

window.addEventListener('resize', updateProgress, {
  passive: true
});

updateProgress();

if (year) {
  year.textContent = new Date().getFullYear();
}


/* =========================================================
   4. FILTROS DA VITRINE
========================================================= */

const filters = [...document.querySelectorAll('.filter')];
const modelCards = [...document.querySelectorAll('.model-card')];

filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(filter => {
      filter.classList.toggle('active', filter === button);
    });

    const selectedFilter = button.dataset.filter;

    modelCards.forEach(card => {
      const shouldShow =
        selectedFilter === 'todos' ||
        card.dataset.category === selectedFilter;

      card.classList.toggle('hidden', !shouldShow);
    });
  });
});


/* =========================================================
   5. ELEMENTOS DA DEMONSTRAÇÃO
========================================================= */

const demoModal = document.getElementById('demo-modal');
const demoFrame = document.getElementById('demo-frame');
const demoStage = document.getElementById('demo-stage');
const demoTitle = document.getElementById('demo-title');
const demoChoose = document.getElementById('demo-choose');

const selectedModel = document.getElementById('selected-model');

let activeCard = null;
let lastFocus = null;
let chosenModel = '';
let closeTimer = null;


/* =========================================================
   6. ALTERNÂNCIA DE VERSÕES
========================================================= */

modelCards.forEach(card => {
  const frame = card.querySelector('.preview-frame iframe');

  const versionButtons = card.querySelectorAll(
    '.version[data-src]'
  );

  versionButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (!frame) return;

      const source = button.dataset.src;

      if (!source) return;

      frame.src = source;

      card.querySelectorAll('.version').forEach(version => {
        version.classList.toggle('active', version === button);
      });

      const priceValue = card.querySelector(
        '.model-price strong'
      );

      if (priceValue && button.dataset.price) {
        priceValue.textContent =
          'R$ ' +
          Number(button.dataset.price).toLocaleString('pt-BR');
      }

      if (
        demoFrame &&
        activeCard === card &&
        demoModal?.classList.contains('open')
      ) {
        demoFrame.src = source;
      }
    });
  });
});


/* =========================================================
   7. ABRIR DEMONSTRAÇÃO
========================================================= */

function openDemo(card) {
  if (!card || !demoModal || !demoFrame) return;

  const source = card.querySelector(
    '.preview-frame iframe'
  );

  if (!source) return;

  if (closeTimer) {
    clearTimeout(closeTimer);
    closeTimer = null;
  }

  activeCard = card;
  lastFocus = document.activeElement;

  demoFrame.src = source.src;

  if (demoTitle) {
    demoTitle.textContent =
      'Demonstração: ' +
      (card.dataset.name || 'Modelo WVM');
  }

  demoModal.classList.add('open');
  demoModal.setAttribute('aria-hidden', 'false');

  document.body.classList.add('body-demo-open');

  setDemoDevice('desktop');

  window.setTimeout(() => {
    if (demoModal.classList.contains('open')) {
      demoModal.querySelector('.demo-close')?.focus();
    }
  }, reduceMotion ? 0 : 180);
}


/* =========================================================
   8. FECHAR DEMONSTRAÇÃO
========================================================= */

function closeDemo() {
  if (!demoModal) return;

  if (!demoModal.classList.contains('open')) return;

  demoModal.classList.remove('open');
  demoModal.setAttribute('aria-hidden', 'true');

  document.body.classList.remove('body-demo-open');

  if (closeTimer) {
    clearTimeout(closeTimer);
  }

  closeTimer = window.setTimeout(() => {
    if (
      !demoModal.classList.contains('open') &&
      demoFrame
    ) {
      demoFrame.src = 'about:blank';
    }

    closeTimer = null;
  }, reduceMotion ? 0 : 320);

  activeCard = null;

  lastFocus?.focus?.();
}


/* =========================================================
   9. ALTERNAR DESKTOP E CELULAR
========================================================= */

function setDemoDevice(device) {
  if (device !== 'desktop' && device !== 'mobile') {
    return;
  }

  demoStage?.classList.toggle(
    'mobile',
    device === 'mobile'
  );

  document.querySelectorAll('.demo-device').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.device === device
    );
  });
}


/* =========================================================
   10. EVENTOS DA DEMONSTRAÇÃO
========================================================= */

document.querySelectorAll('.preview-open').forEach(button => {
  button.addEventListener('click', () => {
    openDemo(button.closest('.model-card'));
  });
});

document.querySelectorAll('.preview-frame').forEach(frame => {
  frame.addEventListener('dblclick', () => {
    openDemo(frame.closest('.model-card'));
  });
});

demoModal?.querySelectorAll('[data-close-demo]').forEach(button => {
  button.addEventListener('click', closeDemo);
});

document.querySelectorAll('.demo-device').forEach(button => {
  button.addEventListener('click', () => {
    setDemoDevice(button.dataset.device);
  });
});

document.addEventListener('keydown', event => {
  if (
    event.key === 'Escape' &&
    demoModal?.classList.contains('open')
  ) {
    closeDemo();
  }
});


/* =========================================================
   11. ESCOLHER MODELO
========================================================= */

function chooseCard(card) {
  if (!card) return;

  const baseModel =
    card.querySelector('.choose-model')?.dataset.model || '';

  const activeVersion =
    card.querySelector('.version.active');

  const versionLabel =
    activeVersion?.dataset.label ||
    card.querySelector('.version-label')?.textContent?.trim() ||
    '';

  const versionPrice =
    activeVersion?.dataset.price ||
    card.querySelector('.model-price strong')
      ?.textContent?.replace(/[^0-9]/g, '') ||
    '';

  chosenModel =
    baseModel +
    (versionLabel ? ' — ' + versionLabel : '') +
    (
      versionPrice
        ? ' — R$ ' +
          Number(versionPrice).toLocaleString('pt-BR')
        : ''
    );

  if (selectedModel) {
    selectedModel.textContent = chosenModel
      ? 'Modelo selecionado: ' + chosenModel
      : 'Nenhum modelo selecionado — podemos definir juntos.';
  }

  closeDemo();

  document.getElementById('contato')?.scrollIntoView({
    behavior: reduceMotion ? 'auto' : 'smooth'
  });

  window.setTimeout(() => {
    document.getElementById('lead-name')?.focus({
      preventScroll: true
    });
  }, reduceMotion ? 0 : 450);
}

document.querySelectorAll('.choose-model').forEach(button => {
  button.addEventListener('click', () => {
    chooseCard(button.closest('.model-card'));
  });
});

demoChoose?.addEventListener('click', () => {
  chooseCard(activeCard);
});


/* =========================================================
   12. FORMULÁRIO — CONTATO PELO WHATSAPP
========================================================= */

const form = document.getElementById('lead-form');

form?.addEventListener('submit', event => {
  event.preventDefault();

  const name =
    document.getElementById('lead-name')?.value.trim() || '';

  const company =
    document.getElementById('lead-company')?.value.trim() || '';

  const phone =
    document.getElementById('lead-phone')?.value.trim() || '';

  const need =
    document.getElementById('lead-need')?.value || '';

  if (
    name.length < 2 ||
    company.length < 2 ||
    phone.replace(/\D/g, '').length < 8
  ) {
    alert('Confira seu nome, empresa e WhatsApp com DDD.');
    return;
  }

  const message = [
    'Olá, WVM Lab! Quero conversar sobre um projeto.',
    'Nome: ' + name,
    'Empresa/projeto: ' + company,
    'Meu WhatsApp: ' + phone,
    'Interesse: ' + need,
    'Modelo/versão: ' + (chosenModel || 'Ainda não escolhi')
  ].join('\n');

  const whatsappURL =
    'https://wa.me/5541985211280?text=' +
    encodeURIComponent(message);

  window.open(
    whatsappURL,
    '_blank',
    'noopener,noreferrer'
  );
});


/* =========================================================
   13. FUNDO TECNOLÓGICO — REDE DIGITAL
========================================================= */

(() => {
  const motionPreference = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  );

  // Respeita a preferência de movimento reduzido.
  if (motionPreference.matches) return;

  // Impede a criação de canvas duplicado.
  if (document.getElementById('wvm-network-bg')) return;

  const canvas = document.createElement('canvas');

  canvas.id = 'wvm-network-bg';
  canvas.setAttribute('aria-hidden', 'true');

  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    display: 'block',
    pointerEvents: 'none',
    zIndex: '0',
    opacity: '0.48'
  });

  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d', {
    alpha: true
  });

  if (!ctx) {
    canvas.remove();
    return;
  }

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = null;
  let pixelRatio = 1;

  const connectionDistance = 135;

  function getParticleCount() {
    const area = width * height;

    return Math.min(
      85,
      Math.max(28, Math.floor(area / 17000))
    );
  }

  function resizeCanvas() {
    pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      2
    );

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);

    ctx.setTransform(
      pixelRatio,
      0,
      0,
      pixelRatio,
      0,
      0
    );

    particles = Array.from(
      { length: getParticleCount() },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.30,
        vy: (Math.random() - 0.5) * 0.30,
        radius: Math.random() * 1.2 + 0.6
      })
    );

    drawNetwork();
  }

  function drawNetwork() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const particle = particles[i];

      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x <= 0 || particle.x >= width) {
        particle.vx *= -1;
        particle.x = Math.max(0, Math.min(width, particle.x));
      }

      if (particle.y <= 0 || particle.y >= height) {
        particle.vy *= -1;
        particle.y = Math.max(0, Math.min(height, particle.y));
      }

      // Pontos luminosos.
      ctx.beginPath();

      ctx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = 'rgba(74, 222, 166, 0.72)';
      ctx.fill();

      // Linhas entre pontos próximos.
      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j];

        const dx = particle.x - other.x;
        const dy = particle.y - other.y;
        const distance = Math.hypot(dx, dy);

        if (distance < connectionDistance) {
          const opacity =
            (1 - distance / connectionDistance) * 0.20;

          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);

          ctx.strokeStyle =
            `rgba(53, 211, 155, ${opacity})`;

          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    if (document.hidden) {
      animationId = null;
      return;
    }

    drawNetwork();

    animationId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (animationId !== null || document.hidden) return;

    animationId = requestAnimationFrame(animate);
  }

  function stopAnimation() {
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  }

  function handleMotionChange(event) {
    if (event.matches) {
      stopAnimation();
      canvas.remove();
    } else if (!canvas.isConnected) {
      document.body.prepend(canvas);
      resizeCanvas();
      startAnimation();
    }
  }

  window.addEventListener('resize', resizeCanvas, {
    passive: true
  });

  document.addEventListener(
    'visibilitychange',
    handleVisibilityChange
  );

  if (motionPreference.addEventListener) {
    motionPreference.addEventListener(
      'change',
      handleMotionChange
    );
  } else {
    motionPreference.addListener(handleMotionChange);
  }

  resizeCanvas();
  startAnimation();

})();
