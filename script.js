(() => {
  "use strict";

  /* ---------- i18n ---------- */
  const ES = {
    "skip": "Saltar al contenido",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.education": "Formación",
    "nav.contact": "Contacto",
    "hero.status": "Abierto a prácticas y colaboraciones",
    "hero.lead": "Estudio Ingeniería Informática en la Universidad de Córdoba y desarrollo software con C, C++, Python y Java. Me interesan especialmente el desarrollo de software y la ciberseguridad.",
    "hero.cta1": "Ver proyectos",
    "hero.cta2": "Contactar",
    "about.title": "Sobre mí",
    "about.p1": "Soy estudiante de Ingeniería Informática en la Universidad de Córdoba. Me gusta entender cómo funcionan las cosas a bajo nivel, por eso C y C++ han sido mis lenguajes principales, y ahora estoy ampliando con Python y Java.",
    "about.p2": "Combino la formación universitaria con cursos online y proyectos personales. Me interesan la ciberseguridad, el diseño de software limpio y trabajar en equipos donde pueda seguir aprendiendo.",
    "about.p3": "Estoy abierto a prácticas, colaboraciones y nuevas oportunidades en el mundo tecnológico.",
    "facts.loc": "Ubicación",
    "facts.study": "Estudios",
    "facts.studyv": "Ingeniería Informática · UCO",
    "facts.focus": "Intereses",
    "facts.focusv": "Desarrollo · Ciberseguridad",
    "skills.title": "Habilidades",
    "skills.prog": "Programación",
    "skills.data": "Web y bases de datos",
    "skills.tools": "Herramientas y sistemas",
    "skills.soft": "Habilidades blandas",
    "soft.1": "Trabajo en equipo",
    "soft.2": "Resolución de problemas",
    "soft.3": "Aprendizaje continuo",
    "soft.4": "Comunicación",
    "projects.title": "Proyectos",
    "p.web": "Aplicación web en equipo para Programación Web: gestión de socios, embarcaciones, alquileres y reservas, con vistas MVC y una API REST.",
    "p.se": "Proyecto final de Ingeniería del Software: aplicación para gestionar solicitudes SICUE y planes de convalidación para estudiantes, profesores y administradores.",
    "p.ongoing": "En curso",
    "p.uco": "Apuntes, prácticas y trabajos de toda la carrera, organizados por asignatura y compartidos como recurso para otros estudiantes.",
    "p.portfolio": "Esta web: un portfolio bilingüe y adaptable, hecho con HTML, CSS y JavaScript sin frameworks.",
    "tag.team": "Trabajo en equipo",
    "projects.more": "Ver todos los repositorios en GitHub →",
    "edu.title": "Formación",
    "edu.date": "En curso",
    "edu.degree": "Grado en Ingeniería Informática",
    "edu.desc": "Programación, estructuras de datos, bases de datos, sistemas operativos, redes, ingeniería del software y desarrollo web.",
    "edu.date2": "Continuo",
    "edu.self": "Aprendizaje autodidacta",
    "edu.selfdesc": "Cursos online y proyectos personales centrados en C++, Python y fundamentos de ciberseguridad.",
    "contact.title": "Hablemos",
    "contact.text": "¿Tienes unas prácticas, un proyecto o simplemente quieres conectar? Escríbeme cuando quieras.",
    "contact.email": "Enviar un email",
    "footer.top": "Volver arriba ↑"
  };

  const ROLES = {
    en: ["Computer Engineering student", "C / C++ developer", "Cybersecurity enthusiast", "Lifelong learner"],
    es: ["Estudiante de Ing. Informática", "Desarrollador C / C++", "Apasionado de la ciberseguridad", "Aprendiendo siempre"]
  };

  const nodes = document.querySelectorAll("[data-i18n]");
  const EN = {};
  nodes.forEach(n => { EN[n.dataset.i18n] = n.textContent; });

  const toggle = document.getElementById("lang-toggle");
  let lang = localStorage.getItem("lang") ||
    ((navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en");

  function applyLang(l) {
    lang = l;
    const dict = l === "es" ? ES : EN;
    nodes.forEach(n => {
      const v = dict[n.dataset.i18n];
      if (v) n.textContent = v;
    });
    document.documentElement.lang = l;
    toggle.textContent = l === "es" ? "EN" : "ES";
    toggle.setAttribute("aria-label", l === "es" ? "Switch to English" : "Cambiar a español");
    localStorage.setItem("lang", l);
    restartTyping();
  }
  toggle.addEventListener("click", () => applyLang(lang === "es" ? "en" : "es"));

  /* ---------- Typing effect ---------- */
  const typed = document.getElementById("typed");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;

  function restartTyping() {
    clearTimeout(timer);
    const words = ROLES[lang];
    if (reduceMotion) { typed.textContent = words[0]; return; }
    let w = 0, c = words[0].length, deleting = true;
    typed.textContent = words[0];
    const tick = () => {
      const word = words[w];
      c += deleting ? -1 : 1;
      typed.textContent = word.slice(0, c);
      let delay = deleting ? 35 : 70;
      if (!deleting && c === word.length) { deleting = true; delay = 2200; }
      else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 2200);
  }

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById("burger");
  const links = document.getElementById("nav-links");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", e => {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Nav border on scroll ---------- */
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Active section + reveal ---------- */
  if ("IntersectionObserver" in window) {
    const navLinks = [...links.querySelectorAll("a")];
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          navLinks.forEach(a => a.classList.toggle("is-active", a.hash === "#" + en.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

    const revealEls = document.querySelectorAll(".section__head, .about, .card, .timeline__item");
    const rev = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); rev.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => { el.classList.add("reveal"); rev.observe(el); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  applyLang(lang);
})();
