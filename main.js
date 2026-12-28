(function () {
  var root = document.documentElement;
  var content = window.CONTENT || {};
  var titles = {
    vi: "Hoàng, lập trình viên Flutter",
    en: "Hoàng, Flutter developer",
  };

  function el(tag, className, children) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    (children || []).forEach(function (child) {
      if (child) node.append(child);
    });
    return node;
  }

  // "abc" giữ nguyên; { vi, en } thành hai span, CSS chỉ hiện ngôn ngữ đang chọn.
  function text(value) {
    if (!value) return null;
    if (typeof value === "string") return document.createTextNode(value);
    var fragment = document.createDocumentFragment();
    ["vi", "en"].forEach(function (lang) {
      var span = el("span");
      span.lang = lang;
      span.textContent = value[lang] || value.vi || value.en || "";
      fragment.append(span);
    });
    return fragment;
  }

  function link(href, child) {
    var a = el("a", "", [child]);
    a.href = href;
    return a;
  }

  function show(id, nodes) {
    if (!nodes.length) return;
    var section = document.getElementById(id);
    section.querySelector("[data-list]").append.apply(
      section.querySelector("[data-list]"), nodes);
    section.hidden = false;

    var item = link("#" + id);
    section.querySelectorAll("h2 > span").forEach(function (span) {
      item.append(span.cloneNode(true));
    });
    document.getElementById("nav").append(item);
  }

  show("projects", (content.projects || []).map(function (project) {
    var name = text(project.name);
    return el("article", "", [
      el("h3", "", [project.url ? link(project.url, name) : name]),
      project.description && el("p", "", [text(project.description)]),
    ]);
  }));

  show("experience", (content.experience || []).map(function (job) {
    return el("li", "", [
      el("p", "period", [text(job.period)]),
      el("div", "", [
        el("h3", "", [text(job.role)]),
        el("p", "company", [text(job.company)]),
        job.description && el("p", "", [text(job.description)]),
      ]),
    ]);
  }));

  show("skills", content.skills && content.skills.length
    ? [document.createTextNode(content.skills.join(", "))] : []);

  show("contact", content.email
    ? [link("mailto:" + content.email, text(content.email))] : []);

  // Video trận đấu chỉ chạy khi đang ở trong màn hình, và luôn có nút dừng.
  var video = document.getElementById("battle");
  var toggle = document.getElementById("battle-toggle");
  var stopped = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function play() {
    var started = video.play();
    if (started) started.catch(function () {});
  }

  ["play", "pause"].forEach(function (event) {
    video.addEventListener(event, function () {
      toggle.classList.toggle("playing", !video.paused);
    });
  });
  toggle.hidden = false;
  toggle.addEventListener("click", function () {
    stopped = !video.paused;
    if (stopped) video.pause(); else play();
  });
  new IntersectionObserver(function (entries) {
    if (!entries[entries.length - 1].isIntersecting) video.pause();
    else if (!stopped) play();
  }, { threshold: 0.35 }).observe(video);

  var buttons = document.querySelectorAll("[data-set-lang]");

  function setLang(lang) {
    root.lang = lang;
    document.title = titles[lang];
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLang(button.dataset.setLang);
      try { localStorage.setItem("lang", button.dataset.setLang); } catch (e) {}
    });
  });

  setLang(root.lang);
})();
