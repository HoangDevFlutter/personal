(function () {
  const LANGUAGES = ["vi", "en"];
  // A thin line just above the middle of the viewport decides which section is current.
  const CURRENT_SECTION_MARGIN = "-45% 0px -54% 0px";
  // Start months are written as YYYY-MM.
  const YEAR_LENGTH = 4;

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

  function createPoint({ label, text }) {
    return createElement("li", "", [
      createElement("strong", "point-label", [createText(label)]),
      createText(text),
    ]);
  }

  function createDetails(points) {
    if (!points || !points.length) return null;
    return createElement("details", "", [
      createElement("summary", "", [
        createElement("span", "when-closed", [createText({ vi: "Xem chi tiết", en: "Show details" })]),
        createElement("span", "when-open", [createText({ vi: "Thu gọn", en: "Hide details" })]),
      ]),
      createElement("ul", "", points.map(createPoint)),
    ]);
  }

  // A label on the left, content on the right.
  function createRow(label, children, labelClass = "row-label") {
    return createElement("article", "row", [
      createElement("p", labelClass, [createText(label)]),
      createElement("div", "", children),
    ]);
  }

  function createTitledRow(period, title, subtitle) {
    return createRow(period, [
      createElement("h3", "", [createText(title)]),
      createElement("p", "row-subtitle", [createText(subtitle)]),
    ], "row-label period");
  }

  function createJobEntry(job) {
    return createTimelineEntry("timeline-entry is-job", job, [
      createElement("h4", "", [createText(job.company)]),
      createElement("p", "row-subtitle", [createText(job.role)]),
      createElement("p", "", [createText(job.summary)]),
      createDetails(job.points),
    ]);
  }

  function createProjectEntry(project) {
    const name = createText(project.name);
    return createTimelineEntry("timeline-entry", project, [
      createElement("h4", "", [project.url ? createLink(project.url, name) : name]),
      createElement("p", "", [createText(project.description)]),
      createChips(project.tech),
      createDetails(project.points),
    ]);
  }

  function createTimelineEntry(className, { start }, children) {
    const year = start.slice(0, YEAR_LENGTH);
    const element = createElement("li", className, [createElement("p", "period", [year]), ...children]);
    return { start, year, element };
  }

  // Entries alternate between both sides of a central axis and are grouped by the year they started.
  function renderTimeline() {
    const entries = [...content.projects.map(createProjectEntry), ...content.experience.map(createJobEntry)]
      .sort((first, second) => second.start.localeCompare(first.start));
    const entryListsByYear = new Map();

    entries.forEach(({ year, element }) => {
      if (!entryListsByYear.has(year)) entryListsByYear.set(year, createElement("ol", "timeline-entries"));
      const entryList = entryListsByYear.get(year);
      element.style.setProperty("--row", entryList.children.length + 1);
      entryList.append(element);
    });

    const timeline = document.getElementById("timeline");
    entryListsByYear.forEach((entryList, year) => {
      timeline.append(createElement("h3", "timeline-year", [year]), entryList);
    });
  }

  function createContactItem({ label, text, url }) {
    return createElement("li", "", [
      createElement("span", "contact-label", [createText(label)]),
      createLink(url, createText(text)),
    ]);
  }

  function renderSection(name, createEntry) {
    const container = document.querySelector(`[data-fill="${name}"]`);
    (content[name] || []).forEach((entry, index) => container.append(createEntry(entry, index)));
  }

  function renderContent() {
    renderSection("about", (paragraph) => createElement("p", "", [createText(paragraph)]));
    renderTimeline();
    renderSection("skills", (group) => createRow(group.name, [createChips(group.items)]));
    renderSection("education", (study) => createTitledRow(study.period, study.degree, study.school));
    renderSection("awards", (award) => createTitledRow(award.period, award.title, award.note));
    renderSection("contact", createContactItem);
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
    document.querySelectorAll("main > section, footer").forEach((section) => observer.observe(section));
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
  setUpLanguageSwitch();
  setUpThemeToggle();
})();
