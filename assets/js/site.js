// QQ / QQ 浏览器内置内核对「渐变裁切文字」支持不稳，标一下，CSS 会退回纯色标题
(function () {
  var ua = navigator.userAgent || "";
  if (/MQQBrowser|QQBrowser|QQ\//i.test(ua)) {
    document.documentElement.classList.add("is-qq");
  }
})();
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

    fill("#homeIntro", (p.intro || []).slice(0, 5).map(function (text) {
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

  /* ---------- 逐场战绩（按赛季） ---------- */

  function renderSeasons() {
    const data = window.SEASONS;
    const tabs = $("#seasonTabs");
    const list = $("#matchList");
    if (!data || !tabs || !list) return;

    const seasons = data.seasons || [];
    if (!seasons.length) return;

    function parseScore(text) {
      const match = /^(\d+):(\d+)$/.exec(String(text || "").trim());
      if (!match) return null;
      return { a: Number(match[1]), b: Number(match[2]) };
    }

    function matchStats(match) {
      if (!(match.games || []).length && match.bigScore) {
        const parts = String(match.bigScore).split(":").map(Number);
        return { wins: parts[0] || 0, losses: parts[1] || 0, draws: Number(match.draws) || 0, ours: 0, theirs: 0, bigOnly: true };
      }
      let wins = 0;
      let losses = 0;
      let draws = 0;
      let ours = 0;
      let theirs = 0;
      (match.games || []).forEach(function (game) {
        const pair = parseScore(game.total);
        if (!pair) return;
        ours += pair.a;
        theirs += pair.b;
        if (pair.a > pair.b) wins++;
        else if (pair.a < pair.b) losses++;
        else draws++;
      });
      return { wins: wins, losses: losses, draws: draws, ours: ours, theirs: theirs };
    }

    // 胜负判定：先比大分（局胜负），大分相同再比小分（总分）
    function matchResult(match) {
      const stats = matchStats(match);
      if (stats.wins !== stats.losses) return stats.wins > stats.losses ? "win" : "lose";
      if (stats.ours > stats.theirs) return "win";
      if (stats.ours < stats.theirs) return "lose";
      return "draw";
    }

    function resultLabel(result) {
      return result === "win" ? "胜" : result === "lose" ? "负" : "平";
    }

    function renderMatchDetail() {
      const box = document.getElementById("matchDetail");
      const data = window.SEASONS;
      if (!box || !data) return;
      const params = new URLSearchParams(location.search);
      const season = (data.seasons || []).find(function (s) { return s.id === params.get("s"); });
      const match = season && (season.matches || [])[Number(params.get("m"))];
      if (!match) {
        box.innerHTML = '<p class="page-title" style="margin:0">找不到这场比赛</p>';
        return;
      }
      const games = match.games || [];
      let ours = 0, theirs = 0, wins = 0, losses = 0, draws = 0;
      const bigOnly = !games.length && !!match.bigScore;
      if (bigOnly) {
        const p = String(match.bigScore).split(":").map(Number);
        wins = p[0] || 0; losses = p[1] || 0; draws = Number(match.draws) || 0;
      } else {
        games.forEach(function (g) {
          const m = /^(\d+):(\d+)$/.exec(String(g.total || "").trim());
          if (!m) return;
          const a = Number(m[1]), b = Number(m[2]);
          ours += a; theirs += b;
          if (a > b) wins++; else if (a < b) losses++; else draws++;
        });
      }
      const win = wins !== losses ? wins > losses : (ours === theirs ? null : ours > theirs);
      const resultText = win === true ? "胜" : win === false ? "负" : "平";
      const scoreText = bigOnly ? String(match.bigScore || "") : ours + " : " + theirs;
      const rows = games.map(function (g) {
        return "<tr><td>BO" + g.n + "</td><td>" + (g.survivor || "—") + "</td><td>" + (g.hunter || "—") + "</td><td>" + (g.total || "—") + "</td><td class='jelly'>" + (g.jelly || "—") + "</td><td>" + (g.oppHunter || "—") + "</td></tr>";
      }).join("");
      const video = match.bv ? '<p class="match__video">比赛录像：<a href="https://www.bilibili.com/video/' + match.bv + '/" target="_blank" rel="noopener noreferrer">' + match.bv + " ↗</a></p>" : "";
      box.innerHTML = '<a class="back-link" href="./records.html">← 返回战绩</a>' +
        '<p class="file-tag" style="margin-top:22px">' + season.name + " · " + (match.phase || "") + "</p>" +
        '<h1 class="post-title">vs ' + match.opponent + "</h1>" +
        '<p class="post-meta"><span>' + (match.date || match.week || "") + "</span><span class='dot'></span><span>小果冻</span></p>" +
        '<p class="match__big" style="font-size:20px;margin-top:22px">总比分 ' + scoreText + " · " + resultText + (match.mvp ? " · MVP " + match.mvp : "") + "</p>" +
        (rows
          ? '<div class="table-wrap" style="margin-top:18px"><table class="table"><thead><tr><th scope="col">局</th><th scope="col">求生</th><th scope="col">监管</th><th scope="col">合计</th><th scope="col">结果</th><th scope="col">果冻角色</th><th scope="col">对手角色</th></tr></thead><tbody>' + rows + "</tbody></table></div>"
          : '<p class="notice" style="margin-top:18px">这一场目前只有比分记录，逐局数据待补。</p>') +
        video;
    }

    function matchMarkup(match, seasonId, matchIndex) {
      const stats = matchStats(match);
      const result = matchResult(match);
      const scoreText = stats.bigOnly ? String(match.bigScore || "") : stats.ours + " : " + stats.theirs;
      const bigText = stats.wins + " : " + stats.losses + (stats.draws ? "（" + stats.draws + " 平）" : "");
      const hasGames = (match.games || []).length > 0;
      const rows = (match.games || []).map(function (game) {
        const res = game.result === "win" ? "胜" : game.result === "lose" ? "负" : game.result === "draw" ? "平" : (game.result || "—");
        return "<tr><td>BO" + esc(game.n) + "</td><td>" + esc(game.survivor || "—") + "</td><td>" + esc(game.hunter || "—") + "</td><td>" + esc(game.total || "—") + "</td><td>" + esc(res) + "</td><td class='jelly'>" + esc(game.jelly || "—") + "</td><td>" + esc(game.oppHunter || "—") + "</td></tr>";
      }).join("");
      const video = match.bv ? '<p class="match__video">比赛录像：<a href="https://www.bilibili.com/video/' + esc(match.bv) + '/" target="_blank" rel="noopener noreferrer">' + esc(match.bv) + " ↗</a></p>" : "";
      const detailUrl = "./match.html?s=" + encodeURIComponent(seasonId) + "&m=" + matchIndex;
      return '<details class="match"><summary>' +
        '<span class="match__week">' + esc(match.week || (match.date ? String(match.date).slice(5) : "")) + "</span>" +
        '<span class="match__vs">vs ' + esc(match.opponent) + "</span>" +
        '<span class="match__stage">' + esc(match.phase || "") + "</span>" +
        '<span class="match__score">' + (stats.bigOnly ? esc(String(match.bigScore || "")) : stats.ours + " : " + stats.theirs) + "</span>" +
        '<span class="match__result match__result--' + result + '">' + resultLabel(result) + "</span>" +
        '<span class="match__arrow" aria-hidden="true">▾</span></summary>' +
        '<div class="match__body">' +
        '<p class="match__big">大分 ' + bigText + (stats.bigOnly ? "" : " · 小分 " + scoreText) + (match.mvp ? " · MVP " + esc(match.mvp) : "") + "</p>" +
        (hasGames
          ? '<div class="game-scroll"><table class="game-table"><thead><tr><th scope="col">局</th><th scope="col">人</th><th scope="col">屠</th><th scope="col">合计</th><th scope="col">果冻角色</th><th scope="col">对手角色</th></tr></thead><tbody>' + rows + "</tbody></table></div>"
          : '<p class="stream__empty">这一场目前只有大分记录，逐局数据待补。</p>') +
        '<p class="match__more"><a class="match-open" href="' + detailUrl + '">查看完整详情 →</a></p>' +
        video + "</div></details>";
    }

    function seasonStats(season) {
      const matches = season.matches || [];
      let wins = 0;
      let loses = 0;
      let draws = 0;
      let games = 0;
      matches.forEach(function (match) {
        const result = matchResult(match);
        if (result === "win") wins++;
        else if (result === "lose") loses++;
        else draws++;
        games += (match.games || []).length;
      });
      return { matches: matches.length, wins: wins, loses: loses, draws: draws, games: games };
    }

    function renderSeason(index) {
      const season = seasons[index];
      const stats = seasonStats(season);

      Array.prototype.forEach.call(tabs.querySelectorAll(".filter"), function (button, i) {
        button.setAttribute("aria-pressed", String(i === index));
      });

      const roster = season.roster || {};
      const bits = [];
      bits.push('<div class="season-meta__item"><span class="season-meta__k">队伍</span><strong>' + esc(season.team || "") + "</strong></div>");
      if ((roster.survivors || []).length) {
        bits.push('<div class="season-meta__item"><span class="season-meta__k">求生者</span><strong>' + esc(roster.survivors.join(" / ")) + "</strong></div>");
      }
      if ((roster.hunters || []).length) {
        bits.push('<div class="season-meta__item"><span class="season-meta__k">监管者</span><strong>' + esc(roster.hunters.join(" / ")) + "</strong></div>");
      }
      fill("#seasonMeta",
        '<div class="season-meta__grid">' + bits.join("") + "</div>" +
        (season.stage ? '<p class="season-meta__note">' + esc(season.stage) + "</p>" : "")
      );

      fill("#matchSummary", [
        { n: stats.matches, l: "场次" },
        { n: stats.wins, l: "胜" },
        { n: stats.loses, l: "负" },
        { n: stats.games, l: "局数" },
      ].map(function (item) {
        return '<div class="summary__item"><strong>' + item.n + "</strong><span>" + item.l + "</span></div>";
      }).join(""));

      list.innerHTML = (season.matches || []).map(function (match, index) { return matchMarkup(match, season.id, index); }).join("");

      const picks = {};
      (season.matches || []).forEach(function (match) {
        (match.games || []).forEach(function (game) {
          if (game.jelly) picks[game.jelly] = (picks[game.jelly] || 0) + 1;
        });
      });
      const ranked = Object.keys(picks).sort(function (a, b) { return picks[b] - picks[a]; });
      fill("#jellyPicks", ranked.length
        ? ranked.map(function (name) {
          return '<span class="chip chip--hot">' + esc(name) + " × " + picks[name] + "</span>";
        }).join("")
        : '<span class="chip">这个赛季还没有录入角色数据</span>');
    }

    tabs.innerHTML = seasons.map(function (season, index) {
      return '<button class="filter" type="button" data-season="' + index + '" aria-pressed="' + (index === 0) + '">' + esc(season.short || season.name) + "</button>";
    }).join("");

    tabs.addEventListener("click", function (event) {
      const button = event.target.closest("[data-season]");
      if (!button) return;
      renderSeason(Number(button.getAttribute("data-season")));
    });

    renderSeason(0);
  }
  /* ---------- 直播与歌单 ---------- */

  function renderLive() {
    const L = window.LIVE;
    if (!L) return;

    fill("#liveNotice", esc(L.intro || ""));
    const streams = (L.streams || []).slice().sort(function (a, b) {
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
    const events = L.events || [];
    const sung = Array.isArray(L.sung) ? L.sung : [];
    const favorites = L.favorites || [];

    fill("#liveSummary", [
      { n: streams.length, l: "场次" },
      { n: sung.length, l: "唱过的歌" },
      { n: favorites.length, l: "爱听的歌" },
      { n: events.length, l: "特殊日期" },
    ].map(function (item) {
      return '<div class="summary__item"><strong>' + item.n + "</strong><span>" + item.l + "</span></div>";
    }).join(""));

    function streamMarkup(stream) {
      const highlights = (stream.highlights || []).length
        ? '<ul class="stream__highlights">' + stream.highlights.map(function (text) {
          return "<li>" + esc(text) + "</li>";
        }).join("") + "</ul>"
        : '<p class="stream__empty">这一场还没有记录亮点。</p>';

      const clips = (stream.clips || []).length
        ? '<div class="stream__clips">' + stream.clips.map(function (clip) {
          return '<a class="chip chip--hot" href="' + esc(clip.href) + '" target="_blank" rel="noopener noreferrer">' + esc(clip.label) + " ↗</a>";
        }).join("") + "</div>"
        : "";
      const special = stream.special
        ? '<span class="cp-badge cp-badge--yes">' + esc(stream.special) + "</span>"
        : "";
      return '<details class="stream">' +
        "<summary>" +
        '<span class="stream__date">' + esc(stream.date || "日期待补") + "</span>" +
        '<span class="stream__title">' + esc(stream.title || "（未命名直播）") + "</span>" +
        special +
        (stream.duration ? '<span class="stream__duration">' + esc(stream.duration) + "</span>" : "") +
        '<span class="match__arrow" aria-hidden="true">▾</span>' +
        "</summary>" +
        '<div class="stream__body">' +
        '<div class="panel__label">当天亮点</div>' + highlights +

        (clips ? '<div class="panel__label" style="margin-top:16px">切片 / 回放</div>' + clips : "") +
        (stream.note ? '<p class="stream__note">' + esc(stream.note) + "</p>" : "") +
        "</div></details>";
    }

    function songChip(song) {
      return '<span class="chip">' + esc(song.title) +
        (song.artist ? '<span class="song-artist">' + esc(song.artist) + "</span>" : "") + "</span>";
    }

    const list = $("#streamList");
    if (list) {
      list.innerHTML = streams.length
        ? streams.map(streamMarkup).join("")
        : '<div class="stream stream--empty">' +
          '<p class="stream__title" style="padding: 22px 20px 6px">还没有收录直播</p>' +
          '<p class="stream__empty" style="padding: 0 20px 22px">把有切片 / 回放的场次补进 <code>data/live.js</code> 就会出现在这里。</p>' +
          "</div>";
    }

    fill("#eventList", events.map(function (event) {
      return '<article class="event-card">' +
        '<div class="event-card__top"><span class="event-card__date">' + esc(event.date) + "</span>" +
        '<span class="event-card__type">' + esc(event.type || "") + "</span></div>" +
        '<h3 class="event-card__name">' + esc(event.name) + "</h3>" +
        '<p class="event-card__text">' + esc(event.text || "") + "</p>" +
        "</article>";
    }).join(""));

    fill("#songCount", (sung.length || favorites.length)
      ? "唱过 " + sung.length + " 首 · 爱听 " + favorites.length + " 首"
      : "");
    fill("#sungList", sung.length
      ? sung.map(songChip).join("")
      : '<span class="chip">还没有「唱过」的记录</span>');
    fill("#favoritesList", favorites.length
      ? favorites.map(songChip).join("")
      : '<span class="chip">还没有「爱听」的歌单</span>');
  }

  /* ---------- 二创与应援：一级分类 + 二级 CP 情况 + 具体 CP ---------- */

  function renderFanart() {
    const F = window.FANART;
    const grid = $("#fanartGrid");
    if (!F || !grid) return;

    const catBox = $("#fanartFilters");
    const orientBox = $("#cpFilters");
    const cpNameBox = $("#cpNameFilters");
    const items = F.items || [];

    const CATS = ["全部"].concat(F.categories || []);
    const ORIENT = [
      { key: "all", label: "全部" },
      { key: "yes", label: "CP 向" },
      { key: "none", label: "无 CP" },
      { key: "uncertain", label: "不确定" },
    ];
    let category = "全部";
    let orientation = "all";
    let cpName = "";

    function cpNames() {
      const names = {};
      items.forEach(function (item) {
        if (item.cp === "yes" && item.cpName) names[item.cpName] = true;
      });
      return Object.keys(names).sort();
    }

    function cpBadge(item) {
      if (item.cp === "yes") {
        return '<span class="cp-badge cp-badge--yes">CP 向' + (item.cpName ? " · " + esc(item.cpName) : "") + "</span>";
      }
      if (item.cp === "uncertain") return '<span class="cp-badge cp-badge--uncertain">CP 待确认</span>';
      if (item.cp === "none") return '<span class="cp-badge cp-badge--none">无 CP</span>';
      return '<span class="cp-badge cp-badge--uncertain">CP 待标注</span>';
    }

    function card(item) {
      const cover = item.src
        ? '<img src="' + esc(item.src) + '" alt="' + esc(item.title) + '" loading="lazy" />'
        : "<span>Fan Work</span>";
      return '<details class="fanart-card">' +
        "<summary>" +
        '<div class="fanart-card__cover">' + cover + "</div>" +
        '<div class="fanart-card__head">' +
        '<div class="fanart-card__meta"><span>' + esc(item.type) + "</span><span>" + esc(item.author || "") + "</span></div>" +
        '<h3 class="fanart-card__title">' + esc(item.title) + "</h3>" +
        cpBadge(item) +
        "</div>" +
        "</summary>" +
        '<div class="fanart-card__body">' +
        (item.note ? '<p class="fanart-card__note">' + esc(item.note) + "</p>" : "") +
        (item.href ? '<a class="fanart-card__link" href="' + esc(item.href) + '" target="_blank" rel="noopener noreferrer">前往作品 ↗</a>' : "") +
        "</div></details>";
    }

    function placeholder(index) {
      const label = category === "全部" ? "Any" : category;
      return '<article class="fanart-card fanart-card--placeholder">' +
        '<div class="fanart-card__cover"><span>作品位 · 待收录</span></div>' +
        '<div class="fanart-card__head">' +
        '<div class="fanart-card__meta"><span>' + esc(label) + "</span><span>#" + (index + 1) + "</span></div>" +
        '<h3 class="fanart-card__title">等待收录</h3>' +
        '<span class="cp-badge cp-badge--uncertain">CP 待标注</span>' +
        "</div></article>";
    }

    function paint() {
      const filtered = items.filter(function (item) {
        if (category !== "全部" && item.type !== category) return false;
        if (orientation === "yes") {
          if (item.cp !== "yes") return false;
          if (cpName && item.cpName !== cpName) return false;
          return true;
        }
        if (orientation === "none") return item.cp === "none";
        if (orientation === "uncertain") return item.cp === "uncertain" || !item.cp;
        return true;
      });
      grid.innerHTML = filtered.length
        ? filtered.map(card).join("")
        : Array.from({ length: 6 }, function (_, index) { return placeholder(index); }).join("");
    }

    function renderCpNames() {
      if (!cpNameBox) return;
      if (orientation !== "yes") {
        cpNameBox.hidden = true;
        cpNameBox.innerHTML = "";
        cpName = "";
        return;
      }
      cpNameBox.hidden = false;
      const names = cpNames();
      cpNameBox.innerHTML =
        '<button class="filter" type="button" data-cp="" aria-pressed="' + (cpName === "") + '">全部 CP</button>' +
        names.map(function (name) {
          return '<button class="filter" type="button" data-cp="' + esc(name) + '" aria-pressed="' + (cpName === name) + '">' + esc(name) + "</button>";
        }).join("") +
        (names.length ? "" : '<span class="empty-hint" style="align-self: center">还没有标记具体 CP 的作品</span>');
    }

    if (catBox) {
      catBox.innerHTML = CATS.map(function (name, index) {
        return '<button class="filter" type="button" data-cat="' + esc(name) + '" aria-pressed="' + (index === 0) + '">' + esc(name) + "</button>";
      }).join("");
      catBox.addEventListener("click", function (event) {
        const button = event.target.closest("[data-cat]");
        if (!button) return;
        category = button.getAttribute("data-cat");
        Array.prototype.forEach.call(catBox.querySelectorAll(".filter"), function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        paint();
      });
    }

    if (orientBox) {
      orientBox.innerHTML = ORIENT.map(function (item, index) {
        return '<button class="filter" type="button" data-orient="' + item.key + '" aria-pressed="' + (index === 0) + '">' + item.label + "</button>";
      }).join("");
      orientBox.addEventListener("click", function (event) {
        const button = event.target.closest("[data-orient]");
        if (!button) return;
        orientation = button.getAttribute("data-orient");
        Array.prototype.forEach.call(orientBox.querySelectorAll(".filter"), function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        renderCpNames();
        paint();
      });
    }

    if (cpNameBox) {
      cpNameBox.addEventListener("click", function (event) {
        const button = event.target.closest("[data-cp]");
        if (!button) return;
        cpName = button.getAttribute("data-cp");
        Array.prototype.forEach.call(cpNameBox.querySelectorAll(".filter"), function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        paint();
      });
    }

    renderCpNames();
    paint();
  }
  /* ---------- 当前赛季 ---------- */

  function renderCurrentSeason() {
    const S = window.SEASON;
    if (!S) return;

    fill("#seasonNotice", esc(S.note || ""));

    const info = [
      ["赛季", S.name],
      ["队伍", S.team],
      ["阶段", S.phase],
      ["更新", S.updated],
    ];
    fill("#seasonInfo", info.map(function (pair) {
      return '<div class="info-row"><dt>' + esc(pair[0]) + "</dt><dd>" +
        (pair[1] ? esc(pair[1]) : '<span class="empty-hint">待补充</span>') + "</dd></div>";
    }).join(""));

    const stats = S.stats || [];
    fill("#seasonStats", stats.length
      ? stats.map(function (item) {
        return '<div class="summary__item"><strong>' + esc(item.value) + "</strong><span>" + esc(item.label) + "</span></div>";
      }).join("")
      : '<span class="empty-hint">待补充：上场局数、胜率、常用角色、里程碑……</span>');

    const rows = S.schedule || [];
    fill("#seasonSchedule", rows.length
      ? rows.map(function (row) {
        return "<tr>" +
          '<td class="t-year">' + esc(row.date || "—") + "</td>" +
          '<td class="t-event">' + esc(row.opponent || "—") + "</td>" +
          '<td class="t-stage">' + esc(row.score || "—") + "</td>" +
          '<td><span class="' + (String(row.result || "").indexOf("胜") >= 0 ? "result result--champion" : String(row.result || "").indexOf("负") >= 0 ? "result result--runner" : "result") + '">' + esc(row.result || "—") + "</span></td>" +
          "</tr>";
      }).join("")
      : '<tr><td class="table__empty" colspan="4">还没有录入赛程，等内容定下来再填。</td></tr>');
    fill("#seasonScheduleCount", rows.length ? rows.length + " 场" : "");

    const highlights = S.highlights || [];
    fill("#seasonHighlights", highlights.length
      ? highlights.map(function (item, index) {
        return '<div class="panel" data-reveal style="transition-delay:' + index * 50 + 'ms">' +
          '<div class="panel__label">' + esc(item.title) + "</div>" +
          '<p class="moment__text">' + esc(item.text || "") + "</p></div>";
      }).join("")
      : ["赛季看点", "值得记录的对局", "想说的话"].map(function (title, index) {
        return '<div class="panel" data-reveal style="transition-delay:' + index * 50 + 'ms">' +
          '<div class="panel__label">' + title + "</div>" +
          '<p class="moment__text empty-hint">待补充。</p></div>';
      }).join(""));
  }
  function characterUsage() {
    const counts = {};
    const seasons = (window.SEASONS && window.SEASONS.seasons) || [];
    seasons.forEach(function (season) {
      (season.matches || []).forEach(function (match) {
        (match.games || []).forEach(function (game) {
          let name = game.jelly;
          if (!name) return;
          if (name === "机械") name = "机械师";
          counts[name] = (counts[name] || 0) + 1;
        });
      });
    });
    return counts;
  }

  function renderCharacters() {
    const data = window.CHARACTERS;
    const wrap = document.getElementById("characterBook");
    if (!data || !wrap) return;
    const counts = characterUsage();
    const signature = data.signature || [];
    const pages = data.pages || [];
    const pager = document.getElementById("bookPager");
    const prev = document.getElementById("bookPrev");
    const next = document.getElementById("bookNext");
    const panel = document.getElementById("characterMatches");
    const seasons = (window.SEASONS && window.SEASONS.seasons) || [];
    let spread = 0;
    let current = "";
    const spreads = Math.max(1, Math.ceil(pages.length / 2));

    function normName(name) { return name === "机械" ? "机械师" : name; }

    function usageOf(name) {
      const rows = [];
      seasons.forEach(function (season) {
        (season.matches || []).forEach(function (match, mi) {
          (match.games || []).forEach(function (g) {
            if (normName(g.jelly || "") !== name) return;
            rows.push({ season: season, match: match, mi: mi, game: g });
          });
        });
      });
      return rows;
    }

    function renderPanel(name) {
      if (!panel) return;
      const rows = usageOf(name);
      panel.hidden = false;
      panel.innerHTML = '<div class="char-matches__head"><h3>' + esc(name) + ' · 使用 <strong>' + rows.length + "</strong> 局</h3>" +
        '<button class="char-matches__close" type="button" data-close aria-label="关闭">×</button></div>' +
        (rows.length
          ? '<div class="char-matches__list">' + rows.map(function (row) {
            const g = row.game, mt = row.match;
            const when = mt.week || (mt.date ? String(mt.date).slice(5) : "");
            const sn = row.season.name || "";
            const year = (sn.match(/20\d{2}/) || [""])[0];
            const kind = /夏季/.test(sn) ? "夏季赛" : /秋季/.test(sn) ? "秋季赛" : /深渊/.test(sn) ? "深渊" : sn;
            const seasonLabel = (year + " " + kind).trim();
            const label = { win: "胜", lose: "负", draw: "平" };
            const result = label[g.result] || g.result || label[mt.result] || "";
            const detail = "./match.html?s=" + encodeURIComponent(row.season.id) + "&m=" + row.mi;
            return '<div class="char-match">' +
              '<span class="char-match__season">' + esc(row.season.name) + "</span>" +
              '<span class="char-match__vs">' + esc(when) + " vs " + esc(mt.opponent) + "</span>" +
              '<span class="char-match__bo">BO' + esc(g.n) + " · " + esc(g.total || "") + " · " + esc(result) + "</span>" +
              '<a class="char-match__go" href="' + detail + '">详情 →</a>' +
              (mt.bv ? '<a class="char-match__bv" href="https://www.bilibili.com/video/' + mt.bv + '/" target="_blank" rel="noopener">BV 录像 ↗</a>' : '<span class="char-match__bv char-match__bv--none">—</span>') +
              "</div>";
          }).join("") + "</div>"
          : '<p class="empty-hint">还没有这场比赛的角色记录。</p>');
      if (panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function slot(name) {
      const used = counts[name] || 0;
      const sig = signature.indexOf(name) >= 0;
      const fav = data.favorite === name;
      return '<button type="button" class="slot' + (sig ? " slot--signature" : "") + (fav ? " slot--favorite" : "") + (current === name ? " slot--active" : "") + '" data-char="' + esc(name) + '">' +
        (fav ? '<span class="slot__fav">喜爱</span>' : "") +
        '<span class="slot__name">' + esc(name) + "</span>" +
        '<span class="slot__count">' + (used ? "使用 " + used + " 局" : "—") + "</span></button>";
    }

    function pageHtml(page, side) {
      if (!page) return '<div class="book__page book__page--' + side + ' book__page--blank"></div>';
      const names = (page.rows || []).reduce(function (a, row) { return a.concat(row); }, []);
      return '<div class="book__page book__page--' + side + '"><div class="book__grid">' + names.map(slot).join("") +
        '</div><p class="book__pno">— ' + page.number + " —</p></div>";
    }

    function paint() {
      wrap.innerHTML = pageHtml(pages[spread * 2], "left") + pageHtml(pages[spread * 2 + 1], "right");
      if (pager) pager.textContent = (spread * 2 + 1) + (pages[spread * 2 + 1] ? "-" + (spread * 2 + 2) : "") + " / " + pages.length;
      if (prev) prev.disabled = spread === 0;
      if (next) next.disabled = spread >= spreads - 1;
    }

    function flip(dir, done) {
      const turn = document.createElement("div");
      turn.className = "book__turn book__turn--" + (dir > 0 ? "next" : "prev");
      wrap.appendChild(turn);
      setTimeout(done, 220);
      setTimeout(function () { turn.remove(); }, 640);
    }

    if (!wrap.dataset.bound) {
      wrap.dataset.bound = "1";
      wrap.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-char]");
        if (!btn) return;
        current = btn.getAttribute("data-char");
        Array.prototype.forEach.call(wrap.querySelectorAll(".slot"), function (el) {
          el.classList.toggle("slot--active", el === btn);
        });
        renderPanel(current);
      });
      if (next) next.addEventListener("click", function () { if (spread < spreads - 1) flip(1, function () { spread++; paint(); }); });
      if (prev) prev.addEventListener("click", function () { if (spread > 0) flip(-1, function () { spread--; paint(); }); });
      if (panel) panel.addEventListener("click", function (event) {
        if (event.target.closest("[data-close]")) { panel.hidden = true; current = ""; Array.prototype.forEach.call(wrap.querySelectorAll(".slot"), function (el) { el.classList.remove("slot--active"); }); }
      });
    }
    paint();
  }
  function renderRadar() {
    const data = window.RADAR;
    const chart = document.getElementById("radarChart");
    const list = document.getElementById("radarList");
    if (!data || !chart) return;
    const dims = data.dims || [];
    fill("#radarNote", esc(data.note || ""));
    const size = 420, cx = 210, cy = 210, R = 138, n = dims.length || 6;
    const pt = function (i, ratio) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return { x: cx + Math.cos(a) * R * ratio, y: cy + Math.sin(a) * R * ratio };
    };
    const rings = [0.25, 0.5, 0.75, 1].map(function (r) {
      return '<polygon points="' + dims.map(function (_, i) { const p = pt(i, r); return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ") + '" fill="none" stroke="rgba(255,255,255,' + (r === 1 ? "0.28" : "0.1") + ')" />';
    }).join("");
    const axes = dims.map(function (_, i) { const p = pt(i, 1); return '<line x1="' + cx + '" y1="' + cy + '" x2="' + p.x.toFixed(1) + '" y2="' + p.y.toFixed(1) + '" stroke="rgba(255,255,255,0.12)" />'; }).join("");
    const labels = dims.map(function (d, i) {
      const p = pt(i, 1.19);
      const anchor = p.x > cx + 6 ? "start" : p.x < cx - 6 ? "end" : "middle";
      return '<text x="' + p.x.toFixed(1) + '" y="' + p.y.toFixed(1) + '" text-anchor="' + anchor + '" fill="#dfe3ea" font-size="13" font-family="system-ui, sans-serif">' + esc(d.label) + '<tspan fill="#8f97a4" font-size="11"> —</tspan></text>';
    }).join("");
    chart.innerHTML = '<svg viewBox="0 0 ' + size + " " + size + '" role="img" aria-label="六维雷达图（待补充）">' + rings + axes +
      '<text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle" fill="#78818f" font-size="14" font-family="system-ui, sans-serif">六维待补充</text>' + labels + "</svg>";
    if (list) list.innerHTML = dims.map(function (d) {
      return '<div class="radar-item"><div class="radar-item__head"><span class="radar-item__label">' + esc(d.label) + '</span><span class="radar-item__value">—</span></div><div class="radar-item__bar"><span style="width:0%"></span></div></div>';
    }).join("");
  }

  function init() {
    initChrome();
    const page = document.body.getAttribute("data-page");
    if (page === "home") renderHome();
    if (page === "profile") renderProfile();
    if (page === "career") renderCareer();
    if (page === "records") {
      renderSeasons();
      renderRecords();
    }
    if (page === "moments") renderMoments();
    if (page === "live") renderLive();
    if (page === "fanart") renderFanart();
    if (page === "characters") { renderCharacters(); renderRadar(); }
    if (page === "season") renderCurrentSeason();
    if (page === "match") renderMatchDetail();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  function renderMatchDetail() {
    const box = document.getElementById("matchDetail");
    const data = window.SEASONS;
    if (!box || !data) return;
    const q = new URLSearchParams(location.search);
    const season = (data.seasons || []).find(function (s) { return s.id === q.get("s"); });
    const match = season && (season.matches || [])[Number(q.get("m"))];
    if (!match) { box.innerHTML = '<p class="page-title">找不到这场比赛</p>'; return; }
    const s = function (v) { return v == null ? "" : String(v); };
    const games = match.games || [];
    const rtext = match.result === "win" ? "胜" : match.result === "lose" ? "负" : match.result === "draw" ? "平" : "";
    const t1 = games.map(function (g) {
      return '<tr><td>BO' + s(g.n) + '</td><td>' + s(g.half || "—") + '</td><td>' + s(g.survivor || "—") + '</td><td>' + s(g.hunter || "—") + '</td><td>' + s(g.total || "—") + '</td><td>' + s(g.result === "win" ? "胜" : g.result === "lose" ? "负" : g.result === "draw" ? "平" : "—") + '</td><td class="jelly">' + s(g.jelly || "—") + '</td><td>' + s(g.oppHunter || "—") + '</td></tr>';
    }).join("");
    const players = ["lion", "WY", "huan", "487", "Jelly", "naiyu", "Jue", "Jiu9", "XRR", "Crazy"];
    const t2 = games.map(function (g) {
      const m = g.mates || {};
      return '<tr><td>BO' + s(g.n) + '</td>' + players.map(function (p) { return "<td>" + s(m[p] || "—") + "</td>"; }).join("") + "</tr>";
    }).join("");
    const t3 = games.map(function (g) {
      return '<tr><td>BO' + s(g.n) + '</td><td>' + s(g.decode || "—") + '</td><td>' + s(g.kite || "—") + '</td><td>' + s(g.rescue || "—") + '</td><td>' + s(g.pallet || "—") + '</td><td>' + s(g.heal || "—") + '</td><td>' + s(g.note || "") + '</td></tr>';
    }).join("");
    const bv = match.bv ? '<p class="match__video">比赛录像：<a href="https://www.bilibili.com/video/' + match.bv + '/" target="_blank" rel="noopener">' + match.bv + ' ↗</a></p>' : "";
    box.innerHTML = '<a class="back-link" href="./records.html">← 返回战绩</a>' +
      '<p class="file-tag" style="margin-top:22px">' + season.name + ' · ' + s(match.phase) + '</p>' +
      '<h1 class="post-title">vs ' + s(match.opponent) + '</h1>' +
      '<p class="post-meta"><span>' + s(match.week) + '</span></p>' +
      '<p class="match__big" style="font-size:20px;margin-top:22px">总比分 ' + s(match.bigScore) + (rtext ? ' · ' + rtext : "") + (match.mvp ? ' · MVP ' + s(match.mvp) : "") + '</p>' +
      (match.note ? '<p class="notice" style="margin-top:12px">备注：' + s(match.note) + '</p>' : "") +
      '<div class="table-wrap" style="margin-top:18px"><table class="table"><thead><tr><th>局</th><th>半场</th><th>人</th><th>屠</th><th>合计</th><th>本局结果</th><th>果冻角色</th><th>对手角色</th></tr></thead><tbody>' + t1 + '</tbody></table></div>' +
      '<h2 style="margin-top:28px;font-size:20px">队友阵容</h2><div class="table-wrap" style="margin-top:12px"><table class="table"><thead><tr><th>局</th>" + players.map(function (p) { return "<th>" + p + "</th>"; }).join("") + "</tr></thead><tbody>' + t2 + '</tbody></table></div>' +
      '<h2 style="margin-top:28px;font-size:20px">本局数据</h2><div class="table-wrap" style="margin-top:12px"><table class="table"><thead><tr><th>局</th><th>破译</th><th>牵制</th><th>救人</th><th>砸板</th><th>治疗</th><th>看点</th></tr></thead><tbody>' + t3 + '</tbody></table></div>' +
      bv;
  }

})();
