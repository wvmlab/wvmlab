// 1. Menu mobile (abre e fecha no celular)
const btnMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", () => {
  menu.classList.toggle("aberto");
});

// Fecha o menu mobile ao clicar em qualquer link
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
  });
});

// 2. Animação suave conforme os elementos entram na tela
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("ativo");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// 3. Validação simples do formulário
const form = document.getElementById("form-lead");
const retorno = document.getElementById("mensagem-retorno");

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const empresa = document.getElementById("empresa").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();

  if (nome.length < 2 || empresa.length < 2 || whatsapp.length < 8) {
    retorno.textContent = "Por favor, informe seu nome, empresa e um WhatsApp válido.";
    retorno.style.color = "#dc2626";
    return;
  }

const seuNumero = "5541999809260";
  const parametrosUrl = new URLSearchParams(window.location.search);
  const modeloEscolhido = parametrosUrl.get("modelo");
  const linhaModelo = modeloEscolhido ? `\nModelo escolhido: *${modeloEscolhido}*` : "";
  const mensagem = `Olá, WVM Lab! Me chamo ${nome}, sou da empresa/comércio *${empresa}* (WhatsApp: ${whatsapp}).${linhaModelo} Li os termos no site (até 3 dias / 50% entrada) e quero contratar minha página.`;
  const url = "https://wa.me/" + seuNumero + "?text=" + encodeURIComponent(mensagem);

retorno.textContent = "Abrindo seu WhatsApp...";
retorno.style.color = "#16a34a";
window.open(url, "_blank");
form.reset();


});
const canvas = document.getElementById('ondas-dna');

if (canvas) {
  const ctx = canvas.getContext('2d');
  let largura, altura;
  let tempo = 0;

  function ajustarTamanho() {
    largura = canvas.width = canvas.parentElement.offsetWidth;
    altura = canvas.height = canvas.parentElement.offsetHeight;
  }

  window.addEventListener('resize', ajustarTamanho);
  ajustarTamanho();

  function desenharOndas() {
    ctx.clearRect(0, 0, largura, altura);
    tempo += 0.015;

    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.strokeStyle = i % 2 === 0 
        ? 'rgba(16, 185, 129, 0.65)'
        : 'rgba(52, 211, 153, 0.45)';
      ctx.lineWidth = 2;

      for (let x = 0; x <= largura; x += 6) {
        const direcao = i % 2 === 0 ? 1 : -1;
        const y = (altura / 2) + 
                  Math.sin(x * 0.005 + tempo + i * 0.6) * (45 * direcao) + 
                  Math.cos(x * 0.003 - tempo * 0.5) * 20;

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    requestAnimationFrame(desenharOndas);
  }

  desenharOndas();
}
const btnCopiar = document.getElementById("btn-copiar-email");

if (btnCopiar) {
  btnCopiar.addEventListener("click", () => {
    navigator.clipboard.writeText("contato.wvmlab@gmail.com");
    btnCopiar.textContent = "Copiado!";
    setTimeout(() => {
      btnCopiar.textContent = "Copiar";
    }, 2000);
  });
}
