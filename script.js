lucide.createIcons();
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("bruno-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

function updateThemeIcon() {

    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.innerHTML = isDark
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Ativar modo claro" : "Ativar modo noturno"
    );

    lucide.createIcons();
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    localStorage.setItem(
        "bruno-theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();
});

const mobileMenu = document.getElementById("mobile-menu");
const menu = document.getElementById("menu");

function setMobileMenuOpen(isOpen) {
    menu.classList.toggle("show", isOpen);
    mobileMenu.setAttribute("aria-expanded", isOpen);
    mobileMenu.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    mobileMenu.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    lucide.createIcons();
}

mobileMenu.addEventListener("click", () => {
    setMobileMenuOpen(!menu.classList.contains("show"));
});

menu.addEventListener("click", () => {
    if (menu.classList.contains("show")) {
        setMobileMenuOpen(false);
    }
});


function definirSaudacao() {
  const saudacaoEl = document.getElementById("saudacao");
  if (!saudacaoEl) return;

  const hora = new Date().getHours();
  let textoPt = "";
  let textoEn = "";

  if (hora >= 5 && hora < 12) {
    textoPt = "Bom dia,";
    textoEn = "Good morning,";
  } else if (hora >= 12 && hora < 18) {
    textoPt = "Boa tarde,";
    textoEn = "Good afternoon,";
  } else {
    textoPt = "Boa noite,";
    textoEn = "Good evening,";
  }

  // Atualiza os atributos para funcionar com seu botão de idioma
  saudacaoEl.setAttribute("data-pt", textoPt);
  saudacaoEl.setAttribute("data-en", textoEn);

  // Verifica se o site está em inglês ou português no momento
  const idiomaAtual = document.documentElement.lang || "pt";
  saudacaoEl.textContent = idiomaAtual.startsWith("en") ? textoEn : textoPt;
}

definirSaudacao();

document.addEventListener('DOMContentLoaded', () => {
    const splashScreen = document.getElementById('splash-screen');

    if (splashScreen) {
        // Trava a rolagem do portfólio durante a abertura
        document.body.style.overflow = 'hidden';

        // Aguarda 2.1 segundos e revela o portfólio suavemente
        setTimeout(() => {
            splashScreen.classList.add('ocultar');
            document.body.style.overflow = ''; // Restaura o comportamento padrão do seu CSS
        }, 2100);
    }
});
