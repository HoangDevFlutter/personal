(function () {
  const LANGUAGES = ["vi", "en"];
  // A thin line just above the middle of the viewport decides which section is current.
  const CURRENT_SECTION_MARGIN = "-45% 0px -54% 0px";
  const VIDEO_VISIBLE_RATIO = 0.35;

  const root = document.documentElement;
  const content = window.CONTENT;

  function createElement(tag, className, children = []) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    children.forEach((child) => {
      if (child) element.append(child);
    });
    return element;
  }

  // A plain string is shown as is. A { vi, en } pair becomes two spans, and CSS shows the selected language.
  function createText(source) {
    if (!source) return null;
    if (typeof source === "string") return document.createTextNode(source);
    const fragment = document.createDocumentFragment();
    LANGUAGES.forEach((language) => {
      const span = createElement("span");
      span.lang = language;
      span.textContent = source[language] || source.vi || source.en || "";
      fragment.append(span);
    });
    return fragment;
  }

  function createLink(href, child) {
    const anchor = createElement("a", "", [child]);
    anchor.href = href;
    return anchor;
  }

  function createChips(labels) {
    if (!labels || !labels.length) return null;
    return createElement("ul", "chips", labels.map((label) => createElement("li", "", [createText(label)])));
  }

  function createDetails(points, isOpen = false) {
    if (!points || !points.length) return null;
    const details = createElement("details", "", [
      createElement("summary", "", [
        createElement("span", "when-closed", [createText({ vi: "Xem chi tiết", en: "Show details" })]),
        createElement("span", "when-open", [createText({ vi: "Thu gọn", en: "Hide details" })]),
      ]),
      createElement("ul", "", points.map((point) => createElement("li", "", [createText(point)]))),
    ]);
    details.open = isOpen;
    return details;
  }

  // A period or group name on the left, content on the right.
  function createRow(label, children) {
    return createElement("article", "row", [
      createElement("p", "row-label", [createText(label)]),
      createElement("div", "", children),
    ]);
  }

  function createTitledRow(label, title, subtitle) {
    return createRow(label, [
      createElement("h3", "", [createText(title)]),
      createElement("p", "row-subtitle", [createText(subtitle)]),
    ]);
  }

  function createJobRow(job, index) {
    const [summary, ...morePoints] = job.points || [];
    const row = createTitledRow(job.period, job.role, job.company);
    const isNewestJob = index === 0;
    [summary && createElement("p", "", [createText(summary)]), createDetails(morePoints, isNewestJob)]
      .filter(Boolean)
      .forEach((child) => row.lastElementChild.append(child));
    return row;
  }

  function createProjectRow(project) {
    const name = createText(project.name);
    return createRow(project.period, [
      createElement("h3", "", [project.url ? createLink(project.url, name) : name]),
      project.description && createElement("p", "", [createText(project.description)]),
      createChips(project.tech),
      createDetails(project.points),
    ]);
  }

  function renderSection(name, createEntry) {
    const container = document.querySelector(`[data-fill="${name}"]`);
    (content[name] || []).forEach((entry, index) => container.append(createEntry(entry, index)));
  }

  function renderContent() {
    renderSection("about", (paragraph) => createElement("p", "", [createText(paragraph)]));
    renderSection("experience", createJobRow);
    renderSection("projects", createProjectRow);
    renderSection("skills", (group) => createRow(group.name, [createChips(group.items)]));
    renderSection("education", (study) => createTitledRow(study.period, study.degree, study.school));
    renderSection("awards", (award) => createTitledRow(award.period, award.title, award.note));

    if (content.email) {
      const emailLine = document.getElementById("email");
      emailLine.append(createLink(`mailto:${content.email}`, createText(content.email)));
      emailLine.hidden = false;
    }
  }

  function highlightCurrentSection() {
    const linksBySection = new Map();
    document.querySelectorAll("#nav a").forEach((link) => linksBySection.set(link.hash.slice(1), link));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const link = linksBySection.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: CURRENT_SECTION_MARGIN });
    document.querySelectorAll("main > section").forEach((section) => observer.observe(section));
  }

  // The battle video plays only while on screen and always offers a pause button.
  function setUpBattleVideo() {
    const video = document.getElementById("battle");
    const toggleButton = document.getElementById("battle-toggle");
    let isStoppedByUser = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function playVideo() {
      video.play().catch((error) => {
        // Scrolling away before playback starts aborts the request, which is expected.
        if (error.name !== "AbortError") console.warn("The battle video could not start.", error);
      });
    }

    ["play", "pause"].forEach((eventName) => {
      video.addEventListener(eventName, () => toggleButton.classList.toggle("playing", !video.paused));
    });
    toggleButton.hidden = false;
    toggleButton.addEventListener("click", () => {
      isStoppedByUser = !video.paused;
      if (isStoppedByUser) video.pause();
      else playVideo();
    });

    new IntersectionObserver((entries) => {
      const isVisible = entries[entries.length - 1].isIntersecting;
      if (!isVisible) video.pause();
      else if (!isStoppedByUser) playVideo();
    }, { threshold: VIDEO_VISIBLE_RATIO }).observe(video);
  }

  function savePreference(key, preference) {
    try {
      localStorage.setItem(key, preference);
    } catch (error) {
      console.warn(`The "${key}" preference could not be saved.`, error);
    }
  }

  function setUpLanguageSwitch() {
    const languageButtons = document.querySelectorAll("[data-set-lang]");

    function applyLanguage(language) {
      root.lang = language;
      languageButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.setLang === language));
      });
    }

    languageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        applyLanguage(button.dataset.setLang);
        savePreference("lang", root.lang);
      });
    });
    applyLanguage(root.lang);
  }

  function setUpThemeToggle() {
    document.getElementById("theme").addEventListener("click", () => {
      const isDark = root.dataset.theme
        ? root.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme: dark)").matches;
      root.dataset.theme = isDark ? "light" : "dark";
      savePreference("theme", root.dataset.theme);
    });
  }

  renderContent();
  highlightCurrentSection();
  setUpBattleVideo();
  setUpLanguageSwitch();
  setUpThemeToggle();
})();
