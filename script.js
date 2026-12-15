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
  const whatsapp = document.getElementById("whatsapp").value.trim();

  if (nome.length < 2 || whatsapp.length < 8) {
    retorno.textContent = "Por favor, informe seu nome e um WhatsApp válido.";
    retorno.style.color = "#dc2626";
    return;
  }

const seuNumero = "5541999809260"; // Substitua pelo seu número de WhatsApp no formato internacional (sem espaços ou símbolos)
const mensagem = `Olá, WVM Lab! Me chamo ${nome} (WhatsApp: ${whatsapp}) e gostaria de solicitar um orçamento.`;
const url = `https://wa.me{seuNumero}?text=${encodeURIComponent(mensagem)}`;

retorno.textContent = "Abrindo seu WhatsApp...";
retorno.style.color = "#16a34a";
window.open(url, "_blank");
form.reset();

});