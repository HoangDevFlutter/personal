(function () {
  var root = document.documentElement;
  var content = window.CONTENT || {};
  var titles = {
    vi: "Nguyễn Đình Hoàng, Mobile Developer",
    en: "Nguyễn Đình Hoàng, Mobile Developer",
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

  // Đưa nội dung vào mục và cho mục đó hiện ra. Không có nội dung thì mục vẫn ẩn.
  function fill(id, nodes) {
    if (!nodes.length) return;
    var section = document.getElementById(id);
    var list = section.querySelector("[data-list]");
    list.append.apply(list, nodes);
    list.hidden = false;
    section.hidden = false;
  }

  function each(items, build) {
    return (items || []).map(build);
  }

  function bullets(points) {
    return points && points.length && el("ul", "", each(points, function (point) {
      return el("li", "", [text(point)]);
    }));
  }

  function entry(period, title, place, points) {
    return el("li", "", [
      el("p", "period", [text(period)]),
      el("div", "", [
        el("h3", "", [text(title)]),
        el("p", "place", [text(place)]),
        bullets(points),
      ]),
    ]);
  }

  fill("about", each(content.about, function (paragraph) {
    return el("p", "", [text(paragraph)]);
  }));

  fill("skills", each(content.skills, function (group) {
    return el("div", "", [
      el("dt", "", [text(group.name)]),
      el("dd", "", group.items.reduce(function (nodes, item, index) {
        return nodes.concat(index ? ", " : [], text(item));
      }, [])),
    ]);
  }));

  fill("projects", each(content.projects, function (project) {
    var image = null;
    if (project.image) {
      image = el("img");
      image.src = project.image;
      image.alt = "";
      image.loading = "lazy";
    }
    var name = text(project.name);
    return el("article", "", [
      image,
      el("h3", "", [project.url ? link(project.url, name) : name]),
      project.period && el("p", "period", [text(project.period)]),
      project.description && el("p", "summary", [text(project.description)]),
      bullets(project.points),
      project.tech && el("p", "tech", [document.createTextNode(project.tech.join(", "))]),
    ]);
  }));

  fill("experience", each(content.experience, function (job) {
    return entry(job.period, job.role, job.company, job.points);
  }));

  fill("education", each(content.education, function (item) {
    return entry(item.period, item.degree, item.school);
  }));

  fill("awards", each(content.awards, function (award) {
    return entry(award.period, award.title, award.note);
  }));

  if (content.email) {
    var email = document.getElementById("email");
    email.append(link("mailto:" + content.email, text(content.email)));
    email.hidden = false;
  }

  // Menu gồm đúng những mục đang hiện, theo thứ tự trên trang.
  document.querySelectorAll("main section[id]:not([hidden])").forEach(function (section) {
    var item = el("a");
    item.href = "#" + section.id;
    section.querySelectorAll("h2 > span").forEach(function (span) {
      item.append(span.cloneNode(true));
    });
    document.getElementById("nav").append(item);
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
