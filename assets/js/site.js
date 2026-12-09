// 小果冻 · 庄园档案 —— 公共脚本
// 根据 <body data-page="..."> 渲染对应页面，数据来自 data/*.js

(function () {
  "use strict";

  const D = {
    profile: window.PROFILE || null,
    career: window.CAREER || null,
    moments: window.MOMENTS || null,
  };

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function fill(selector, html) {
    const node = $(selector);
    if (node) node.innerHTML = html;
  }

  function resultClass(result) {
    if (/冠军/.test(result)) return "result result--champion";
    if (/亚军/.test(result)) return "result result--runner";
    if (/季军|四强|12 强|八强/.test(result)) return "result result--third";
    return "result";
  }

  function chips(list) {
    return (list || []).map(function (item) {
      return '<span class="chip">' + esc(item) + "</span>";
    }).join("");
  }

  function selectAward(items) {
    return '<ul class="awards">' + items.map(function (item) {
      return '<li><span class="awards__year">' + esc(item.time) + "</span>" +
        '<span class="awards__text">' + item.text + "</span></li>";
    }).join("") + "</ul>";
  }

  function titleCard(item, index) {
    return '<div class="honor-title" data-reveal>' +
      '<svg class="medal" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">' +
      '<circle cx="12" cy="9" r="5.2" /><path d="M8.4 13.4 7 21l5-2.6L17 21l-1.4-7.6" /></svg>' +
      '<div class="honor-title__num">TITLE ' + String(index + 1).padStart(2, "0") + " · " + esc(item.note) + "</div>" +
      '<div class="honor-title__name">' + esc(item.event) + "</div>" +
      '<div class="honor-title__meta">' + esc(item.team) + "</div>" +
      "</div>";
  }

  function timelineMarkup(items) {
    return '<ol class="timeline">' + items.map(function (item) {
      return '<li class="timeline__item' + (item.gold ? " timeline__item--gold" : "") + '" data-reveal>' +
        '<div class="timeline__date">' + esc(item.date) + "</div>" +
        '<h3 class="timeline__title">' + esc(item.title) + "</h3>" +
        (item.text ? '<p class="timeline__text">' + esc(item.text) + "</p>" : "") +
        "</li>";
    }).join("") + "</ol>";
  }

  function momentCard(item, index) {
    return '<article class="moment" data-reveal style="transition-delay:' + index * 50 + 'ms">' +
      '<div class="moment__top"><span class="moment__num">MOMENT ' + esc(item.num) + "</span>" +
      '<span class="moment__tag">' + esc(item.tag) + "</span></div>" +
      '<h3 class="moment__title">' + esc(item.title) + "</h3>" +
      '<p class="moment__text">' + esc(item.text) + "</p>" +
      (item.quote ? '<p class="moment__quote">' + esc(item.quote) + "</p>" : "") +
      "</article>";
  }

  function galleryCard(item) {
    if (item.src) {
      return '<figure class="gallery__item"><img src="' + esc(item.src) + '" alt="' + esc(item.caption || "小果冻赛场照片") + '" loading="lazy" />' +
        '<figcaption class="sr-only">' + esc(item.caption || "") + "</figcaption></figure>";
    }
    return '<div class="gallery__item"><span>PHOTO SLOT</span><small>' + esc(item.caption || "待补充") + "</small></div>";
  }

  /* ---------- 统计数字 ---------- */

  function animateNumber(node) {
    const target = Number(node.getAttribute("data-count")) || 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = String(target);
      return;
    }
    const start = performance.now();
    const duration = 900;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      node.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
      else node.textContent = String(target);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 各页面 ---------- */

  function renderHome() {
    const p = D.profile;
    const c = D.career;
    if (!p) return;

    fill("#heroName", esc(p.nick));
    fill("#heroLatin", esc(p.latin));
    fill("#heroQuote", esc(p.heroLead));
    fill("#heroTags", [
      '<span class="hero__tag hero__tag--hot">' + esc(p.team) + "</span>",
      '<span class="hero__tag">' + esc(p.role) + "</span>",
      '<span class="hero__tag">' + esc(p.position) + "</span>",
      '<span class="hero__tag">' + esc(p.id) + "</span>",
    ].join(""));

    fill("#heroStats", (c ? c.stats : []).map(function (s) {
      const suffix = s.suffix ? " " + esc(s.suffix) : "";
      return '<div class="stat"><div class="stat__num"><span data-count="' + Number(s.value) + '">0</span><small>' + suffix + "</small></div>" +
        '<div class="stat__label">' + esc(s.label) + " · " + esc(s.note) + "</div></div>";
    }).join(""));

    fill("#homeIntro", (p.intro || []).slice(0, 2).map(function (text) {
      return '<p class="moment__text">' + esc(text) + "</p>";
    }).join(""));

    fill("#quickInfo", (p.facts || []).slice(0, 6).map(function (row) {
      return '<div class="info-row"><dt>' + esc(row.k) + "</dt><dd>" + esc(row.v) + "</dd></div>";
    }).join(""));

    fill("#homeTitles", (c ? c.titles : []).map(titleCard).join(""));
    fill("#homeTimeline", timelineMarkup((c ? c.timeline : []).slice(-3)));
    fill("#homeMoments", (D.moments ? D.moments.moments.slice(0, 2).map(momentCard) : []).join(""));

    $$("[data-count]").forEach(function (node) {
      node.textContent = "0";
    });
  }

  function renderProfile() {
    const p = D.profile;
    if (!p) return;
    fill("#profileFacts", (p.facts || []).map(function (row) {
      return '<div class="info-row"><dt>' + esc(row.k) + "</dt><dd>" + esc(row.v) + "</dd></div>";
    }).join(""));
    fill("#profileStrengths", (p.strengths || []).map(function (s) {
      return '<div class="panel" data-reveal><div class="panel__label">' + esc(s.title) + "</div>" +
        '<p class="moment__text">' + esc(s.text) + "</p></div>";
    }).join(""));
    fill("#profileIntro", (p.intro || []).map(function (text) {
      return "<p>" + esc(text) + "</p>";
    }).join(""));
    fill("#profileNicknames", chips(p.nicknames));
    fill("#nicknameOrigin", esc(p.nicknameOrigin));
    fill("#profileQuirks", (p.quirks || []).map(function (text) {
      return "<li>" + esc(text) + "</li>";
    }).join(""));
    fill("#profileSocials", (p.socials || []).map(function (s) {
      const label = '<span class="info-row__k">' + esc(s.label) + "</span>";
      return s.href
        ? '<li><a class="chip chip--hot" href="' + esc(s.href) + '" target="_blank" rel="noopener noreferrer">' + label + " " + esc(s.value) + "</a></li>"
        : '<li><span class="chip">' + label + " " + esc(s.value) + "</span></li>";
    }).join(""));
  }

  function renderCareer() {
    const c = D.career;
    if (!c) return;
    fill("#careerTimeline", timelineMarkup(c.timeline));
    fill("#careerTitles", c.titles.map(titleCard).join(""));
    fill("#careerRunnerUps", selectAward(c.runnerUps.map(function (item) {
      return { time: item.note, text: "<strong>" + esc(item.event) + "</strong> · " + esc(item.team) };
    })));
    fill("#careerPersonal", selectAward(c.personal.map(function (item) {
      return { time: item.year, text: item.text };
    })));
  }

  function renderRecords() {
    const c = D.career;
    if (!c) return;
    const body = $("#recordsBody");
    const filters = $$("[data-filter]");
    let active = "all";

    const counts = {
      all: c.records.length,
      ivl: c.records.filter(function (r) { return r.type === "ivl"; }).length,
      coa: c.records.filter(function (r) { return r.type === "coa"; }).length,
      other: c.records.filter(function (r) { return r.type === "other"; }).length,
    };
    fill("#recordSummary", [
      { n: counts.all, l: "全部记录" },
      { n: counts.ivl, l: "IVL 联赛" },
      { n: 5, l: "冠军" },
      { n: 4, l: "亚军" },
    ].map(function (item) {
      return '<div class="summary__item"><strong>' + item.n + "</strong><span>" + item.l + "</span></div>";
    }).join(""));

    function paint() {
      const rows = c.records.filter(function (row) {
        return active === "all" || row.type === active;
      });
      if (!rows.length) {
        body.innerHTML = '<tr><td class="table__empty" colspan="5">这个分类下还没有记录。</td></tr>';
        return;
      }
      body.innerHTML = rows.map(function (row) {
        return "<tr>" +
          '<td class="t-year">' + esc(row.time) + "</td>" +
          '<td class="t-event">' + esc(row.event) + "</td>" +
          '<td class="t-stage">' + esc(row.stage) + "</td>" +
          '<td class="t-team">' + esc(row.team) + "</td>" +
          '<td><span class="' + resultClass(row.result) + '">' + esc(row.result) + "</span></td>" +
          "</tr>";
      }).join("");
    }

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        active = btn.getAttribute("data-filter");
        filters.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === btn));
        });
        paint();
      });
    });
    paint();
  }

  function renderMoments() {
    const m = D.moments;
    if (!m) return;
    fill("#momentsGrid", m.moments.map(momentCard).join(""));
    fill("#galleryGrid", (m.gallery || []).map(galleryCard).join(""));
  }

  /* ---------- 通用 ---------- */

  function initChrome() {
    const header = $(".topbar");
    if (header) {
      const sync = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
      sync();
      window.addEventListener("scroll", sync, { passive: true });
    }

    const toggle = $("[data-nav-toggle]");
    const nav = $("#nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }

    $$("[data-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
    $$("[data-updated]").forEach(function (node) {
      const source = D.profile && D.profile.updated;
      if (source) node.textContent = source;
    });
  }

  function initReveal() {
    const nodes = $$("[data-reveal]");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-visible"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    nodes.forEach(function (n) { observer.observe(n); });

    // 数字动画在滚动到可见时触发
    const counters = $$("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
      const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateNumber(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (n) { counterObserver.observe(n); });
    }
  }

  function init() {
    initChrome();
    const page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    if (page === "profile") renderProfile();
    if (page === "career") renderCareer();
    if (page === "records") renderRecords();
    if (page === "moments") renderMoments();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
