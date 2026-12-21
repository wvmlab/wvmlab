// 1. Menu mobile (abre e fecha no celular)
const btnMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

function fecharMenuMobile() {
  if (!menu || !btnMenu) return;
  menu.classList.remove("aberto");
  btnMenu.setAttribute("aria-expanded", "false");
}

if (btnMenu && menu) {
  btnMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", String(aberto));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", fecharMenuMobile);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharMenuMobile();
  });
}

// 2. Animação suave conforme os elementos entram na tela
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("ativo");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// 3. Modelo escolhido via URL ou cards + selo interativo no formulário
const form = document.getElementById("form-lead");
const retorno = document.getElementById("mensagem-retorno");
const parametrosUrl = new URLSearchParams(window.location.search);
let modeloEscolhido = (parametrosUrl.get("modelo") || "").trim();

const caixaModelo = document.getElementById("modelo-selecionado-box");
const textoModelo = document.getElementById("modelo-selecionado-texto");
const btnLimparModelo = document.getElementById("btn-limpar-modelo");

function renderizarModeloEscolhido(mensagemExtra = "") {
  if (!caixaModelo || !textoModelo) return;
  if (modeloEscolhido) {
    textoModelo.innerHTML = `Modelo escolhido: <strong>${modeloEscolhido}</strong>`;
    caixaModelo.classList.add("ativo");
    caixaModelo.dataset.modeloSelecionado = modeloEscolhido;
    if (retorno) {
      retorno.textContent =
        mensagemExtra ||
        `Modelo selecionado: ${modeloEscolhido}. Preencha seus dados abaixo para enviar.`;
      retorno.style.color = "#34d399";
    }
  } else {
    caixaModelo.classList.remove("ativo");
    delete caixaModelo.dataset.modeloSelecionado;
    textoModelo.textContent = "";
  }
}

renderizarModeloEscolhido();

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-selecionar-modelo");
  if (!btn) return;
  modeloEscolhido = (btn.dataset.modelo || "").trim();
  renderizarModeloEscolhido(
    `Modelo selecionado: ${modeloEscolhido}. Preencha seus dados para enviar.`
  );
  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  document.getElementById("nome")?.focus({ preventScroll: true });
});

btnLimparModelo?.addEventListener("click", () => {
  modeloEscolhido = "";
  renderizarModeloEscolhido();
  if (retorno) retorno.textContent = "";
  const urlLimpa = `${window.location.pathname}${window.location.hash}`;
  window.history.replaceState({}, "", urlLimpa);
});

// 4. Contratação direta no WhatsApp comercial da WVM Lab
const WHATSAPP_WVM_COMERCIAL = "5541985211280";

if (form) {
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nome")?.value.trim() || "";
    const empresa = document.getElementById("empresa")?.value.trim() || "";
    const whatsapp = document.getElementById("whatsapp")?.value.trim() || "";
    const digitosWhatsapp = whatsapp.replace(/\D/g, "");

    if (nome.length < 2 || empresa.length < 2 || digitosWhatsapp.length < 8) {
      if (retorno) {
        retorno.textContent =
          "Por favor, informe seu nome, empresa e um WhatsApp válido com DDD.";
        retorno.style.color = "#fca5a5";
      }
      return;
    }

    const modelo = modeloEscolhido || "A definir";
    const mensagem = [
      "Olá, WVM Lab! Quero iniciar a contratação:",
      `• Nome: ${nome}`,
      `• Empresa/Produto: ${empresa}`,
      `• WhatsApp do cliente: ${whatsapp}`,
      `• Modelo: ${modelo}`
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_WVM_COMERCIAL}?text=${encodeURIComponent(mensagem)}`;

    if (retorno) {
      retorno.textContent =
        "Atendimento direto com a equipe WVM Lab no WhatsApp — respondemos por ordem de chegada. Se preferir, envie fotos, textos e referências para contato.wvmlab@gmail.com.";
      retorno.style.color = "#34d399";
    }

    const janela = window.open(url, "_blank", "noopener,noreferrer");
    if (!janela) {
      window.location.href = url;
    }

    form.reset();
    modeloEscolhido = "";
    renderizarModeloEscolhido();
  });
}

// 5. Barra de progresso de leitura + destaque do link ativo no menu
const barraProgresso = document.getElementById("leitura-progresso");
const secoesNav = [...document.querySelectorAll("main section[id]")];
const linksNav = [...document.querySelectorAll(".menu a[href^='#']")];

function atualizarNavegacao() {
  if (barraProgresso) {
    const doc = document.documentElement;
    const total = doc.scrollHeight - doc.clientHeight;
    const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
    barraProgresso.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }

  const posicao = window.scrollY + 140;
  let atual = "";
  secoesNav.forEach((sec) => {
    if (posicao >= sec.offsetTop) atual = sec.id;
  });

  linksNav.forEach((a) => {
    const ativo = a.getAttribute("href") === `#${atual}`;
    a.classList.toggle("ativo-nav", ativo);
  });
}

window.addEventListener("scroll", atualizarNavegacao, { passive: true });
atualizarNavegacao();

// 6. Filtros interativos da seção de exemplos
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const cardsExemplo = document.querySelectorAll(".card-exemplo");

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filtro = btn.dataset.filtro;
    botoesFiltro.forEach((b) => b.classList.toggle("ativo", b === btn));

    cardsExemplo.forEach((card) => {
      const cat = card.dataset.categoria;
      const mostrar = filtro === "todos" || cat === filtro;
      card.classList.toggle("escondido", !mostrar);
    });
  });
});

// 7. Malha tech interativa no Hero (pausa fora da tela para economizar GPU)
const canvas = document.getElementById("ondas-dna");
const heroSection = canvas?.closest(".hero");

if (canvas && heroSection) {
  const ctx = canvas.getContext("2d");
  const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let largura = 0;
  let altura = 0;
  let pontos = [];
  let heroVisivel = true;
  let rafId = null;
  const ponteiro = { x: -9999, y: -9999, ativo: false };

  function criarGrade() {
    const espacamento = largura < 640 ? 72 : 58;
    const cols = Math.ceil(largura / espacamento) + 1;
    const rows = Math.ceil(altura / espacamento) + 1;
    pontos = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const baseX = c * espacamento;
        const baseY = r * espacamento;
        pontos.push({ x: baseX, y: baseY, baseX, baseY, fase: (c + r) * 0.45 });
      }
    }
  }

  function ajustarTamanho() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    largura = heroSection.offsetWidth;
    altura = heroSection.offsetHeight;
    canvas.width = Math.floor(largura * dpr);
    canvas.height = Math.floor(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    criarGrade();
  }

  heroSection.addEventListener(
    "pointermove",
    (e) => {
      const rect = heroSection.getBoundingClientRect();
      ponteiro.x = e.clientX - rect.left;
      ponteiro.y = e.clientY - rect.top;
      ponteiro.ativo = true;
    },
    { passive: true }
  );

  heroSection.addEventListener("pointerleave", () => {
    ponteiro.ativo = false;
  });

  window.addEventListener("resize", ajustarTamanho);
  ajustarTamanho();

  let tempo = 0;

  function desenharMalha() {
    if (!heroVisivel) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, largura, altura);
    if (!reduzirMovimento) tempo += 0.018;

    const raioInteracao = 135;
    const distanciaConexao = 92;

    for (let i = 0; i < pontos.length; i++) {
      const p = pontos[i];
      const driftX = reduzirMovimento ? 0 : Math.cos(tempo + p.fase) * 5;
      const driftY = reduzirMovimento ? 0 : Math.sin(tempo * 0.85 + p.fase) * 5;
      let targetX = p.baseX + driftX;
      let targetY = p.baseY + driftY;

      if (ponteiro.ativo && !reduzirMovimento) {
        const dx = p.baseX - ponteiro.x;
        const dy = p.baseY - ponteiro.y;
        const dist = Math.hypot(dx, dy);
        if (dist < raioInteracao && dist > 0.001) {
          const forca = (1 - dist / raioInteracao) * 14;
          targetX += (dx / dist) * forca;
          targetY += (dy / dist) * forca;
        }
      }

      p.x += (targetX - p.x) * 0.12;
      p.y += (targetY - p.y) * 0.12;
    }

    ctx.lineWidth = 1;
    for (let i = 0; i < pontos.length; i++) {
      const a = pontos[i];
      for (let j = i + 1; j < pontos.length; j++) {
        const b = pontos[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < distanciaConexao) {
          const alpha = (1 - dist / distanciaConexao) * 0.22;
          ctx.strokeStyle = `rgba(52, 211, 153, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (let i = 0; i < pontos.length; i++) {
      const p = pontos[i];
      const brilho = ponteiro.ativo
        ? Math.max(0, 1 - Math.hypot(p.x - ponteiro.x, p.y - ponteiro.y) / raioInteracao)
        : 0;
      ctx.fillStyle =
        brilho > 0.05
          ? `rgba(16, 185, 129, ${(0.35 + brilho * 0.65).toFixed(3)})`
          : "rgba(16, 185, 129, 0.35)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6 + brilho * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduzirMovimento) {
      rafId = requestAnimationFrame(desenharMalha);
    }
  }

  const obsHero = new IntersectionObserver(
    (entries) => {
      heroVisivel = entries[0]?.isIntersecting ?? true;
      if (heroVisivel && !reduzirMovimento && !rafId) {
        rafId = requestAnimationFrame(desenharMalha);
      }
    },
    { threshold: 0.02 }
  );
  obsHero.observe(heroSection);

  desenharMalha();
}

// 8. Copiar e-mail de contato
const btnCopiar = document.getElementById("btn-copiar-email");

if (btnCopiar) {
  btnCopiar.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("contato.wvmlab@gmail.com");
      btnCopiar.textContent = "Copiado!";
    } catch {
      btnCopiar.textContent = "contato.wvmlab@gmail.com";
    }
    setTimeout(() => {
      btnCopiar.textContent = "Copiar";
    }, 2000);
  });
}