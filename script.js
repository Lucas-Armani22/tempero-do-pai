/* =========================================================
   MARMITEX TEMPERO DO PAI — SCRIPT.JS
   ========================================================= */

/* ============ CONFIGURAÇÃO CENTRAL ============
   Altere aqui número, links e horário de funcionamento.
   Tudo no site usa estes valores. */
const config = {
  whatsappNumero: "5517988382947", // DDI+DDD+número, apenas dígitos
  whatsappLink: "https://wa.me/message/NWSEQHP74D3XD1",
  instagram: "https://www.instagram.com/marmitextemperodopai",
  // Dias da semana: 0 = domingo ... 6 = sábado
  horario: {
    diasFuncionamento: [1], // 1 = segunda-feira
    inicio: "10:30",
    fim: "13:45",
    diaLabel: "Segunda-feira",
  },
  mensagens: {
    pedido: "Olá! Vim pelo site do Tempero do Pai e gostaria de fazer um pedido. 🍴",
    pequena: "Olá! Vim pelo site do Tempero do Pai e gostaria de pedir uma marmita pequena. 🍴",
    media: "Olá! Vim pelo site do Tempero do Pai e gostaria de pedir uma marmita média. 🍴",
    grande: "Olá! Vim pelo site do Tempero do Pai e gostaria de pedir uma marmita grande. 🍴",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  initMenuMobile();
  initWhatsappButtons();
  initScrollSuave();
  initRevealAnimations();
  initStatusFuncionamento();
  initNavbarShrink();
  initAvaliacaoCounter();
});

/* ============ MENU MOBILE ============ */
function initMenuMobile() {
  const burger = document.getElementById("navBurger");
  const menu = document.getElementById("navMenu");
  if (!burger || !menu) return;

  const fecharMenu = () => {
    menu.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  };

  burger.addEventListener("click", () => {
    const aberto = menu.classList.toggle("is-open");
    burger.classList.toggle("is-open", aberto);
    burger.setAttribute("aria-expanded", String(aberto));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", fecharMenu);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharMenu();
  });
}

/* ============ BOTÕES DO WHATSAPP ============ */
function initWhatsappButtons() {
  const botoes = document.querySelectorAll(".js-whatsapp");

  botoes.forEach((botao) => {
    botao.addEventListener("click", (e) => {
      e.preventDefault();
      const chave = botao.dataset.msg || "pedido";
      const texto = config.mensagens[chave] || config.mensagens.pedido;
      const url = `${config.whatsappLink}?text=${encodeURIComponent(texto)}`;
      window.open(url, "_blank", "noopener");
    });
  });
}

/* ============ SCROLL SUAVE ============ */
function initScrollSuave() {
  const links = document.querySelectorAll('a[href^="#"]');
  const navbar = document.querySelector(".navbar");

  links.forEach((link) => {
    const destino = link.getAttribute("href");
    if (!destino || destino === "#") return;

    link.addEventListener("click", (e) => {
      const alvo = document.querySelector(destino);
      if (!alvo) return;
      e.preventDefault();

      const offset = navbar ? navbar.offsetHeight + 10 : 0;
      const posicao = alvo.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: posicao, behavior: "smooth" });
    });
  });
}

/* ============ ANIMAÇÕES DE ENTRADA (SCROLL REVEAL) ============ */
function initRevealAnimations() {
  const elementos = document.querySelectorAll(".reveal");
  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  elementos.forEach((el) => observer.observe(el));
}

/* ============ STATUS DE FUNCIONAMENTO ============ */
function initStatusFuncionamento() {
  const dot = document.getElementById("statusDot");
  const label = document.getElementById("statusLabel");
  if (!dot || !label) return;

  const agora = new Date();
  const diaAtual = agora.getDay();
  const minutosAgora = agora.getHours() * 60 + agora.getMinutes();

  const [horaIni, minIni] = config.horario.inicio.split(":").map(Number);
  const [horaFim, minFim] = config.horario.fim.split(":").map(Number);
  const minutosInicio = horaIni * 60 + minIni;
  const minutosFim = horaFim * 60 + minFim;

  const diaDeFuncionamento = config.horario.diasFuncionamento.includes(diaAtual);
  const dentroDoHorario =
    diaDeFuncionamento && minutosAgora >= minutosInicio && minutosAgora <= minutosFim;

  if (dentroDoHorario) {
    dot.classList.add("status-dot--aberto");
    dot.classList.remove("status-dot--fechado");
    label.textContent = "Aberto agora";
  } else {
    dot.classList.add("status-dot--fechado");
    dot.classList.remove("status-dot--aberto");
    label.textContent = "Fechado agora";
  }
}

/* ============ NAVBAR — LEVE ENCOLHIMENTO NO SCROLL ============ */
function initNavbarShrink() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  let ultimoEstado = false;

  window.addEventListener(
    "scroll",
    () => {
      const rolou = window.scrollY > 12;
      if (rolou !== ultimoEstado) {
        navbar.style.boxShadow = rolou ? "0 8px 24px -12px rgba(0,0,0,0.5)" : "none";
        ultimoEstado = rolou;
      }
    },
    { passive: true }
  );
}

/* ============ CONTADOR DA NOTA DE AVALIAÇÃO ============ */
function initAvaliacaoCounter() {
  const elemento = document.querySelector(".avaliacoes__nota");
  if (!elemento) return;

  const alvo = parseFloat(elemento.dataset.target || "5.0");
  let animado = false;

  const anima = () => {
    if (animado) return;
    animado = true;
    const duracao = 900;
    const inicio = performance.now();

    function passo(tempoAtual) {
      const progresso = Math.min((tempoAtual - inicio) / duracao, 1);
      const valor = (progresso * alvo).toFixed(1);
      elemento.textContent = valor;
      if (progresso < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            anima();
            observer.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    observer.observe(elemento);
  } else {
    anima();
  }
}
