(() => {
  "use strict";

  /* ---------- i18n ---------- */
  const ES = {
    "skip": "Saltar al contenido",
    "nav.about": "Sobre mí",
    "nav.skills": "Habilidades",
    "nav.projects": "Proyectos",
    "nav.experience": "Experiencia",
    "nav.education": "Formación",
    "nav.contact": "Contacto",
    "hero.status": "Abierto a trabajo · Software, embebidos y seguridad",
    "hero.lead": "Estudiante de Ingeniería Informática en la Universidad de Córdoba, mención en Ingeniería de Computadores. Trabajo sobre todo con C y C++, desde sistemas embebidos y de tiempo real hasta computación paralela, y también desarrollo aplicaciones web con Java y Spring Boot.",
    "hero.cta1": "Ver proyectos",
    "hero.cta2": "Contactar",
    "about.title": "Sobre mí",
    "about.p1": "Soy estudiante de Ingeniería Informática (mención en Ingeniería de Computadores) en la Universidad de Córdoba, con interés en el desarrollo de software de bajo nivel, los sistemas embebidos y la ciberseguridad.",
    "about.p2": "Mi base técnica está en C y C++: estructuras de datos, programación de sistemas en Linux y computación paralela con OpenMP y MPI. He programado microcontroladores ARM y ESP32, y desarrollo mi TFG de telemetría en tiempo real sobre bus CAN con el UCO Electric Racing Team. También he creado aplicaciones con Java y Spring Boot trabajando en equipo con Scrum.",
    "about.p3": "Soy Tesorero y Vocal de RRSS del Consejo de Estudiantes de la EPSC, y busco oportunidades para comenzar mi etapa profesional en desarrollo de software, sistemas embebidos o ciberseguridad.",
    "facts.loc": "Ubicación",
    "facts.study": "Estudios",
    "facts.studyv": "Ingeniería Informática · UCO",
    "facts.grad": "Fin de grado",
    "facts.focus": "Intereses",
    "facts.focusv": "Embebidos · Paralela · Seguridad",
    "skills.title": "Habilidades",
    "skills.prog": "Programación",
    "skills.embedded": "Embebidos y tiempo real",
    "skills.telemetry": "Telemetría",
    "skills.rma": "Planificación RMA · AADL",
    "skills.systems": "Sistemas y computación paralela",
    "skills.data": "Web, bases de datos y redes",
    "skills.method": "Ingeniería del software",
    "skills.req": "Requisitos IEEE 830",
    "skills.tests": "Pruebas unitarias",
    "skills.ai": "Sistemas expertos (CLIPS)",
    "skills.soft": "Habilidades blandas",
    "soft.1": "Trabajo en equipo",
    "soft.2": "Gestión de proyectos",
    "soft.3": "Representación estudiantil",
    "soft.4": "Comunicación",
    "soft.5": "Organización de eventos",
    "projects.title": "Proyectos",
    "p.tfgbadge": "TFG",
    "p.tfgtitle": "Monitorización en tiempo real de una motocicleta eléctrica de competición",
    "p.tfg": "Trabajo de Fin de Grado con el UCO Electric Racing Team (MotoStudent): lectura y decodificación de tramas del bus CAN, integración de sensores de temperatura y corriente, diseño electrónico (protoboard y PCB) con firmware a bajo nivel en C++, y telemetría inalámbrica en tiempo real hacia boxes mediante enlaces IoT de largo alcance.",
    "tag.embedded": "Embebidos",
    "tag.telemetry": "Telemetría",
    "p.mpititle": "Clúster MPICH con Docker",
    "p.mpi": "Proyecto de Arquitecturas Paralelas: un clúster MPICH con imágenes Docker propias (base, onbuild y clúster) y scripts de automatización en Bash, para compilar y ejecutar programas MPI en C distribuidos entre varios nodos.",
    "p.webtitle": "Gestión de Club Náutico",
    "p.web": "Aplicación web con Spring Boot desarrollada en equipo con Scrum para Programación Web: gestión de socios, familias, embarcaciones, patrones, alquileres, reservas e inscripciones, con vistas MVC y API REST.",
    "p.se": "Proyecto de Ingeniería del Software en C++: aplicación para gestionar inscripciones y planes de convalidación del programa SICUE, con perfiles de estudiante, profesor y administrador.",
    "p.ongoing": "En curso",
    "p.uco": "Apuntes, prácticas y trabajos de toda la carrera, organizados por asignatura y compartidos como recurso para otros estudiantes.",
    "p.portfolio": "Esta web: un portfolio bilingüe y adaptable, hecho con HTML, CSS y JavaScript sin frameworks.",
    "tag.team": "Trabajo en equipo",
    "projects.more": "Ver todos los repositorios en GitHub →",
    "exp.title": "Experiencia",
    "exp.date1": "oct. 2026 – actualidad",
    "exp.role1": "Tesorero · Consejo de Estudiantes",
    "exp.type": "Media jornada · Híbrido",
    "exp.desc1": "Gestión económica, control presupuestario y tramitación de recursos financieros del consejo; planificación y ejecución de mejoras de infraestructura y servicios para el alumnado de la escuela.",
    "exp.date2": "oct. 2025 – actualidad",
    "exp.role2": "Vocal de RRSS · Consejo de Estudiantes",
    "exp.type2": "Media jornada · Híbrido",
    "exp.desc2": "Estrategia digital, creación de contenido y comunicación institucional coordinada con la dirección del centro. Portavoz de la Universidad de Córdoba ante la RITSI, la red nacional de consejos de estudiantes de Ingeniería Informática, y organización de eventos académicos y estudiantiles.",
    "edu.title": "Formación",
    "edu.degree": "Grado en Ingeniería Informática · Mención en Ingeniería de Computadores",
    "edu.l1": "Programación: C, C++ (POO, plantillas, STL), Python y Java; estructuras de datos y análisis de complejidad.",
    "edu.l2": "Sistemas y arquitectura: sistemas operativos, administración Linux, microprogramación, ensamblador MIPS, computación paralela (OpenMP, MPI) y evaluación de rendimiento.",
    "edu.l3": "Embebidos y tiempo real: ARM LPC2300 (Keil), ESP32 (ESP-IDF), planificación RMA, AADL, diseño digital con VHDL y electrónica con OrCAD.",
    "edu.l4": "Redes: sockets en C, Cisco Packet Tracer y Wireshark.",
    "edu.l5": "Ingeniería del software y web: requisitos IEEE 830, UML, Scrum, pruebas unitarias y Spring Boot.",
    "edu.l6": "Inteligencia artificial: sistemas expertos en CLIPS, búsqueda heurística y adversarial.",
    "contact.title": "Hablemos",
    "contact.text": "¿Buscas a alguien para desarrollo de software, sistemas embebidos o ciberseguridad? Escríbeme cuando quieras.",
    "contact.email": "Enviar un email",
    "footer.top": "Volver arriba ↑"
  };

  const ROLES = {
    en: ["Computer Engineering student", "C / C++ developer", "Embedded & real-time systems", "Parallel computing · OpenMP & MPI", "Java & Spring Boot"],
    es: ["Estudiante de Ing. Informática", "Desarrollador C / C++", "Sistemas embebidos y tiempo real", "Computación paralela · OpenMP y MPI", "Java y Spring Boot"]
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
