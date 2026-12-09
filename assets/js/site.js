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

  /* ---------- 逐场战绩 ---------- */

  function renderMatches() {
    const M = window.MATCHES;
    const list = $("#matchList");
    if (!M || !list) return;

    if (M.demo) {
      const notice = $("#matchNotice");
      if (notice) notice.hidden = false;
    }

    const slots = M.survivorSlots || ["lion", "WY", "487", "Jelly", "naiyu"];
    const matches = M.matches || [];
    const gameCount = matches.reduce(function (sum, m) { return sum + (m.games || []).length; }, 0);
    const wins = matches.filter(function (m) { return m.result === "win"; }).length;
    const loses = matches.filter(function (m) { return m.result === "lose"; }).length;

    fill("#matchSeason", esc(M.season) + " · " + esc(M.team));
    fill("#matchSummary", [
      { n: matches.length, l: "场次" },
      { n: wins, l: "胜" },
      { n: loses, l: "负" },
      { n: gameCount, l: "局数" },
    ].map(function (item) {
      return '<div class="summary__item"><strong>' + item.n + "</strong><span>" + item.l + "</span></div>";
    }).join(""));

    const resultMap = { win: "胜", lose: "负", draw: "平" };

    function matchMarkup(match) {
      const rows = (match.games || []).map(function (game) {
        const picks = slots.map(function (slot) {
          const value = (game.picks || {})[slot] || "—";
          const cls = slot === "Jelly" ? ' class="jelly"' : "";
          return "<td" + cls + ">" + esc(value) + "</td>";
        }).join("");
        return "<tr>" +
          "<td>" + esc(game.n) + "</td>" +
          "<td>" + esc(game.big || "—") + "</td>" +
          "<td>" + esc(game.small || "—") + "</td>" +
          "<td>" + esc(game.survivor || "—") + "</td>" +
          "<td>" + esc(game.hunter || "—") + "</td>" +
          picks +
          "<td>" + esc(game.hunterPick || "—") + "</td>" +
          "</tr>";
      }).join("");

      const head = slots.map(function (slot) {
        return "<th scope=\"col\">" + esc(slot) + "</th>";
      }).join("");

      const video = match.bv
        ? '<p class="match__video">比赛录像：<a href="https://www.bilibili.com/video/' + esc(match.bv) + '/" target="_blank" rel="noopener noreferrer">' + esc(match.bv) + " ↗</a></p>"
        : "";

      return '<details class="match">' +
        "<summary>" +
        '<span class="match__week">' + esc(match.week) + "</span>" +
        '<span class="match__vs">vs ' + esc(match.opponent) + "</span>" +
        '<span class="match__score">' + esc(match.score) + "</span>" +
        '<span class="match__result match__result--' + esc(match.result || "draw") + '">' + esc(resultMap[match.result] || "—") + "</span>" +
        '<span class="match__arrow" aria-hidden="true">▾</span>' +
        "</summary>" +
        '<div class="match__body">' +
        '<div class="game-scroll"><table class="game-table">' +
        "<thead><tr><th scope=\"col\">局</th><th scope=\"col\">大分</th><th scope=\"col\">小分</th><th scope=\"col\">人</th><th scope=\"col\">屠</th>" +
        head + "<th scope=\"col\">监管者</th></tr></thead>" +
        "<tbody>" + rows + "</tbody>" +
        "</table></div>" +
        video +
        "</div>" +
        "</details>";
    }

    list.innerHTML = matches.map(matchMarkup).join("");

    const picks = {};
    matches.forEach(function (match) {
      (match.games || []).forEach(function (game) {
        const character = game.picks && game.picks.Jelly;
        if (character) picks[character] = (picks[character] || 0) + 1;
      });
    });
    const ranked = Object.keys(picks).sort(function (a, b) { return picks[b] - picks[a]; });
    fill("#jellyPicks", ranked.length
      ? ranked.map(function (name) {
        return '<span class="chip chip--hot">' + esc(name) + " × " + picks[name] + "</span>";
      }).join("")
      : '<span class="chip">还没有录入出场数据</span>');
  }

  /* ---------- 二创与应援 ---------- */

  function renderFanart() {
    const F = window.FANART;
    const grid = $("#fanartGrid");
    if (!F || !grid) return;

    const filters = $("#fanartFilters");
    const cats = ["全部"].concat(F.categories || []);
    let active = "全部";

    if (filters) {
      filters.innerHTML = cats.map(function (name, index) {
        return '<button class="filter" type="button" data-cat="' + esc(name) + '" aria-pressed="' + (index === 0) + '">' + esc(name) + "</button>";
      }).join("");
      filters.addEventListener("click", function (event) {
        const button = event.target.closest("[data-cat]");
        if (!button) return;
        active = button.getAttribute("data-cat");
        Array.prototype.forEach.call(filters.querySelectorAll(".filter"), function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        paint();
      });
    }

    function card(item) {
      const cover = item.src
        ? '<img src="' + esc(item.src) + '" alt="' + esc(item.title) + '" loading="lazy" />'
        : "<span>Fan Work</span>";
      return '<article class="fanart-card">' +
        '<div class="fanart-card__cover">' + cover + "</div>" +
        '<div class="fanart-card__body">' +
        '<div class="fanart-card__meta"><span>' + esc(item.type) + "</span><span>" + esc(item.author || "") + "</span></div>" +
        '<h3 class="fanart-card__title">' + esc(item.title) + "</h3>" +
        (item.note ? '<p class="fanart-card__note">' + esc(item.note) + "</p>" : "") +
        (item.href ? '<a class="fanart-card__link" href="' + esc(item.href) + '" target="_blank" rel="noopener noreferrer">前往作品 ↗</a>' : "") +
        "</div></article>";
    }

    function placeholder(index) {
      return '<article class="fanart-card">' +
        '<div class="fanart-card__cover"><span>作品位 · 待收录</span></div>' +
        '<div class="fanart-card__body">' +
        '<div class="fanart-card__meta"><span>' + esc(active === "全部" ? "Any" : active) + "</span><span>#" + (index + 1) + "</span></div>" +
        '<h3 class="fanart-card__title">等待收录</h3>' +
        '<p class="fanart-card__note">站长正在搜集作品并联系作者授权，收录后会标注作者与原链接。</p>' +
        "</div></article>";
    }

    function paint() {
      const items = (F.items || []).filter(function (item) {
        return active === "全部" || item.type === active;
      });
      if (!items.length) {
        grid.innerHTML = Array.from({ length: 6 }, function (_, index) { return placeholder(index); }).join("");
        return;
      }
      grid.innerHTML = items.map(card).join("");
    }

    paint();

    if (F.submit) {
      fill("#fanartSubmitText", esc(F.submit.method || ""));
      const links = [];
      if (F.submit.weibo) links.push('<a class="chip chip--hot" href="' + esc(F.submit.weibo) + '" target="_blank" rel="noopener noreferrer">微博私信</a>');
      if (F.submit.repo) links.push('<a class="chip" href="' + esc(F.submit.repo) + '" target="_blank" rel="noopener noreferrer">仓库 Issue</a>');
      fill("#fanartSubmitLinks", links.join(""));
    }
  }

  function init() {
    initChrome();
    const page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    if (page === "profile") renderProfile();
    if (page === "career") renderCareer();
    if (page === "records") {
      renderMatches();
      renderRecords();
    }
    if (page === "moments") renderMoments();
    if (page === "fanart") renderFanart();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
