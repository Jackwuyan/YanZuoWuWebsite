(() => {
  "use strict";

  const config = window.SITE_CONFIG;
  if (!config?.content) throw new Error("SITE_CONFIG could not be loaded.");

  const storageKey = "yzw-language";
  const languages = ["en", "zh"];
  let language = readLanguage();
  let revealObserver;
  let sectionObserver;

  function readLanguage() {
    try {
      const saved = localStorage.getItem(storageKey);
      return languages.includes(saved) ? saved : "en";
    } catch (_error) {
      return "en";
    }
  }

  function saveLanguage(value) {
    try { localStorage.setItem(storageKey, value); } catch (_error) { /* Storage is optional. */ }
  }

  function sectionHeading(section, id) {
    return `<div class="section-heading reveal"><p class="section-label">${section.label}</p><h2 id="${id}">${section.title}</h2></div>`;
  }

  function renderHero(copy) {
    document.querySelector("[data-hero]").innerHTML = `
      <div class="hero-layout">
        <div class="hero-identity">
          <p class="hero-kicker reveal">${copy.hero.roles}</p>
          <h1 id="hero-title" class="reveal">${copy.hero.name}<span class="sr-only">${language === "zh" ? " — Yan Zuo Wu / Jack Wu" : " — 吴彦佐 / Jack Wu"}</span></h1>
          <p class="hero-statement reveal">${copy.hero.statement}</p>
          <a class="hero-scroll cta-button" href="#about"><span>${copy.common.scroll}</span><span aria-hidden="true">↓</span></a>
        </div>
        <div class="hero-context reveal">
          <p>${copy.hero.detail}</p>
          <p class="hero-location">${copy.hero.location}</p>
        </div>
        <div class="hero-preview reveal">
          <a class="hero-preview-link" href="#sekiro-project"><figure><img src="images/projects/sekiro/cover.webp" alt="${copy.hero.previewAlt}" fetchpriority="high"></figure></a>
          <a class="hero-project-cta cta-button cta-button-secondary" href="#sekiro-project"><span>${copy.common.viewProject}</span><span aria-hidden="true">↘</span></a>
        </div>
      </div>`;
  }

  function renderAbout(copy) {
    const about = copy.about;
    document.querySelector("[data-about]").innerHTML = `
      ${sectionHeading(about, "about-title")}
      <div class="about-layout">
        <figure class="portrait reveal"><img src="images/profile-web.jpg" alt="${about.portraitAlt}" width="900" height="1350"></figure>
        <div class="about-copy">
          <div class="about-facts reveal"><p><strong>${about.name}</strong><span>${about.preferred}</span></p><p>${about.education}</p><p>${about.location}</p></div>
          <div class="about-text">${about.paragraphs.map((paragraph) => `<p class="reveal">${paragraph}</p>`).join("")}</div>
        </div>
      </div>`;
  }

  function projectCard(project, copy) {
    const button = `<button class="case-button cta-button" type="button" data-open-case="${project.id}"><span>${copy.common.viewCase}</span><span aria-hidden="true">↗</span></button>`;
    const projectAnchor = project.id === "sekiro" ? ` id="sekiro-project"` : "";
    if (project.layout === "featured") {
      return `<article${projectAnchor} class="project-card project-featured reveal"><div class="project-media"><img src="${project.cover}" alt="${project.coverAlt}" loading="lazy"></div><div class="project-copy"><p class="project-category">${project.category}</p><h3>${project.title}</h3><p class="project-summary">${project.summary}</p><dl><div><dt>${copy.common.role}</dt><dd>${project.role}</dd></div><div><dt>${copy.common.tools}</dt><dd>${project.tools}</dd></div></dl>${button}</div></article>`;
    }
    if (project.layout === "wide") {
      return `<article class="project-card project-wide reveal"><div class="project-media"><img src="${project.cover}" alt="${project.coverAlt}" loading="lazy"></div><div class="project-copy"><p class="project-category">${project.category}</p><h3>${project.title}</h3><p class="project-summary">${project.summary}</p>${button}</div></article>`;
    }
    return `<article class="project-card project-standard reveal"><div class="project-media"><img src="${project.cover}" alt="${project.coverAlt}" loading="lazy"></div><div class="project-copy"><p class="project-category">${project.category}</p><h3>${project.title}</h3><p class="project-summary">${project.summary}</p>${button}</div></article>`;
  }

  function renderWork(copy) {
    const work = copy.work;
    const featured = work.projects.find((project) => project.layout === "featured");
    const standards = work.projects.filter((project) => project.layout === "standard");
    const wide = work.projects.find((project) => project.layout === "wide");
    document.querySelector("[data-work]").innerHTML = `
      <div class="work-intro">${sectionHeading(work, "work-title")}<p class="work-deck reveal">${work.intro}</p></div>
      <div class="project-list">${projectCard(featured, copy)}<div class="project-pair">${standards.map((project) => projectCard(project, copy)).join("")}</div>${projectCard(wide, copy)}</div>`;
  }

  function renderExperience(copy) {
    const section = copy.experience;
    const education = section.education;
    const current = section.current;
    document.querySelector("[data-experience]").innerHTML = `
      ${sectionHeading(section, "experience-title")}
      <div class="experience-grid">
        <article class="experience-item reveal"><p class="experience-period">${education.period}</p><div><h3>${education.institution}</h3><p class="experience-subtitle">${education.program} · ${education.location}</p><p>${education.description}</p></div></article>
        <article class="experience-item current-work reveal"><p class="experience-period">${copy.common.current}</p><div><h3>${current.title}</h3><p class="experience-subtitle">${current.subtitle}</p><ul>${current.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul><p>${current.description}</p></div></article>
      </div>`;
  }

  function renderPractice(copy) {
    const practice = copy.practice;
    document.querySelector("[data-practice]").innerHTML = `
      ${sectionHeading(practice, "practice-title")}
      <div class="practice-grid">${practice.groups.map(([title, items]) => `<article class="practice-group reveal"><h3>${title}</h3><ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul></article>`).join("")}</div>`;
  }

  function renderResearch(copy) {
    const research = copy.research;
    document.querySelector("[data-research]").innerHTML = `
      <div class="research-top">${sectionHeading(research, "research-title")}<p class="research-intro reveal">${research.intro}</p></div>
      <blockquote class="research-quote reveal">${research.quote}</blockquote>
      <div class="theme-grid">${research.themes.map(([title, description], index) => `<article class="theme reveal ${index < 3 ? "theme-primary" : ""}"><h3>${title}</h3><p>${description}</p></article>`).join("")}</div>
      <p class="research-closing reveal">${research.closing}</p>`;
  }

  function renderContact(copy) {
    const contact = copy.contact;
    document.querySelector("[data-contact]").innerHTML = `
      <p class="section-label reveal">${contact.label}</p><div class="contact-layout"><h2 id="contact-title" class="reveal">${contact.title}</h2><div class="contact-copy reveal"><p>${contact.message}</p><p class="contact-email-address">${config.email}</p><a class="contact-email-action cta-button" href="mailto:${config.email}" aria-label="${contact.emailLabel}"><span>${contact.emailAction}</span><span aria-hidden="true">↗</span></a></div></div>`;
  }

  function renderFooter(copy) {
    const footer = copy.footer;
    document.querySelector("[data-footer]").innerHTML = `<div><strong>${footer.name}</strong><span>${footer.role}</span></div><span>${footer.location}</span><span>${footer.copyright}</span>`;
  }

  function renderDialog(project, copy) {
    const dialog = document.querySelector("[data-case-dialog]");
    const detail = project.detail;
    document.querySelector("[data-case-content]").innerHTML = `
      <header class="case-header"><p>${project.category} · ${project.status}</p><h2 id="case-title">${project.title}</h2><p>${project.summary}</p></header>
      <div class="case-meta"><div><span>${copy.common.role}</span><p>${project.role}</p></div><div><span>${copy.common.tools}</span><p>${project.tools}</p></div></div>
      <div class="case-narrative"><section><h3>${copy.common.overview}</h3><p>${detail.overview}</p></section><section><h3>${copy.common.process}</h3><p>${detail.process}</p></section><section><h3>${copy.common.learning}</h3><p>${detail.learning}</p></section></div>
      <section class="case-gallery"><h3>${copy.common.selectedImages}</h3>${detail.gallery.map(([src, alt, caption], index) => `<figure class="${index === 0 ? "gallery-lead" : ""}"><img src="${src}" alt="${alt}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join("")}</section>`;
    dialog.showModal();
    document.body.classList.add("dialog-open");
  }

  function closeDialog() {
    const dialog = document.querySelector("[data-case-dialog]");
    if (dialog.open) dialog.close();
    document.body.classList.remove("dialog-open");
  }

  function updateGlobal(copy) {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    document.title = copy.meta.title;
    document.querySelector('meta[name="description"]').content = copy.meta.description;
    document.querySelector(".skip-link").textContent = copy.accessibility.skip;
    document.querySelector(".language-switch").setAttribute("aria-label", copy.accessibility.language);
    document.querySelectorAll("[data-nav]").forEach((link) => { link.textContent = copy.nav[link.dataset.nav]; });
    document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    const menu = document.querySelector(".menu-toggle");
    menu.querySelector(".sr-only").textContent = menu.getAttribute("aria-expanded") === "true" ? copy.accessibility.closeMenu : copy.accessibility.openMenu;
    document.querySelector("[data-dialog-close] .sr-only").textContent = copy.accessibility.closeCase;
  }

  function render() {
    const copy = config.content[language];
    updateGlobal(copy);
    renderHero(copy);
    renderAbout(copy);
    renderWork(copy);
    renderExperience(copy);
    renderPractice(copy);
    renderResearch(copy);
    renderContact(copy);
    renderFooter(copy);
    document.querySelectorAll("[data-open-case]").forEach((button) => button.addEventListener("click", () => {
      const project = copy.work.projects.find((item) => item.id === button.dataset.openCase);
      renderDialog(project, copy);
    }));
    initializeObservers();
  }

  function setLanguage(next) {
    if (!languages.includes(next) || next === language) return;
    closeDialog();
    language = next;
    saveLanguage(language);
    render();
  }

  function setMenu(open) {
    const button = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".mobile-menu");
    const copy = config.content[language];
    button.setAttribute("aria-expanded", String(open));
    button.querySelector(".sr-only").textContent = open ? copy.accessibility.closeMenu : copy.accessibility.openMenu;
    menu.hidden = !open;
    document.querySelector("[data-header]").classList.toggle("menu-active", open);
    document.body.classList.toggle("menu-open", open);
    if (open) menu.querySelector("a").focus();
  }

  function initializeObservers() {
    revealObserver?.disconnect();
    sectionObserver?.disconnect();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    } else {
      revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      }), { threshold: 0.08, rootMargin: "0px 0px -5%" });
      document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
    }
    sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll("[data-nav]").forEach((link) => link.classList.toggle("is-active", link.dataset.nav === entry.target.id));
    }), { rootMargin: "-35% 0px -55%", threshold: 0 });
    document.querySelectorAll("#about, #work, #experience, #practice, #research, #contact").forEach((section) => sectionObserver.observe(section));
  }

  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  document.querySelector(".menu-toggle").addEventListener("click", (event) => setMenu(event.currentTarget.getAttribute("aria-expanded") !== "true"));
  document.querySelectorAll(".mobile-menu a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
  document.querySelector("[data-dialog-close]").addEventListener("click", closeDialog);
  document.querySelector("[data-case-dialog]").addEventListener("close", () => document.body.classList.remove("dialog-open"));
  document.querySelector("[data-case-dialog]").addEventListener("click", (event) => { if (event.target === event.currentTarget) closeDialog(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && document.querySelector(".menu-toggle").getAttribute("aria-expanded") === "true") setMenu(false); });
  window.addEventListener("scroll", () => document.querySelector("[data-header]").classList.toggle("is-scrolled", scrollY > 12), { passive: true });

  render();
})();
