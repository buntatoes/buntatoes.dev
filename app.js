(function () {
  "use strict";

  var DATA = window.BUNTATOES_DATA;
  if (!DATA) return;

  var CACHE_KEY = "buntatoes_gh_cache_v1";
  var CACHE_TTL_MS = 15 * 60 * 1000;

  var state = {
    projects: DATA.projects.map(function (p, idx) {
      return Object.assign({ order: idx }, p);
    }),
    category: "all",
    lang: "all",
    search: "",
    sort: "featured",
    view: "grid",
    rain: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "calm" : "stream",
    field: "illuminate",
    polarity: document.documentElement.getAttribute("data-polarity") === "light" ? "light" : "dark",
    streamFocus: null,
    streamLocked: false,
    activeRepo: null,
    gameStatus: "all",
    gameApi: "all",
    gameSearch: ""
  };

  function el(id) {
    return document.getElementById(id);
  }

  function hexToRgb(hex) {
    var clean = String(hex || "").replace("#", "");
    if (clean.length !== 6) return [56, 189, 248];
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }

  function getAccent(key) {
    var map = DATA.accents || {};
    var pair = map[key] || map._default || ["#38bdf8", "#0284c7"];
    return {
      dark: pair[0],
      light: pair[1],
      darkRgb: hexToRgb(pair[0]),
      lightRgb: hexToRgb(pair[1])
    };
  }

  function applyAccentProps(node, key) {
    if (!node) return;
    var acc = getAccent(key);
    node.setAttribute("data-accent-key", key);
    node.style.setProperty("--hover-accent", state.polarity === "light" ? acc.light : acc.dark);
  }

  function refreshAccents() {
    document.querySelectorAll("[data-accent-key]").forEach(function (node) {
      var acc = getAccent(node.getAttribute("data-accent-key"));
      node.style.setProperty("--hover-accent", state.polarity === "light" ? acc.light : acc.dark);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRelativeDate(iso) {
    if (!iso) return "unknown";
    var ts = Date.parse(iso);
    if (Number.isNaN(ts)) return iso.slice(0, 10);
    var diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (diffSec < 3600) return Math.max(1, Math.floor(diffSec / 60)) + "m ago";
    if (diffSec < 86400) return Math.floor(diffSec / 3600) + "h ago";
    var days = Math.floor(diffSec / 86400);
    if (days < 30) return days + "d ago";
    return iso.slice(0, 10);
  }

  function highlightMonoCode(source) {
    var lines = String(source || "").split("\n");
    var tokenRe = /(@\[[^\]]+\]|"(?:[^"\\]|\\.)*"|\b(?:def|end|struct|enum|class|import|as|match|when|if|else|while|for|in|return|defer|const|pub|fn|var|and|or|true|false|nil|void|Void|Bool|I32|I64|U8|U32|U64|Usize|F32|F64|Ptr|Slice|StaticArray|String)\b|\b0x[0-9a-fA-F]+\b|\b\d+(?:\.\d+)?\b)/g;
    return lines
      .map(function (line) {
        var trimmed = line.trimStart();
        if (trimmed.startsWith("#") || trimmed.startsWith("//") || trimmed.startsWith("/*")) {
          return '<span class="tok-cm">' + escapeHtml(line) + "</span>";
        }
        var commentIdx = line.indexOf(" //");
        if (commentIdx === -1) commentIdx = line.indexOf(" #");
        var codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
        var cmPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

        var out = "";
        var last = 0;
        tokenRe.lastIndex = 0;
        var match;
        while ((match = tokenRe.exec(codePart)) !== null) {
          if (match.index > last) {
            out += escapeHtml(codePart.slice(last, match.index));
          }
          var tok = match[0];
          var cls = "tok-kw";
          if (tok.startsWith('"')) cls = "tok-str";
          else if (/^(0x|\d)/.test(tok)) cls = "tok-num";
          out += '<span class="' + cls + '">' + escapeHtml(tok) + "</span>";
          last = tokenRe.lastIndex;
        }
        if (last < codePart.length) {
          out += escapeHtml(codePart.slice(last));
        }
        if (cmPart) {
          out += '<span class="tok-cm">' + escapeHtml(cmPart) + "</span>";
        }
        return out;
      })
      .join("\n");
  }

  function tokenizeProject(project) {
    var raw = (project.snippet || "") + " " + (project.stack || []).join(" ") + " " + project.name;
    var parts = raw
      .split(/\s+/)
      .map(function (s) {
        return s.trim();
      })
      .filter(function (s) {
        return s.length > 0 && s.length <= 28;
      });
    return parts.length ? parts : DATA.cascadeTokens;
  }

  /* ========================
     CASCADING CODE CANVAS
     ======================== */

  function initCascade() {
    var canvas = el("code-cascade");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var colWidth = 24;
    var fontSize = 13;
    var columns = [];
    var pulses = [];
    var traceGlyphs = [];
    var pointer = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, active: false };
    var hoverAccentKey = null;
    var colorMix = 0;
    var activeRgb = [56, 189, 248];
    var readoutEl = el("cursor-readout");
    var lastTime = performance.now();

    function getActiveTokens() {
      if (state.streamFocus) {
        var found = state.projects.find(function (p) {
          return p.name === state.streamFocus;
        });
        if (found) return tokenizeProject(found);
      }
      return DATA.cascadeTokens;
    }

    function randomToken() {
      var pool = getActiveTokens();
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function buildColumn(idx, startRandomY) {
      var tokens = [];
      var len = 10 + Math.floor(Math.random() * 14);
      for (var i = 0; i < len; i += 1) {
        tokens.push(randomToken());
      }
      return {
        baseX: idx * colWidth + colWidth * 0.5,
        xOffset: 0,
        vx: 0,
        y: startRandomY ? Math.random() * (height + 400) - 200 : -Math.random() * 500,
        speed: 48 + Math.random() * 98,
        stepY: 18,
        tokens: tokens,
        alpha: 0.20 + Math.random() * 0.30,
        mutateTick: Math.random() * 2
      };
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var needed = Math.max(12, Math.ceil(width / colWidth));
      var nextCols = [];
      for (var i = 0; i < needed; i += 1) {
        nextCols.push(columns[i] ? Object.assign(columns[i], { baseX: i * colWidth + colWidth * 0.5 }) : buildColumn(i, true));
      }
      columns = nextCols;
    }

    function speedMultiplier() {
      if (state.rain === "pause") return 0;
      if (state.rain === "calm") return 0.42;
      if (state.rain === "storm") return 2.15;
      return 1;
    }

    function spawnPulse(x, y, accentKey) {
      var acc = accentKey ? getAccent(accentKey) : null;
      pulses.push({
        x: x,
        y: y,
        radius: 6,
        maxRadius: Math.max(width, height) * 0.36,
        alpha: 0.9,
        rgb: acc ? (state.polarity === "light" ? acc.lightRgb : acc.darkRgb) : null
      });
    }

    function setHoverAccent(key) {
      hoverAccentKey = key || null;
      if (hoverAccentKey) {
        var acc = getAccent(hoverAccentKey);
        activeRgb = state.polarity === "light" ? acc.lightRgb : acc.darkRgb;
      }
    }

    window.addEventListener("resize", resize);

    window.addEventListener("pointermove", function (e) {
      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (state.field === "trace" && state.rain !== "pause") {
        var dx = pointer.x - pointer.prevX;
        var dy = pointer.y - pointer.prevY;
        if (dx * dx + dy * dy > 36) {
          var tok = randomToken();
          traceGlyphs.push({
            x: pointer.x,
            y: pointer.y,
            vx: dx * 0.08,
            vy: 30 + Math.random() * 45,
            text: tok.slice(0, 12),
            life: 1.0
          });
          if (traceGlyphs.length > 64) traceGlyphs.shift();
        }
      }

      if (readoutEl) {
        var gx = String(Math.max(0, Math.floor(pointer.x / colWidth))).padStart(3, "0");
        var gy = String(Math.max(0, Math.floor(pointer.y / 18))).padStart(3, "0");
        var col = columns[Math.min(columns.length - 1, Math.max(0, Math.floor(pointer.x / colWidth)))];
        var tokLabel = col && col.tokens[0] ? col.tokens[0].slice(0, 14) : "IDLE";
        readoutEl.textContent = "X:" + gx + " Y:" + gy + " // " + tokLabel;
      }
    });

    window.addEventListener("pointerleave", function () {
      pointer.active = false;
      if (readoutEl) readoutEl.textContent = "X:--- Y:--- // IDLE";
    });

    document.addEventListener("click", function (e) {
      if (e.target.closest("a, button, input, select, .project-card, .node-pill, .inspector")) {
        return;
      }
      spawnPulse(e.clientX, e.clientY, state.streamFocus || "_ui");
    });

    function frame(now) {
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      var isLight = state.polarity === "light";
      var bgColor = isLight ? "#ffffff" : "#000000";
      var baseArr = isLight ? [0, 0, 0] : [255, 255, 255];

      var targetMix = hoverAccentKey ? 1 : 0;
      colorMix += (targetMix - colorMix) * Math.min(1, dt * 10);
      if (colorMix < 0.004 && !hoverAccentKey) colorMix = 0;

      if (hoverAccentKey) {
        var curAcc = getAccent(hoverAccentKey);
        activeRgb = isLight ? curAcc.lightRgb : curAcc.darkRgb;
      }

      var inkRgb = baseArr[0] + ", " + baseArr[1] + ", " + baseArr[2];
      var mixedRgb = [
        Math.round(baseArr[0] + (activeRgb[0] - baseArr[0]) * colorMix),
        Math.round(baseArr[1] + (activeRgb[1] - baseArr[1]) * colorMix),
        Math.round(baseArr[2] + (activeRgb[2] - baseArr[2]) * colorMix)
      ];
      var mixedRgbStr = mixedRgb[0] + ", " + mixedRgb[1] + ", " + mixedRgb[2];

      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, width, height);

      ctx.font = "500 " + fontSize + 'px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textBaseline = "top";

      var mult = speedMultiplier();
      var stormBoost = state.rain === "storm" ? 1.35 : 1;

      for (var i = 0; i < columns.length; i += 1) {
        var col = columns[i];
        col.y += col.speed * mult * dt;
        col.mutateTick -= dt * (state.rain === "storm" ? 4.5 : 1.5);
        if (col.mutateTick <= 0 && mult > 0) {
          col.mutateTick = 0.25 + Math.random() * 0.7;
          var swapIdx = Math.floor(Math.random() * col.tokens.length);
          col.tokens[swapIdx] = randomToken();
        }

        if (pointer.active && state.field === "repel") {
          var cx = col.baseX + col.xOffset;
          var distX = cx - pointer.x;
          var midY = col.y - col.tokens.length * col.stepY * 0.4;
          var distY = Math.abs(midY - pointer.y);
          if (Math.abs(distX) < 150 && distY < 260) {
            var dir = distX >= 0 ? 1 : -1;
            var strength = (1 - Math.abs(distX) / 150) * 650;
            col.vx += dir * strength * dt;
          }
        }

        col.vx += -col.xOffset * 14 * dt;
        col.vx *= Math.pow(0.04, dt);
        col.xOffset += col.vx * dt;

        var drawX = col.baseX + col.xOffset;
        var streamHeight = col.tokens.length * col.stepY;
        if (col.y - streamHeight > height + 40) {
          var fresh = buildColumn(i, false);
          col.y = fresh.y;
          col.speed = fresh.speed;
          col.tokens = fresh.tokens;
          col.alpha = fresh.alpha;
        }

        for (var j = 0; j < col.tokens.length; j += 1) {
          var glyphY = col.y - j * col.stepY;
          if (glyphY < -24 || glyphY > height + 24) continue;

          var tok = col.tokens[j];
          var charIdx = (j + i) % tok.length;
          var ch = j === 0 && tok.length <= 12 ? tok : tok.charAt(charIdx);

          var fade = Math.max(0, 1 - j / col.tokens.length);
          var alpha = col.alpha * fade * stormBoost;
          if (j === 0) alpha = Math.min(0.92, col.alpha * 2.1 * stormBoost);

          if (pointer.active && state.field === "illuminate") {
            var pdx = drawX - pointer.x;
            var pdy = glyphY - pointer.y;
            var dist = Math.sqrt(pdx * pdx + pdy * pdy);
            if (dist < 175) {
              var boost = 1 - dist / 175;
              alpha = Math.min(0.98, alpha + boost * 0.72);
            }
          }

          for (var p = 0; p < pulses.length; p += 1) {
            var ring = pulses[p];
            var rdx = drawX - ring.x;
            var rdy = glyphY - ring.y;
            var rDist = Math.sqrt(rdx * rdx + rdy * rdy);
            if (Math.abs(rDist - ring.radius) < 42) {
              alpha = Math.min(1, alpha + ring.alpha * 0.85);
            }
          }

          ctx.fillStyle = "rgba(" + (colorMix > 0.01 ? mixedRgbStr : inkRgb) + ", " + alpha.toFixed(3) + ")";
          ctx.fillText(ch, drawX, glyphY);
        }
      }

      if (pointer.active && state.field === "illuminate") {
        ctx.strokeStyle = "rgba(" + (colorMix > 0.01 ? mixedRgbStr : inkRgb) + ", " + (colorMix > 0.01 ? (0.16 + 0.16 * colorMix).toFixed(3) : "0.16") + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 88, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (var t = traceGlyphs.length - 1; t >= 0; t -= 1) {
        var tg = traceGlyphs[t];
        tg.x += tg.vx * dt;
        tg.y += tg.vy * dt;
        tg.life -= dt * 0.9;
        if (tg.life <= 0) {
          traceGlyphs.splice(t, 1);
          continue;
        }
        ctx.fillStyle = "rgba(" + (colorMix > 0.01 ? mixedRgbStr : inkRgb) + ", " + (tg.life * 0.85).toFixed(3) + ")";
        ctx.fillText(tg.text, tg.x, tg.y);
      }

      for (var k = pulses.length - 1; k >= 0; k -= 1) {
        var pl = pulses[k];
        pl.radius += 520 * dt;
        pl.alpha = Math.max(0, 1 - pl.radius / pl.maxRadius);
        if (pl.radius >= pl.maxRadius) {
          pulses.splice(k, 1);
          continue;
        }
        var plRgb = pl.rgb ? pl.rgb.join(", ") : inkRgb;
        ctx.strokeStyle = "rgba(" + plRgb + ", " + (pl.alpha * 0.45).toFixed(3) + ")";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, pl.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      requestAnimationFrame(frame);
    }

    resize();
    requestAnimationFrame(frame);

    return {
      spawnPulse: spawnPulse,
      setHoverAccent: setHoverAccent
    };
  }

  var cascadeApi = initCascade();
  if (!el("projects-container")) return;

  /* ========================
     FILTERING & RENDERING
     ======================== */

  function setCascadeFocus(repoName, lock) {
    if (state.streamLocked && !lock) return;
    state.streamFocus = repoName;
    if (lock !== undefined) state.streamLocked = lock;
    var label = el("stream-focus-label");
    var statStream = el("stat-stream");
    var resetBtn = el("reset-stream-btn");
    if (repoName) {
      if (label) label.textContent = "STREAM: " + repoName.toUpperCase();
      if (statStream) statStream.textContent = repoName.toUpperCase();
      if (resetBtn) resetBtn.hidden = !state.streamLocked;
    } else {
      if (label) label.textContent = "STREAM: ALL REPOSITORIES";
      if (statStream) statStream.textContent = "ALL";
      if (resetBtn) resetBtn.hidden = true;
    }
  }

  function filteredProjects() {
    var q = state.search.trim().toLowerCase();
    var list = state.projects.filter(function (p) {
      if (state.category === "all") {
        if (p.fork) return false;
      } else if (state.category === "forks") {
        if (!p.fork) return false;
      } else if (p.category !== state.category) {
        return false;
      }

      if (state.lang !== "all") {
        var langStr = (p.language || "").toLowerCase();
        var stackStr = (p.stack || []).join(" ").toLowerCase();
        if (state.lang === "H" && !langStr.includes("h")) return false;
        if (state.lang === "Zig" && !langStr.includes("zig")) return false;
        if (state.lang === "C" && !(langStr.includes("c") || langStr.includes("multi") || stackStr.includes("asm"))) return false;
        if (state.lang === "Ruby" && !langStr.includes("ruby")) return false;
      }

      if (q) {
        var hay = [
          p.name,
          p.role,
          p.summary,
          p.language,
          p.license,
          (p.stack || []).join(" "),
          p.snippetPath
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort(function (a, b) {
      if (state.sort === "recent") {
        return (b.pushedAt || "").localeCompare(a.pushedAt || "");
      }
      if (state.sort === "alpha") {
        return a.name.localeCompare(b.name);
      }
      if (state.sort === "stars") {
        return (b.stars || 0) - (a.stars || 0) || a.order - b.order;
      }
      return a.order - b.order;
    });

    return list;
  }

  function renderCategoryTabs() {
    var wrap = el("category-filters");
    if (!wrap) return;
    wrap.innerHTML = "";
    DATA.categories.forEach(function (cat) {
      var count = state.projects.filter(function (p) {
        if (cat.id === "all") return !p.fork;
        if (cat.id === "forks") return !!p.fork;
        return p.category === cat.id;
      }).length;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (state.category === cat.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.textContent = cat.label + " (" + count + ")";
      btn.addEventListener("click", function () {
        state.category = cat.id;
        renderCategoryTabs();
        renderProjects();
      });
      wrap.appendChild(btn);
    });
  }

  function renderProjects() {
    var container = el("projects-container");
    var visibleTag = el("visible-count");
    if (!container) return;

    var list = filteredProjects();
    if (visibleTag) visibleTag.textContent = "(" + list.length + ")";

    container.innerHTML = "";
    if (list.length === 0) {
      container.className = "";
      var empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "No repositories match the current filter. Reset filters or run `ls` in the command bar.";
      container.appendChild(empty);
      return;
    }

    if (state.view === "index") {
      container.className = "table-wrap";
      var table = document.createElement("table");
      table.className = "mono-table";
      var thead = document.createElement("thead");
      thead.innerHTML = "<tr><th>REPOSITORY</th><th>ROLE</th><th>LANG</th><th>LICENSE</th><th>RELEASE</th><th>PUSHED</th><th>SOURCE</th></tr>";
      table.appendChild(thead);

      var tbody = document.createElement("tbody");
      list.forEach(function (p) {
        var tr = document.createElement("tr");
        tr.className = "is-clickable";
        applyAccentProps(tr, p.name);
        tr.addEventListener("mouseenter", function () {
          setCascadeFocus(p.name);
          if (cascadeApi) cascadeApi.setHoverAccent(p.name);
        });
        tr.addEventListener("mouseleave", function () {
          setCascadeFocus(null);
          if (cascadeApi) cascadeApi.setHoverAccent(null);
        });
        tr.addEventListener("click", function (e) {
          if (e.target.closest("a")) return;
          openInspector(p.name);
        });

        var cells = [
          p.name + (p.fork ? " [fork]" : ""),
          p.role || "-",
          p.language || "-",
          p.license || "-",
          p.release || "-",
          formatRelativeDate(p.pushedAt)
        ];
        cells.forEach(function (txt, idx) {
          var td = document.createElement("td");
          if (idx === 0) {
            var strong = document.createElement("strong");
            strong.style.fontFamily = "var(--mono)";
            strong.textContent = txt;
            td.appendChild(strong);
          } else {
            td.textContent = txt;
          }
          tr.appendChild(td);
        });

        var linkTd = document.createElement("td");
        var a = document.createElement("a");
        a.className = "card-link";
        a.href = p.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = "GITHUB ↗";
        linkTd.appendChild(a);
        tr.appendChild(linkTd);
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      container.appendChild(table);
      return;
    }

    container.className = "projects-grid";
    list.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "project-card";
      card.tabIndex = 0;
      applyAccentProps(card, p.name);

      card.addEventListener("mouseenter", function () {
        setCascadeFocus(p.name);
        if (cascadeApi) cascadeApi.setHoverAccent(p.name);
      });
      card.addEventListener("mouseleave", function () {
        setCascadeFocus(null);
        if (cascadeApi) cascadeApi.setHoverAccent(null);
      });
      card.addEventListener("focus", function () {
        setCascadeFocus(p.name);
        if (cascadeApi) cascadeApi.setHoverAccent(p.name);
      });
      card.addEventListener("blur", function () {
        setCascadeFocus(null);
        if (cascadeApi) cascadeApi.setHoverAccent(null);
      });
      card.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        openInspector(p.name);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openInspector(p.name);
        }
      });

      var head = document.createElement("div");
      head.className = "card-head";

      var titleWrap = document.createElement("div");
      titleWrap.className = "card-title-wrap";
      var h3 = document.createElement("h3");
      h3.className = "card-title";
      h3.textContent = p.name;
      var role = document.createElement("span");
      role.className = "card-role";
      role.textContent = p.role || "Repository";
      titleWrap.appendChild(h3);
      titleWrap.appendChild(role);

      var badges = document.createElement("div");
      badges.className = "card-badges";
      var langBadge = document.createElement("span");
      langBadge.className = "badge solid";
      langBadge.textContent = p.language;
      badges.appendChild(langBadge);
      if (p.release) {
        var relBadge = document.createElement("span");
        relBadge.className = "badge";
        relBadge.textContent = p.release;
        badges.appendChild(relBadge);
      }
      if (p.fork) {
        var forkBadge = document.createElement("span");
        forkBadge.className = "badge";
        forkBadge.textContent = "FORK";
        badges.appendChild(forkBadge);
      }

      head.appendChild(titleWrap);
      head.appendChild(badges);

      var summary = document.createElement("p");
      summary.className = "card-summary";
      summary.textContent = p.summary;

      var preview = document.createElement("pre");
      preview.className = "card-preview";
      var snippetLines = (p.snippet || "").split("\n").slice(0, 4).join("\n");
      preview.innerHTML = highlightMonoCode(snippetLines);

      var foot = document.createElement("div");
      foot.className = "card-foot";
      var metaLeft = document.createElement("span");
      metaLeft.textContent = (p.license || "OSS") + " · " + formatRelativeDate(p.pushedAt);

      var actions = document.createElement("div");
      actions.className = "card-actions";
      var inspectHint = document.createElement("span");
      inspectHint.textContent = "INSPECT";
      var ghLink = document.createElement("a");
      ghLink.className = "card-link";
      ghLink.href = p.url;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      ghLink.textContent = "GITHUB ↗";
      actions.appendChild(inspectHint);
      actions.appendChild(ghLink);

      foot.appendChild(metaLeft);
      foot.appendChild(actions);

      card.appendChild(head);
      card.appendChild(summary);
      card.appendChild(preview);
      card.appendChild(foot);
      container.appendChild(card);
    });
  }

  /* ========================
     INSPECTOR DRAWER
     ======================== */

  function openInspector(repoName) {
    var proj = state.projects.find(function (p) {
      return p.name.toLowerCase() === String(repoName).toLowerCase();
    });
    if (!proj) return false;
    state.activeRepo = proj.name;

    el("inspector-eyebrow").textContent = (proj.category || "repo").toUpperCase() + " // " + (proj.role || "REPOSITORY");
    el("inspector-title").textContent = proj.name;
    el("inspector-summary").textContent = proj.summary;
    applyAccentProps(el("inspector"), proj.name);

    var metaWrap = el("inspector-meta");
    metaWrap.innerHTML = "";
    var pills = [
      proj.language,
      proj.license || "No License Tag",
      proj.release ? "Release " + proj.release : "Source Branch",
      "Pushed " + formatRelativeDate(proj.pushedAt),
      "Stars " + (proj.stars || 0)
    ].concat(proj.stack || []);

    var seen = {};
    pills.forEach(function (label, idx) {
      if (!label || seen[label]) return;
      seen[label] = true;
      var span = document.createElement("span");
      span.className = idx === 0 ? "badge solid" : "badge";
      span.textContent = label;
      metaWrap.appendChild(span);
    });

    var archList = el("inspector-arch");
    archList.innerHTML = "";
    (proj.architecture || []).forEach(function (item) {
      var li = document.createElement("li");
      li.textContent = item;
      archList.appendChild(li);
    });

    el("inspector-code-path").textContent = proj.snippetPath ? "SOURCE EXCERPT // " + proj.snippetPath : "SOURCE EXCERPT";
    el("inspector-code").innerHTML = highlightMonoCode(proj.snippet || "");

    var relWrap = el("inspector-related-wrap");
    var relRow = el("inspector-related");
    relRow.innerHTML = "";
    var relatedList = proj.related || [];
    relWrap.hidden = relatedList.length === 0;
    relatedList.forEach(function (relName) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hint-chip";
      btn.textContent = relName + " →";
      btn.addEventListener("click", function () {
        openInspector(relName);
      });
      relRow.appendChild(btn);
    });

    el("inspector-gh-link").href = proj.url;
    var homeLink = el("inspector-home-link");
    if (proj.homepage && proj.homepage.startsWith("http")) {
      homeLink.href = proj.homepage;
      homeLink.hidden = false;
    } else {
      homeLink.hidden = true;
    }

    el("drawer-backdrop").hidden = false;
    el("inspector").hidden = false;
    setCascadeFocus(proj.name, true);
    if (window.location.hash !== "#repo=" + proj.name) {
      history.replaceState(null, "", "#repo=" + encodeURIComponent(proj.name));
    }
    return true;
  }

  function closeInspector() {
    el("drawer-backdrop").hidden = true;
    el("inspector").hidden = true;
    state.activeRepo = null;
    setCascadeFocus(null, false);
    if (cascadeApi) cascadeApi.setHoverAccent(null);
    if (window.location.hash.startsWith("#repo=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  /* ========================
     PISCO GAME TRACKER
     ======================== */

  function renderGames() {
    var tbody = el("games-tbody");
    var roadmapWrap = el("roadmap-list");
    if (!tbody) return;

    var q = state.gameSearch.trim().toLowerCase();
    var filtered = DATA.piscoGames.filter(function (g) {
      if (state.gameStatus !== "all" && g.status !== state.gameStatus) return false;
      if (state.gameApi !== "all" && g.api !== state.gameApi) return false;
      if (q) {
        var hay = (g.title + " " + g.appid + " " + g.engine + " " + g.notes).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    tbody.innerHTML = "";
    if (filtered.length === 0) {
      var trEmpty = document.createElement("tr");
      var tdEmpty = document.createElement("td");
      tdEmpty.colSpan = 5;
      tdEmpty.textContent = "No tracked Pisco titles match this filter.";
      trEmpty.appendChild(tdEmpty);
      tbody.appendChild(trEmpty);
    } else {
      filtered.forEach(function (g) {
        var tr = document.createElement("tr");
        var statusKey = g.status === "Playable" ? "_playable" : "_progress";
        applyAccentProps(tr, statusKey);
        tr.addEventListener("mouseenter", function () {
          if (cascadeApi) cascadeApi.setHoverAccent(statusKey);
        });
        tr.addEventListener("mouseleave", function () {
          if (cascadeApi) cascadeApi.setHoverAccent(null);
        });

        var tdTitle = document.createElement("td");
        var strong = document.createElement("strong");
        strong.textContent = g.title;
        tdTitle.appendChild(strong);

        var tdId = document.createElement("td");
        var code = document.createElement("code");
        code.textContent = g.appid;
        tdId.appendChild(code);

        var tdEngine = document.createElement("td");
        tdEngine.textContent = g.engine;

        var tdStatus = document.createElement("td");
        var pill = document.createElement("span");
        pill.className = "status-pill " + (g.status === "Playable" ? "is-playable" : "is-progress");
        pill.textContent = g.status.toUpperCase();
        tdStatus.appendChild(pill);

        var tdNotes = document.createElement("td");
        tdNotes.textContent = g.notes;

        tr.appendChild(tdTitle);
        tr.appendChild(tdId);
        tr.appendChild(tdEngine);
        tr.appendChild(tdStatus);
        tr.appendChild(tdNotes);
        tbody.appendChild(tr);
      });
    }

    if (roadmapWrap && roadmapWrap.childElementCount === 0) {
      DATA.piscoRoadmap.forEach(function (item) {
        var chip = document.createElement("span");
        chip.className = "roadmap-chip";
        chip.textContent = item.title + " (" + item.appid + ")";
        roadmapWrap.appendChild(chip);
      });
    }
  }

  /* ========================
     LIVE GITHUB SYNC
     ======================== */

  function updateStats() {
    var orig = state.projects.filter(function (p) { return !p.fork; }).length;
    var forks = state.projects.filter(function (p) { return p.fork; }).length;
    el("stat-original").textContent = String(orig);
    el("stat-forks").textContent = String(forks);
    el("stat-games").textContent = String(DATA.piscoGames.length);
  }

  function applyGitHubPayload(repos, isLive) {
    var byName = new Map();
    state.projects.forEach(function (p) {
      byName.set(p.name.toLowerCase(), p);
    });

    repos.forEach(function (gh) {
      if (!gh || gh.private) return;
      var key = String(gh.name || "").toLowerCase();
      var existing = byName.get(key);
      if (existing) {
        existing.pushedAt = gh.pushed_at || existing.pushedAt;
        existing.stars = typeof gh.stargazers_count === "number" ? gh.stargazers_count : existing.stars;
        existing.forksCount = typeof gh.forks_count === "number" ? gh.forks_count : existing.forksCount;
        if (gh.homepage) existing.homepage = gh.homepage;
      } else {
        state.projects.push({
          order: state.projects.length,
          name: gh.name,
          category: gh.fork ? "forks" : "tools-rpc",
          language: gh.language || "Code",
          stack: [gh.language || "GitHub"].concat(gh.topics || []).slice(0, 4),
          license: gh.license && gh.license.spdx_id && gh.license.spdx_id !== "NOASSERTION" ? gh.license.spdx_id : "OSS",
          release: "",
          homepage: gh.homepage || "",
          url: gh.html_url || ("https://github.com/buntatoes/" + gh.name),
          pushedAt: gh.pushed_at || "",
          fork: !!gh.fork,
          stars: gh.stargazers_count || 0,
          forksCount: gh.forks_count || 0,
          role: gh.fork ? "Upstream Fork" : "GitHub Repository",
          summary: gh.description || "Public repository on GitHub.",
          architecture: [
            "Discovered automatically via live GitHub API sync."
          ],
          related: [],
          snippetPath: "github.com/buntatoes/" + gh.name,
          snippet: "// " + (gh.description || gh.name)
        });
      }
    });

    var pill = el("sync-status");
    var label = el("sync-label");
    if (pill && label) {
      pill.classList.toggle("is-live", isLive);
      label.textContent = (isLive ? "LIVE SYNC // " : "CACHED // ") + state.projects.length + " REPOS";
    }
    updateStats();
    renderCategoryTabs();
    renderProjects();
  }

  function syncGitHub(force) {
    var label = el("sync-label");
    if (!force) {
      try {
        var cachedRaw = localStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          var cached = JSON.parse(cachedRaw);
          if (cached && Date.now() - cached.ts < CACHE_TTL_MS && Array.isArray(cached.repos)) {
            applyGitHubPayload(cached.repos, false);
            return Promise.resolve("Loaded cached GitHub metadata (" + cached.repos.length + " repos).");
          }
        }
      } catch (_) {}
    }

    if (label) label.textContent = "SYNCING GITHUB...";
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 4500) : null;
    return fetch("https://api.github.com/users/buntatoes/repos?per_page=100&sort=pushed", {
      headers: { Accept: "application/vnd.github+json" },
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (resp) {
        if (timer) clearTimeout(timer);
        if (!resp.ok) throw new Error("GitHub API status " + resp.status);
        return resp.json();
      })
      .then(function (repos) {
        if (!Array.isArray(repos)) throw new Error("Unexpected response");
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos: repos }));
        } catch (_) {}
        applyGitHubPayload(repos, true);
        return "Synced " + repos.length + " public repositories from GitHub.";
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        if (label) label.textContent = "SNAPSHOT // " + state.projects.length + " REPOS";
        return "GitHub API unavailable (" + err.message + "); using built-in snapshot.";
      });
  }

  /* ========================
     CONTROLS & CLI PROMPT
     ======================== */

  function setPolarity(next) {
    state.polarity = next;
    document.documentElement.setAttribute("data-polarity", next);
    el("polarity-label").textContent = next === "light" ? "W/B" : "B/W";
    refreshAccents();
    try {
      localStorage.setItem("buntatoes_polarity", next);
    } catch (_) {}
  }

  function setRain(mode) {
    state.rain = mode;
    document.querySelectorAll("[data-rain]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-rain") === mode);
    });
  }

  function setField(mode) {
    state.field = mode;
    document.querySelectorAll("[data-field]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-field") === mode);
    });
  }

  function printCli(text) {
    var out = el("cli-output");
    if (!out) return;
    if (!text) {
      out.hidden = true;
      out.textContent = "";
      return;
    }
    out.hidden = false;
    out.textContent = text;
  }

  function runCliCommand(raw) {
    var cmdLine = String(raw || "").trim();
    if (!cmdLine) return;
    var parts = cmdLine.split(/\s+/);
    var cmd = parts[0].toLowerCase();
    var arg = parts.slice(1).join(" ").trim();

    if (cmd === "help" || cmd === "?") {
      printCli([
        "Available commands:",
        "  ls                         Reset filters and list visible repositories",
        "  filter <category|lang>     Filter by h-core, pisco-stack, graphics-apps, tools-rpc, forks, h, zig, c, all",
        "  open <repo>                Open inspector drawer (e.g. open h-lang, open pisco, open bitters)",
        "  cascade <repo|reset>       Lock cascading background to a repo's code or reset",
        "  rain <calm|stream|storm|pause>",
        "  field <illuminate|repel|trace>",
        "  games | tree | invert | sync | clear"
      ].join("\n"));
      return;
    }

    if (cmd === "clear") {
      printCli("");
      return;
    }

    if (cmd === "ls" || cmd === "projects") {
      state.category = "all";
      state.lang = "all";
      state.search = "";
      el("project-search").value = "";
      document.querySelectorAll("[data-lang]").forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-lang") === "all");
      });
      renderCategoryTabs();
      renderProjects();
      var names = filteredProjects().map(function (p) { return p.name; }).join("  ");
      printCli("Showing " + filteredProjects().length + " original repositories:\n" + names);
      return;
    }

    if (cmd === "filter") {
      var target = arg.toLowerCase();
      var catMatch = DATA.categories.find(function (c) {
        return c.id === target || c.label.toLowerCase().includes(target);
      });
      if (catMatch) {
        state.category = catMatch.id;
        renderCategoryTabs();
        renderProjects();
        el("projects").scrollIntoView({ behavior: "smooth", block: "start" });
        printCli("Filtered category: " + catMatch.label + " (" + filteredProjects().length + " visible)");
        return;
      }
      var langMap = { h: "H", zig: "Zig", c: "C", multi: "C", ruby: "Ruby" };
      if (langMap[target]) {
        state.category = "all";
        state.lang = langMap[target];
        document.querySelectorAll("[data-lang]").forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-lang") === state.lang);
        });
        renderCategoryTabs();
        renderProjects();
        printCli("Filtered language: " + state.lang + " (" + filteredProjects().length + " visible)");
        return;
      }
      state.search = arg;
      el("project-search").value = arg;
      renderProjects();
      printCli("Search query set to: \"" + arg + "\" (" + filteredProjects().length + " matches)");
      return;
    }

    if (cmd === "open" || cmd === "inspect") {
      var needle = arg.toLowerCase();
      var match = state.projects.find(function (p) {
        return p.name.toLowerCase() === needle;
      }) || state.projects.find(function (p) {
        return p.name.toLowerCase().includes(needle);
      });
      if (match && openInspector(match.name)) {
        printCli("Opened inspector for " + match.name + ".");
      } else {
        printCli("Repository not found: " + arg);
      }
      return;
    }

    if (cmd === "cascade") {
      if (!arg || arg === "reset" || arg === "all") {
        setCascadeFocus(null, false);
        printCli("Cascade stream reset to all repositories.");
        return;
      }
      var cMatch = state.projects.find(function (p) {
        return p.name.toLowerCase().includes(arg.toLowerCase());
      });
      if (cMatch) {
        setCascadeFocus(cMatch.name, true);
        printCli("Background cascade locked to " + cMatch.name + " (" + cMatch.snippetPath + ").");
      } else {
        printCli("No repository matching: " + arg);
      }
      return;
    }

    if (cmd === "rain") {
      if (["calm", "stream", "storm", "pause"].includes(arg)) {
        setRain(arg);
        printCli("Cascade mode set to: " + arg.toUpperCase());
      } else {
        printCli("Usage: rain <calm|stream|storm|pause>");
      }
      return;
    }

    if (cmd === "field") {
      if (["illuminate", "repel", "trace"].includes(arg)) {
        setField(arg);
        printCli("Pointer field mode set to: " + arg.toUpperCase());
      } else {
        printCli("Usage: field <illuminate|repel|trace>");
      }
      return;
    }

    if (cmd === "invert") {
      setPolarity(state.polarity === "dark" ? "light" : "dark");
      printCli("Polarity inverted to " + (state.polarity === "light" ? "PAPER WHITE" : "VOID BLACK") + ".");
      return;
    }

    if (cmd === "games" || cmd === "pisco") {
      el("pisco-games").scrollIntoView({ behavior: "smooth", block: "start" });
      printCli("Jumped to Pisco compatibility tracker (" + DATA.piscoGames.length + " tracked titles).");
      return;
    }

    if (cmd === "tree" || cmd === "graph") {
      var body = el("topology-body");
      var btn = el("toggle-topology-btn");
      if (body && body.hidden) {
        body.hidden = false;
        if (btn) {
          btn.textContent = "COLLAPSE";
          btn.setAttribute("aria-expanded", "true");
        }
      }
      el("stack-graph").scrollIntoView({ behavior: "smooth", block: "start" });
      printCli("Focused architecture topology.");
      return;
    }

    if (cmd === "sync") {
      printCli("Querying api.github.com/users/buntatoes/repos...");
      syncGitHub(true).then(printCli);
      return;
    }

    printCli("Unknown command: " + cmd + ". Type `help` for available commands.");
  }

  /* ========================
     EVENT BINDINGS
     ======================== */

  document.querySelectorAll("[data-rain]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setRain(btn.getAttribute("data-rain"));
    });
  });

  document.querySelectorAll("[data-field]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setField(btn.getAttribute("data-field"));
    });
  });

  setRain(state.rain);
  setPolarity(state.polarity);

  el("polarity-toggle").addEventListener("click", function () {
    setPolarity(state.polarity === "dark" ? "light" : "dark");
  });

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.lang = btn.getAttribute("data-lang");
      document.querySelectorAll("[data-lang]").forEach(function (other) {
        other.classList.toggle("is-active", other === btn);
      });
      renderProjects();
    });
  });

  document.querySelectorAll("[data-view]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.view = btn.getAttribute("data-view");
      document.querySelectorAll("[data-view]").forEach(function (other) {
        other.classList.toggle("is-active", other === btn);
      });
      renderProjects();
    });
  });

  el("project-search").addEventListener("input", function (e) {
    state.search = e.target.value;
    renderProjects();
  });

  el("project-sort").addEventListener("change", function (e) {
    state.sort = e.target.value;
    renderProjects();
  });

  el("sync-btn").addEventListener("click", function () {
    syncGitHub(true);
  });

  el("reset-stream-btn").addEventListener("click", function () {
    setCascadeFocus(null, false);
  });

  el("toggle-topology-btn").addEventListener("click", function () {
    var body = el("topology-body");
    var nextHidden = !body.hidden;
    body.hidden = nextHidden;
    this.textContent = nextHidden ? "EXPAND" : "COLLAPSE";
    this.setAttribute("aria-expanded", String(!nextHidden));
  });

  document.querySelectorAll(".cluster-filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.category = btn.getAttribute("data-cat");
      renderCategoryTabs();
      renderProjects();
      el("projects").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll(".node-pill[data-repo]").forEach(function (pill) {
    var repoName = pill.getAttribute("data-repo");
    applyAccentProps(pill, repoName);
    pill.addEventListener("mouseenter", function () {
      setCascadeFocus(repoName);
      if (cascadeApi) cascadeApi.setHoverAccent(repoName);
      var proj = state.projects.find(function (p) { return p.name === repoName; });
      var relSet = new Set([repoName].concat(proj && proj.related ? proj.related : []));
      document.querySelectorAll(".node-pill[data-repo]").forEach(function (other) {
        other.classList.toggle("is-highlighted", relSet.has(other.getAttribute("data-repo")));
      });
    });
    pill.addEventListener("mouseleave", function () {
      setCascadeFocus(null);
      if (cascadeApi) cascadeApi.setHoverAccent(null);
      document.querySelectorAll(".node-pill[data-repo]").forEach(function (other) {
        other.classList.remove("is-highlighted");
      });
    });
    pill.addEventListener("click", function () {
      openInspector(repoName);
    });
  });

  function resolveUiAccentKey(target) {
    if (!target || typeof target.closest !== "function") return null;
    if (target.closest(".project-card, .mono-table tbody tr[data-accent-key], .node-pill[data-repo]")) {
      return null;
    }
    var insp = target.closest("#inspector");
    if (insp && state.activeRepo && target.closest(".code-block, .action-btn, .link-btn, .hint-chip, .inspector-head")) {
      return state.activeRepo;
    }
    if (target.closest(".hero h1")) return "h-lang";
    if (target.closest(".roadmap-chip")) return "_progress";
    if (target.closest(".brand-link, .seg-btn, .action-btn, .link-btn, .tab-btn, .lang-chip, .hint-chip, .stat-cell, .cluster-filter-btn")) {
      return "_ui";
    }
    return null;
  }

  document.addEventListener("mouseover", function (e) {
    var key = resolveUiAccentKey(e.target);
    if (key && cascadeApi) cascadeApi.setHoverAccent(key);
  });

  document.addEventListener("mouseout", function (e) {
    var fromKey = resolveUiAccentKey(e.target);
    if (!fromKey) return;
    var toKey = resolveUiAccentKey(e.relatedTarget);
    if (!toKey && cascadeApi) cascadeApi.setHoverAccent(null);
  });

  el("cli-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var input = el("cli-input");
    runCliCommand(input.value);
    input.value = "";
  });

  document.querySelectorAll(".hint-chip[data-cmd]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      runCliCommand(chip.getAttribute("data-cmd"));
    });
  });

  el("inspector-close").addEventListener("click", closeInspector);
  el("drawer-backdrop").addEventListener("click", closeInspector);

  el("cascade-file-btn").addEventListener("click", function () {
    if (state.activeRepo) {
      setCascadeFocus(state.activeRepo, true);
      if (cascadeApi) cascadeApi.spawnPulse(window.innerWidth * 0.4, window.innerHeight * 0.5, state.activeRepo);
    }
  });

  el("copy-code-btn").addEventListener("click", function () {
    var codeEl = el("inspector-code");
    var btn = this;
    if (!codeEl || !navigator.clipboard) return;
    navigator.clipboard.writeText(codeEl.textContent || "").then(function () {
      btn.textContent = "COPIED";
      setTimeout(function () {
        btn.textContent = "COPY";
      }, 1200);
    }).catch(function () {});
  });

  document.querySelectorAll("[data-gstatus]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.gameStatus = btn.getAttribute("data-gstatus");
      document.querySelectorAll("[data-gstatus]").forEach(function (other) {
        other.classList.toggle("is-active", other === btn);
      });
      renderGames();
    });
  });

  el("game-api-filter").addEventListener("change", function (e) {
    state.gameApi = e.target.value;
    renderGames();
  });

  el("game-search").addEventListener("input", function (e) {
    state.gameSearch = e.target.value;
    renderGames();
  });

  document.addEventListener("keydown", function (e) {
    var tag = document.activeElement ? document.activeElement.tagName : "";
    var typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if (e.key === "Escape") {
      if (!el("inspector").hidden) closeInspector();
      return;
    }

    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      el("cli-input").focus();
      return;
    }

    if (e.code === "Space" && !typing && tag !== "BUTTON" && tag !== "A") {
      e.preventDefault();
      setRain(state.rain === "pause" ? "stream" : "pause");
    }
  });

  /* ========================
     INITIAL BOOT
     ======================== */

  updateStats();
  renderCategoryTabs();
  renderProjects();
  renderGames();
  syncGitHub(false);

  if (window.location.hash.startsWith("#repo=")) {
    var targetRepo = decodeURIComponent(window.location.hash.slice(6));
    openInspector(targetRepo);
  }
})();
