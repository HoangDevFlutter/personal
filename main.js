(function () {
  var root = document.documentElement;
  var content = window.CONTENT || {};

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

  function fill(name, build) {
    var target = document.querySelector('[data-fill="' + name + '"]');
    (content[name] || []).forEach(function (item, index) {
      target.append(build(item, index));
    });
  }

  function chips(items) {
    return items && items.length && el("ul", "chips", items.map(function (item) {
      return el("li", "", [text(item)]);
    }));
  }

  function details(points, open) {
    if (!points || !points.length) return null;
    var node = el("details", "", [
      el("summary", "", [
        el("span", "when-closed", [text({ vi: "Xem chi tiết", en: "Show details" })]),
        el("span", "when-open", [text({ vi: "Thu gọn", en: "Hide details" })]),
      ]),
      el("ul", "", points.map(function (point) {
        return el("li", "", [text(point)]);
      })),
    ]);
    node.open = !!open;
    return node;
  }

  // Một hàng: thời gian hoặc nhãn bên trái, nội dung bên phải.
  function row(label, children) {
    return el("article", "row", [el("p", "when", [text(label)]), el("div", "", children)]);
  }

  fill("about", function (paragraph) {
    return el("p", "", [text(paragraph)]);
  });

  fill("experience", function (job, index) {
    var points = job.points || [];
    return row(job.period, [
      el("h3", "", [text(job.role)]),
      el("p", "place", [text(job.company)]),
      points.length && el("p", "", [text(points[0])]),
      details(points.slice(1), index === 0),
    ]);
  });

  fill("projects", function (project) {
    var name = text(project.name);
    return row(project.period, [
      el("h3", "", [project.url ? link(project.url, name) : name]),
      project.description && el("p", "", [text(project.description)]),
      chips(project.tech),
      details(project.points),
    ]);
  });

  fill("skills", function (group) {
    return row(group.name, [chips(group.items)]);
  });

  fill("education", function (item) {
    return row(item.period, [el("h3", "", [text(item.degree)]), el("p", "place", [text(item.school)])]);
  });

  fill("awards", function (award) {
    return row(award.period, [el("h3", "", [text(award.title)]), el("p", "place", [text(award.note)])]);
  });

  if (content.email) {
    var email = document.getElementById("email");
    email.append(link("mailto:" + content.email, text(content.email)));
    email.hidden = false;
  }

  // Menu đánh dấu mục đang xem.
  var links = {};
  document.querySelectorAll("#nav a").forEach(function (item) {
    links[item.hash.slice(1)] = item;
  });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var item = links[entry.target.id];
      if (!item) return;
      if (entry.isIntersecting) item.setAttribute("aria-current", "true");
      else item.removeAttribute("aria-current");
    });
  }, { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll("main > section").forEach(function (section) {
    spy.observe(section);
  });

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

  // Ngôn ngữ và giao diện
  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  var buttons = document.querySelectorAll("[data-set-lang]");
  function setLang(lang) {
    root.lang = lang;
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
    });
  }
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLang(button.dataset.setLang);
      remember("lang", root.lang);
    });
  });
  setLang(root.lang);

  document.getElementById("theme").addEventListener("click", function () {
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    remember("theme", root.dataset.theme);
  });
})();
