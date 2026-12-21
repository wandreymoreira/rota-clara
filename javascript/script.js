
(() => {
  const body = document.body;
  const header = document.getElementById("header");
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("menu-toggle");
  const overlay = document.getElementById("overlay");
  const links = document.querySelectorAll(".header__link");

  // Mesmo breakpoint do CSS: a partir daqui o menu vira horizontal
  const desktopQuery = window.matchMedia("(min-width: 64rem)");

  const isOpen = () => nav.classList.contains("header__nav--open");

  function openMenu() {
    nav.classList.add("header__nav--open");
    overlay.classList.add("header__overlay--visible");
    body.classList.add("page--menu-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
  }

  function closeMenu() {
    nav.classList.remove("header__nav--open");
    overlay.classList.remove("header__overlay--visible");
    body.classList.remove("page--menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
  }

  // Abrir / fechar
  toggle.addEventListener("click", () => (isOpen() ? closeMenu() : openMenu()));
  overlay.addEventListener("click", closeMenu);

  // Fecha ao clicar em um link (do menu ou do botão)
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

  // Fecha com ESC e devolve o foco ao botão
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      closeMenu();
      toggle.focus();
    }
  });

  // Fecha ao entrar no layout desktop
  desktopQuery.addEventListener("change", (e) => {
    if (e.matches) closeMenu();
  });

  // Sombra no header ao rolar a página
  const onScroll = () => {
    header.classList.toggle("header--scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Destaca o link da seção visível
  const sections = [...links]
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((link) =>
              link.classList.toggle(
                "header__link--active",
                link.getAttribute("href") === `#${entry.target.id}`
              )
            );
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Ano atual no rodapé
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();


