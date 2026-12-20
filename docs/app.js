(() => {
  const I18N = window.PDFVIEW_I18N;
  const DEFAULT_RELEASE = {
    version: "0.8.5",
    tag: "v0.8.5",
    exeName: "PDFView-Setup-0.8.5.exe",
    exeUrl: "https://github.com/dkstjrgus/pdf-viewer-releases/releases/download/v0.8.5/PDFView-Setup-0.8.5.exe",
    sumsUrl: "https://github.com/dkstjrgus/pdf-viewer-releases/releases/download/v0.8.5/SHA256SUMS.txt",
    releaseUrl: "https://github.com/dkstjrgus/pdf-viewer-releases/releases/latest",
    sizeMb: "8.1"
  };

  let releaseInfo = { ...DEFAULT_RELEASE };

  function detectLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "ko" || q === "en") return q;
    const saved = localStorage.getItem("pdfview-site-lang");
    if (saved === "ko" || saved === "en") return saved;
    return (navigator.language || "").toLowerCase().startsWith("ko") ? "ko" : "en";
  }

  function detectTheme() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("theme");
    if (q === "light" || q === "dark") return q;
    const saved = localStorage.getItem("pdfview-site-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  let lang = detectLang();
  let theme = detectTheme();
  let activeHeroShot = "reader";

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  const fmt = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));

  // ---- Sample documents for the interactive Split View & Batch Print demos ----
  const SAMPLE_DOCS = [
    {
      id: "exam",
      name: "01_Calculus_Exam.pdf",
      pages: 8,
      color: "#345ca8",
      chipBg: "#e8effa",
      chipFg: "#345ca8",
      chip: "MATH 204 · EXAM",
      enTitle: "Calculus II - Integration & Series",
      koTitle: "미적분학 II - 정적분과 급수 평가",
      enItems: [
        "Q1. Evaluate I = ∫₀^∞ x·e^(-x) dx and verify convergence.",
        "Q2. Find the interval of convergence for ∑ (-1)^n (x-1)^n / (n·2^n).",
        "Q3. Compute the arc length of the limacon r = 2 + 2 cos(θ)."
      ],
      koItems: [
        "문항 1. 이상적분 I = ∫₀^∞ x·e^(-x) dx의 수렴 여부를 판정하고 값을 구하시오.",
        "문항 2. 멱급수 ∑ (-1)^n (x-1)^n / (n·2^n)의 수렴 구간을 구하시오.",
        "문항 3. 극곡선 r = 2 + 2 cos(θ)의 전체 둘레 길이를 구하시오."
      ]
    },
    {
      id: "key",
      name: "02_Answer_Key.pdf",
      pages: 6,
      color: "#1d6a42",
      chipBg: "#e6f4ec",
      chipFg: "#1d6a42",
      chip: "SOLUTIONS & RUBRIC",
      enTitle: "Calculus II - Solutions & Grading",
      koTitle: "미적분학 II - 정답 및 채점 기준",
      enItems: [
        "Answer Q1: I = 1. Use u = x, dv = e^(-x)dx (3 pts), L'Hopital limit (4 pts).",
        "Answer Q2: R = 2, interval (-1, 3]. Alternating harmonic converges at x = 3.",
        "Rubric note: Deduct 2 points if endpoints are not checked individually."
      ],
      koItems: [
        "정답 1: I = 1. 부분적분 u = x, dv = e^(-x)dx (3점), 극한 확인 (4점).",
        "정답 2: 수렴 반경 R = 2, 구간 (-1, 3]. x = 3에서 교대조화급수 수렴.",
        "채점 유의: 양 끝점 대입을 생략한 경우 부분 점수 2점 감점."
      ]
    },
    {
      id: "report",
      name: "03_Architecture_Report.pdf",
      pages: 24,
      color: "#5d46a8",
      chipBg: "#f2effc",
      chipFg: "#5d46a8",
      chip: "SYSTEMS REVIEW",
      enTitle: "Desktop Rendering & Spooler Benchmark",
      koTitle: "데스크톱 렌더링 및 스풀러 성능 보고서",
      enItems: [
        "Cold launch to first sharp page: ~115 ms (6x faster than DX12/wgpu).",
        "Scroll pacing at 25 screens/s: 6.1 ms mean frame interval, 0.2 ms UI.",
        "Worker pool scales from 1 to 4 PDFium processes, idle exit after 30 s."
      ],
      koItems: [
        "첫 선명 페이지 표시: 약 115 ms (기존 DX12/wgpu 대비 6배 빠름).",
        "초당 25화면 스크롤: 평균 6.1 ms 프레임 간격, UI 스레드 중앙값 0.2 ms.",
        "워커 풀은 1개에서 최대 4개까지 확장되며 30초 유휴 시 자동 종료."
      ]
    },
    {
      id: "handout",
      name: "04_Print_Handout.pdf",
      pages: 4,
      color: "#9a5514",
      chipBg: "#fdf1e4",
      chipFg: "#9a5514",
      chip: "SEMINAR HANDOUT",
      enTitle: "Weekly Seminar Handout Pack",
      koTitle: "주간 세미나 배포 자료 요약",
      enItems: [
        "Pages 1-2: Core theorem summary and quick exercises.",
        "Pages 3-4: Worked examples and homework checklist.",
        "Print tip: Queue alongside Exam & Key so each PDF staples separately."
      ],
      koItems: [
        "1~2쪽: 핵심 정리 요약 및 확인 문제.",
        "3~4쪽: 대표 풀이 예제와 과제 체크리스트.",
        "인쇄 팁: 시험지·해설지와 함께 일괄 인쇄하면 파일마다 따로 스테이플."
      ]
    }
  ];

  const docById = (id) => SAMPLE_DOCS.find((d) => d.id === id) || SAMPLE_DOCS[0];

  // ---- Theme & Language ----
  function applyTheme(next) {
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pdfview-site-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", t("themeToggleLabel"));
      btn.title = t("themeToggleLabel");
      btn.innerHTML = theme === "dark"
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  function applyLanguage(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.title = t("metaTitle");
    localStorage.setItem("pdfview-site-lang", lang);

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.langBtn === lang ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });

    updateDownloadLinks();
    updateScreenshots();
    renderShortcuts();
    renderSplitDemo();
    renderBatchSim();
    applyTheme(theme);
  }

  function updateDownloadLinks() {
    document.querySelectorAll("[data-ver-badge]").forEach((el) => {
      el.textContent = releaseInfo.tag;
    });
    document.querySelectorAll("[data-dl-exe]").forEach((el) => {
      el.href = releaseInfo.exeUrl;
      const labelSpan = el.querySelector("[data-dl-label]");
      if (labelSpan) {
        labelSpan.textContent = `${t("heroCta")} (${releaseInfo.tag} · ${releaseInfo.sizeMb} MB)`;
      }
    });
    document.querySelectorAll("[data-dl-sums]").forEach((el) => {
      el.href = releaseInfo.sumsUrl;
    });
    document.querySelectorAll("[data-dl-release]").forEach((el) => {
      el.href = releaseInfo.releaseUrl;
    });
  }

  async function refreshLatestRelease() {
    try {
      const resp = await fetch("https://api.github.com/repos/dkstjrgus/pdf-viewer-releases/releases/latest", {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!resp.ok) return;
      const data = await resp.json();
      const exe = (data.assets || []).find((a) => /^PDFView-Setup-.*\.exe$/i.test(a.name));
      const sums = (data.assets || []).find((a) => /^SHA256SUMS\.txt$/i.test(a.name));
      if (exe && data.tag_name) {
        releaseInfo = {
          version: data.tag_name.replace(/^v/, ""),
          tag: data.tag_name,
          exeName: exe.name,
          exeUrl: exe.browser_download_url,
          sumsUrl: sums ? sums.browser_download_url : DEFAULT_RELEASE.sumsUrl,
          releaseUrl: data.html_url || DEFAULT_RELEASE.releaseUrl,
          sizeMb: (exe.size / (1024 * 1024)).toFixed(1)
        };
        updateDownloadLinks();
      }
    } catch {
      // Offline or rate-limited: fallback to bundled v0.8.5 metadata cleanly.
    }
  }

  // ---- Screenshots & Lightbox ----
  const HERO_SHOTS = {
    reader: { en: "screenshots/hero-en.png", ko: "screenshots/hero-ko.png", cap: "stageCapReader" },
    split: { en: "screenshots/split-1p2-en.png", ko: "screenshots/split-1p2-ko.png", cap: "stageCapSplit" },
    batch: { en: "screenshots/batch-en.png", ko: "screenshots/batch-ko.png", cap: "stageCapBatch" },
    markup: { en: "screenshots/markup-dark-en.png", ko: "screenshots/markup-dark-ko.png", cap: "stageCapMarkup" }
  };

  function updateScreenshots() {
    const hs = HERO_SHOTS[activeHeroShot] || HERO_SHOTS.reader;
    const heroImg = document.getElementById("hero-shot-img");
    const heroCap = document.getElementById("hero-shot-cap");
    if (heroImg) heroImg.src = hs[lang];
    if (heroCap) heroCap.textContent = t(hs.cap);

    document.querySelectorAll("[data-hero-shot]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.heroShot === activeHeroShot);
    });

    const map = [
      ["shot-split-two", `screenshots/split-two-${lang}.png`],
      ["shot-split-1p2", `screenshots/split-1p2-${lang}.png`],
      ["shot-batch-real", `screenshots/batch-${lang}.png`],
      ["shot-markup-real", `screenshots/markup-dark-${lang}.png`]
    ];
    for (const [id, src] of map) {
      const el = document.getElementById(id);
      if (el) el.src = src;
    }
  }

  function setupLightbox() {
    const box = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    if (!box || !img) return;
    document.querySelectorAll("[data-zoomable]").forEach((wrap) => {
      wrap.addEventListener("click", () => {
        const target = wrap.querySelector("img");
        if (!target) return;
        img.src = target.src;
        img.alt = target.alt;
        box.classList.add("open");
      });
    });
    box.addEventListener("click", () => box.classList.remove("open"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") box.classList.remove("open");
    });
  }

  // ---- Shortcuts ----
  function renderShortcuts() {
    const fill = (id, rows) => {
      const ul = document.getElementById(id);
      if (!ul) return;
      ul.innerHTML = rows.map(([k, desc]) =>
        `<li><span>${desc}</span><span class="kbd">${k}</span></li>`
      ).join("");
    };
    fill("shortcuts-list-1", t("shortcuts1"));
    fill("shortcuts-list-2", t("shortcuts2"));
  }

  // =========================================================================
  // Interactive Split View Playground (mirrors src/app.rs & src/app/compact.rs)
  // =========================================================================
  const SPLIT_MODES = [
    { id: "single", count: 1, boxes: [[0, 0, 1, 1]] },
    { id: "twoCols", count: 2, boxes: [[0, 0, 0.5, 1], [0.5, 0, 1, 1]] },
    { id: "twoRows", count: 2, boxes: [[0, 0, 1, 0.5], [0, 0.5, 1, 1]] },
    { id: "threeCols", count: 3, boxes: [[0, 0, 1 / 3, 1], [1 / 3, 0, 2 / 3, 1], [2 / 3, 0, 1, 1]] },
    { id: "onePlusTwo", count: 3, boxes: [[0, 0, 0.5, 1], [0.5, 0, 1, 0.5], [0.5, 0.5, 1, 1]] },
    { id: "grid2x2", count: 4, boxes: [[0, 0, 0.5, 0.5], [0.5, 0, 1, 0.5], [0, 0.5, 0.5, 1], [0.5, 0.5, 1, 1]] }
  ];

  const splitState = {
    mode: "onePlusTwo",
    tabs: ["exam", "key", "report", "handout"],
    ratios: [0.5, 0.667, 0.5, 0.5], // r0: col split, r1: 3-col 2nd split, r2: left/full row split, r3: right row split
    focused: 0,
    panes: [
      { docId: "report", page: 1, zoom: 100 },
      { docId: "exam", page: 1, zoom: 100 },
      { docId: "key", page: 1, zoom: 100 },
      { docId: "handout", page: 1, zoom: 100 }
    ]
  };

  let tabDrag = null; // { docId, startX, startY, active, ghostEl, hoverPane }

  function splitGlyphSvg(boxes) {
    const rects = boxes.map(([x0, y0, x1, y1]) => {
      const x = (x0 * 18 + 1).toFixed(1);
      const y = (y0 * 12 + 1).toFixed(1);
      const w = Math.max(2, (x1 - x0) * 18 - 1.5).toFixed(1);
      const h = Math.max(2, (y1 - y0) * 12 - 1.5).toFixed(1);
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.2" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.2"/>`;
    }).join("");
    return `<svg class="layout-glyph" viewBox="0 0 20 14" aria-hidden="true">${rects}</svg>`;
  }

  function computeSplitGeometry(mode, r) {
    // Returns normalized rectangles [x0, y0, x1, y1] (0..1) and splitters
    const GAP = 0.012;
    const min = 0.2;
    const max = 0.8;
    const c = (v, lo = min, hi = max) => Math.max(lo, Math.min(hi, v));
    const r0 = c(r[0]);
    const r2 = c(r[2]);
    const r3 = c(r[3]);

    if (mode === "single") {
      return { panes: [[0, 0, 1, 1]], splitters: [] };
    }
    if (mode === "twoCols") {
      return {
        panes: [[0, 0, r0 - GAP / 2, 1], [r0 + GAP / 2, 0, 1, 1]],
        splitters: [{ axis: "v", ratioIdx: 0, x: r0, y0: 0, y1: 1, lo: min, hi: max }]
      };
    }
    if (mode === "twoRows") {
      return {
        panes: [[0, 0, 1, r2 - GAP / 2], [0, r2 + GAP / 2, 1, 1]],
        splitters: [{ axis: "h", ratioIdx: 2, y: r2, x0: 0, x1: 1, lo: min, hi: max }]
      };
    }
    if (mode === "threeCols") {
      const a = c(r[0], 0.18, 0.62);
      const b = c(r[1], a + 0.18, 0.82);
      return {
        panes: [
          [0, 0, a - GAP / 2, 1],
          [a + GAP / 2, 0, b - GAP / 2, 1],
          [b + GAP / 2, 0, 1, 1]
        ],
        splitters: [
          { axis: "v", ratioIdx: 0, x: a, y0: 0, y1: 1, lo: 0.18, hi: b - 0.18 },
          { axis: "v", ratioIdx: 1, x: b, y0: 0, y1: 1, lo: a + 0.18, hi: 0.82 }
        ]
      };
    }
    if (mode === "onePlusTwo") {
      return {
        panes: [
          [0, 0, r0 - GAP / 2, 1],
          [r0 + GAP / 2, 0, 1, r3 - GAP / 2],
          [r0 + GAP / 2, r3 + GAP / 2, 1, 1]
        ],
        splitters: [
          { axis: "v", ratioIdx: 0, x: r0, y0: 0, y1: 1, lo: min, hi: max },
          { axis: "h", ratioIdx: 3, y: r3, x0: r0 + GAP / 2, x1: 1, lo: min, hi: max }
        ]
      };
    }
    // grid2x2
    return {
      panes: [
        [0, 0, r0 - GAP / 2, r2 - GAP / 2],
        [r0 + GAP / 2, 0, 1, r2 - GAP / 2],
        [0, r2 + GAP / 2, r0 - GAP / 2, 1],
        [r0 + GAP / 2, r2 + GAP / 2, 1, 1]
      ],
      splitters: [
        { axis: "v", ratioIdx: 0, x: r0, y0: 0, y1: 1, lo: min, hi: max },
        { axis: "h", ratioIdx: 2, y: r2, x0: 0, x1: 1, lo: min, hi: max }
      ]
    };
  }

  function stepDownMode(mode) {
    if (mode === "grid2x2") return "onePlusTwo";
    if (mode === "threeCols" || mode === "onePlusTwo") return "twoCols";
    return "single";
  }

  function renderSplitDemo() {
    const tabbar = document.getElementById("split-tabbar");
    const picker = document.getElementById("split-layout-picker");
    const stage = document.getElementById("split-stage");
    if (!tabbar || !picker || !stage) return;

    const focusedDocId = (splitState.panes[splitState.focused] || splitState.panes[0]).docId;

    // 1. Tabs
    tabbar.innerHTML = "";
    splitState.tabs.forEach((docId) => {
      const d = docById(docId);
      const tab = document.createElement("div");
      tab.className = "demo-tab" + (docId === focusedDocId ? " active" : "");
      tab.dataset.docId = docId;
      tab.innerHTML = `<span class="demo-tab-dot" style="background:${d.color}"></span><span>${d.name}</span>`;
      tab.addEventListener("pointerdown", (e) => startTabDrag(e, docId, tab));
      tab.addEventListener("click", () => {
        if (tabDrag && tabDrag.moved) return;
        const pane = splitState.panes[splitState.focused];
        if (pane) {
          pane.docId = docId;
          pane.page = 1;
          renderSplitDemo();
        }
      });
      tabbar.appendChild(tab);
    });

    // 2. Layout buttons
    const labels = t("splitLayouts");
    picker.innerHTML = "";
    SPLIT_MODES.forEach((m) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "layout-btn" + (splitState.mode === m.id ? " active" : "");
      btn.innerHTML = `${splitGlyphSvg(m.boxes)}<span>${labels[m.id]}</span>`;
      btn.addEventListener("click", () => {
        if (m.id === "threeCols") {
          splitState.ratios[0] = 0.333;
          splitState.ratios[1] = 0.667;
        } else if (splitState.mode === "threeCols") {
          splitState.ratios[0] = 0.5;
        }
        splitState.mode = m.id;
        if (splitState.focused >= m.count) splitState.focused = m.count - 1;
        renderSplitDemo();
      });
      picker.appendChild(btn);
    });

    // 3. Panes + splitters
    const geom = computeSplitGeometry(splitState.mode, splitState.ratios);
    stage.innerHTML = "";

    geom.panes.forEach(([x0, y0, x1, y1], idx) => {
      const paneState = splitState.panes[idx] || { docId: SAMPLE_DOCS[idx % SAMPLE_DOCS.length].id, page: 1, zoom: 100 };
      splitState.panes[idx] = paneState;
      const doc = docById(paneState.docId);

      const paneEl = document.createElement("div");
      paneEl.className = "split-pane" + (idx === splitState.focused ? " focused" : "");
      paneEl.dataset.paneIndex = String(idx);
      paneEl.style.left = `${(x0 * 100).toFixed(3)}%`;
      paneEl.style.top = `${(y0 * 100).toFixed(3)}%`;
      paneEl.style.width = `${((x1 - x0) * 100).toFixed(3)}%`;
      paneEl.style.height = `${((y1 - y0) * 100).toFixed(3)}%`;

      paneEl.addEventListener("pointerdown", () => {
        if (splitState.focused !== idx) {
          splitState.focused = idx;
          stage.querySelectorAll(".split-pane").forEach((p, pi) => p.classList.toggle("focused", pi === idx));
          tabbar.querySelectorAll(".demo-tab").forEach((tb) => {
            tb.classList.toggle("active", tb.dataset.docId === paneState.docId);
          });
        }
      });

      const header = document.createElement("div");
      header.className = "pane-header";

      const select = document.createElement("select");
      select.className = "pane-select";
      select.setAttribute("aria-label", doc.name);
      SAMPLE_DOCS.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d.id;
        opt.textContent = d.name;
        if (d.id === doc.id) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener("change", () => {
        paneState.docId = select.value;
        paneState.page = 1;
        splitState.focused = idx;
        renderSplitDemo();
      });

      const ctrls = document.createElement("div");
      ctrls.className = "pane-controls";
      const prevBtn = makeMiniBtn("‹", () => {
        paneState.page = Math.max(1, paneState.page - 1);
        renderSplitDemo();
      });
      const pgLabel = document.createElement("span");
      pgLabel.className = "num";
      pgLabel.style.fontSize = "11.5px";
      pgLabel.textContent = `${paneState.page}/${doc.pages}`;
      const nextBtn = makeMiniBtn("›", () => {
        paneState.page = Math.min(doc.pages, paneState.page + 1);
        renderSplitDemo();
      });
      const zoomBtn = makeMiniBtn(`${paneState.zoom}%`, () => {
        const cycle = [85, 100, 115];
        paneState.zoom = cycle[(cycle.indexOf(paneState.zoom) + 1) % cycle.length];
        renderSplitDemo();
      });
      zoomBtn.style.width = "auto";
      zoomBtn.style.padding = "0 5px";
      zoomBtn.classList.add("num");
      zoomBtn.style.fontSize = "11px";

      ctrls.append(prevBtn, pgLabel, nextBtn, zoomBtn);
      if (splitState.mode !== "single") {
        const closeBtn = makeMiniBtn("×", () => {
          splitState.panes.splice(idx, 1);
          splitState.panes.push({ docId: "handout", page: 1, zoom: 100 });
          splitState.mode = stepDownMode(splitState.mode);
          splitState.focused = Math.min(splitState.focused, geom.panes.length - 2);
          renderSplitDemo();
        });
        closeBtn.title = t("splitClosePane");
        ctrls.appendChild(closeBtn);
      }
      header.append(select, ctrls);

      const body = document.createElement("div");
      body.className = "pane-body";
      const items = lang === "ko" ? doc.koItems : doc.enItems;
      const title = lang === "ko" ? doc.koTitle : doc.enTitle;
      const scale = paneState.zoom / 100;
      body.innerHTML = `
        <div class="mock-sheet" style="transform:scale(${scale});">
          <div class="mock-sheet-head">
            <span class="mock-chip" style="background:${doc.chipBg};color:${doc.chipFg}">${doc.chip}</span>
            <span class="num" style="font-size:10.5px;color:#667082">${lang === "ko" ? `${paneState.page} / ${doc.pages}쪽` : `Page ${paneState.page} / ${doc.pages}`}</span>
          </div>
          <h4>${title}</h4>
          ${items.map((line, li) => `<div class="mock-sheet-box"><strong>${paneState.page}.${li + 1}</strong> ${line}</div>`).join("")}
        </div>
      `;

      paneEl.append(header, body);
      stage.appendChild(paneEl);
    });

    // Splitters
    geom.splitters.forEach((sp) => {
      const bar = document.createElement("div");
      bar.className = "splitter " + sp.axis;
      if (sp.axis === "v") {
        bar.style.left = `calc(${(sp.x * 100).toFixed(3)}% - 6px)`;
        bar.style.top = `${(sp.y0 * 100).toFixed(3)}%`;
        bar.style.width = "12px";
        bar.style.height = `${((sp.y1 - sp.y0) * 100).toFixed(3)}%`;
      } else {
        bar.style.top = `calc(${(sp.y * 100).toFixed(3)}% - 6px)`;
        bar.style.left = `${(sp.x0 * 100).toFixed(3)}%`;
        bar.style.height = "12px";
        bar.style.width = `${((sp.x1 - sp.x0) * 100).toFixed(3)}%`;
      }
      bar.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        bar.setPointerCapture(e.pointerId);
        bar.classList.add("active");
        const rect = stage.getBoundingClientRect();
        const onMove = (mv) => {
          const val = sp.axis === "v"
            ? (mv.clientX - rect.left) / rect.width
            : (mv.clientY - rect.top) / rect.height;
          splitState.ratios[sp.ratioIdx] = Math.max(sp.lo, Math.min(sp.hi, val));
          renderSplitDemo();
        };
        const onUp = () => {
          bar.classList.remove("active");
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
      stage.appendChild(bar);
    });
  }

  function makeMiniBtn(label, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pane-mini-btn";
    b.textContent = label;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    return b;
  }

  function startTabDrag(e, docId, tabEl) {
    if (e.button !== 0) return;
    const doc = docById(docId);
    const stage = document.getElementById("split-stage");
    tabDrag = { docId, startX: e.clientX, startY: e.clientY, moved: false, ghostEl: null, hoverPane: -1 };

    const onMove = (mv) => {
      const dist = Math.hypot(mv.clientX - tabDrag.startX, mv.clientY - tabDrag.startY);
      if (!tabDrag.moved && dist >= 7) {
        tabDrag.moved = true;
        tabEl.classList.add("dragging");
        const ghost = document.createElement("div");
        ghost.className = "floating-tab-ghost";
        ghost.innerHTML = `<span class="demo-tab-dot" style="background:${doc.color}"></span><span>${doc.name}</span>`;
        document.body.appendChild(ghost);
        tabDrag.ghostEl = ghost;
      }
      if (!tabDrag.moved) return;
      tabDrag.ghostEl.style.left = `${mv.clientX + 12}px`;
      tabDrag.ghostEl.style.top = `${mv.clientY - 16}px`;

      // Hit-test split panes
      let found = -1;
      stage.querySelectorAll(".split-pane").forEach((paneEl) => {
        const r = paneEl.getBoundingClientRect();
        const inside = mv.clientX >= r.left && mv.clientX <= r.right && mv.clientY >= r.top && mv.clientY <= r.bottom;
        const idx = Number(paneEl.dataset.paneIndex);
        if (inside) found = idx;
      });
      if (found !== tabDrag.hoverPane) {
        tabDrag.hoverPane = found;
        stage.querySelectorAll(".split-pane").forEach((paneEl) => {
          const idx = Number(paneEl.dataset.paneIndex);
          paneEl.classList.toggle("drop-hover", idx === found);
          const existing = paneEl.querySelector(".pane-drop-overlay");
          if (idx === found && !existing) {
            const ov = document.createElement("div");
            ov.className = "pane-drop-overlay";
            ov.innerHTML = `<span class="pane-drop-pill">${fmt(t("splitDropLabel"), { name: doc.name })}</span>`;
            paneEl.appendChild(ov);
          } else if (idx !== found && existing) {
            existing.remove();
          }
        });
      }
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      tabEl.classList.remove("dragging");
      if (tabDrag.ghostEl) tabDrag.ghostEl.remove();
      if (tabDrag.moved && tabDrag.hoverPane >= 0) {
        splitState.panes[tabDrag.hoverPane].docId = docId;
        splitState.panes[tabDrag.hoverPane].page = 1;
        splitState.focused = tabDrag.hoverPane;
        renderSplitDemo();
      } else {
        stage.querySelectorAll(".pane-drop-overlay").forEach((o) => o.remove());
        stage.querySelectorAll(".split-pane").forEach((p) => p.classList.remove("drop-hover"));
      }
      setTimeout(() => { tabDrag = null; }, 0);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  // =========================================================================
  // Interactive Batch Print Queue Simulator (mirrors src/print_ui.rs)
  // =========================================================================
  const PRINTERS = {
    canon: { id: "canon", caps: { duplex: true, booklet: true, staple: true, color: true } },
    desk: { id: "desk", caps: { duplex: true, booklet: false, staple: false, color: false } }
  };

  const PRESETS = [
    { id: "handout", key: "Ctrl+1", labelKey: "simPreset1", sides: "2-long", finishing: "staple-tl", color: "bw" },
    { id: "booklet", key: "Ctrl+2", labelKey: "simPreset2", sides: "booklet", finishing: "saddle", color: "bw" },
    { id: "review", key: "Ctrl+3", labelKey: "simPreset3", sides: "1-sided", finishing: "none", color: "color" }
  ];

  let nextQueueId = 10;
  const batchState = {
    printer: "canon",
    defaults: { sides: "2-long", finishing: "staple-tl", color: "bw" },
    activePreset: "handout",
    selected: new Set(),
    simulated: true,
    items: [
      { id: 1, name: "01_Calculus_Exam.pdf", pages: 8, range: "1-8", copies: 30, custom: null },
      { id: 2, name: "02_Answer_Key.pdf", pages: 6, range: "1-6", copies: 5, custom: null },
      { id: 3, name: "03_Architecture_Report.pdf", pages: 24, range: "1-24", copies: 2, custom: { sides: "2-long", finishing: "staple-2l", color: "color" } },
      { id: 4, name: "04_Print_Handout.pdf", pages: 4, range: "1-4", copies: 30, custom: { sides: "booklet", finishing: "saddle", color: "bw" } }
    ]
  };

  function effectiveSettings(item) {
    return item.custom ? { ...batchState.defaults, ...item.custom } : { ...batchState.defaults };
  }

  function unsupportedFor(printerId, cfg) {
    const caps = PRINTERS[printerId].caps;
    const missing = [];
    if (cfg.sides === "booklet" && !caps.booklet) missing.push(t("simOptBooklet"));
    if (cfg.finishing !== "none" && !caps.staple) missing.push(labelFinishing(cfg.finishing));
    if (cfg.color === "color" && !caps.color) missing.push(t("simOptColor"));
    return missing;
  }

  function labelSides(v) {
    return ({ "1-sided": t("simOpt1Sided"), "2-long": t("simOpt2Long"), "2-short": t("simOpt2Short"), booklet: t("simOptBooklet") })[v] || v;
  }

  function labelFinishing(v) {
    return ({ none: t("simOptNoStaple"), "staple-tl": t("simOptStapleTL"), "staple-2l": t("simOptStaple2L"), saddle: t("simOptSaddle") })[v] || v;
  }

  function labelColor(v) {
    return v === "color" ? t("simOptColor") : t("simOptBW");
  }

  function printerName(id) {
    return id === "canon" ? t("simPrinterCanon") : t("simPrinterDesk");
  }

  function currentEditTarget() {
    if (batchState.selected.size === 0) return batchState.defaults;
    const first = batchState.items.find((it) => batchState.selected.has(it.id));
    return first ? effectiveSettings(first) : batchState.defaults;
  }

  function applySettingChange(patch) {
    batchState.activePreset = null;
    if (batchState.selected.size === 0) {
      Object.assign(batchState.defaults, patch);
    } else {
      batchState.items.forEach((it) => {
        if (batchState.selected.has(it.id)) {
          it.custom = { ...effectiveSettings(it), ...patch };
        }
      });
    }
    renderBatchSim();
  }

  let dragRowId = null;

  function renderBatchSim() {
    const root = document.getElementById("batch-sim-root");
    if (!root) return;

    const selCount = batchState.selected.size;
    const cfg = currentEditTarget();
    const missing = unsupportedFor(batchState.printer, cfg);

    root.innerHTML = `
      <div class="print-sim-top">
        <div>
          <h3>${t("simTitle")}</h3>
          <div class="panel-sub" style="margin:2px 0 0">${t("simSub")}</div>
        </div>
      </div>

      <div class="scope-banner ${selCount > 0 ? "custom-scope" : ""}">
        <span>${selCount > 0 ? fmt(t("simScopeMulti"), { n: selCount }) : t("simScopeDefault")}</span>
        ${selCount > 0 ? `
          <div style="display:flex;gap:6px">
            <button type="button" class="btn btn-secondary btn-sm" id="sim-reset-custom">${t("simScopeReset")}</button>
            <button type="button" class="btn btn-primary btn-sm" id="sim-done-sel">${t("simScopeDone")}</button>
          </div>` : ""}
      </div>

      <div class="form-grid">
        <label for="sim-printer-sel">${t("simPrinter")}</label>
        <select id="sim-printer-sel" class="select-input">
          <option value="canon" ${batchState.printer === "canon" ? "selected" : ""}>${t("simPrinterCanon")}</option>
          <option value="desk" ${batchState.printer === "desk" ? "selected" : ""}>${t("simPrinterDesk")}</option>
        </select>

        <label>${t("simPresets")}</label>
        <div>
          <div class="preset-row">
            ${PRESETS.map((p) => `
              <button type="button" class="preset-btn ${batchState.activePreset === p.id ? "active" : ""}" data-preset="${p.id}">
                <span class="kbd">${p.key}</span>
                <span>${t(p.labelKey)}</span>
              </button>
            `).join("")}
          </div>
          <div style="font-size:12px;color:var(--ink-weak);margin-top:4px">${t("simPresetHint")}</div>
        </div>

        <label for="sim-sides">${t("simSides")}</label>
        <div class="control-row">
          <select id="sim-sides" class="select-input">
            <option value="1-sided" ${cfg.sides === "1-sided" ? "selected" : ""}>${t("simOpt1Sided")}</option>
            <option value="2-long" ${cfg.sides === "2-long" ? "selected" : ""}>${t("simOpt2Long")}</option>
            <option value="2-short" ${cfg.sides === "2-short" ? "selected" : ""}>${t("simOpt2Short")}</option>
            <option value="booklet" ${cfg.sides === "booklet" ? "selected" : ""}>${t("simOptBooklet")}</option>
          </select>
          <select id="sim-finishing" class="select-input" aria-label="${t("simFinishing")}">
            <option value="none" ${cfg.finishing === "none" ? "selected" : ""}>${t("simOptNoStaple")}</option>
            <option value="staple-tl" ${cfg.finishing === "staple-tl" ? "selected" : ""}>${t("simOptStapleTL")}</option>
            <option value="staple-2l" ${cfg.finishing === "staple-2l" ? "selected" : ""}>${t("simOptStaple2L")}</option>
            <option value="saddle" ${cfg.finishing === "saddle" ? "selected" : ""}>${t("simOptSaddle")}</option>
          </select>
          <select id="sim-color" class="select-input" aria-label="${t("simColor")}">
            <option value="bw" ${cfg.color === "bw" ? "selected" : ""}>${t("simOptBW")}</option>
            <option value="color" ${cfg.color === "color" ? "selected" : ""}>${t("simOptColor")}</option>
          </select>
        </div>
      </div>

      ${missing.length > 0 ? `
        <div class="preset-warning" role="status">
          ${fmt(t("simWarnPartial"), { printer: printerName(batchState.printer), missing: missing.join(", ") })}
        </div>
      ` : ""}

      <div class="queue-toolbar">
        <strong style="font-size:13.5px">${fmt(t("simQueueHeader"), { files: batchState.items.length })}</strong>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="btn btn-secondary btn-sm" id="sim-sort">${t("simSortName")}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="sim-sel-toggle">
            ${selCount === batchState.items.length && selCount > 0 ? t("simClearSel") : t("simSelectAll")}
          </button>
        </div>
      </div>

      <div class="queue-list" id="sim-queue-list">
        ${batchState.items.map((it, idx) => {
          const eff = effectiveSettings(it);
          const isSel = batchState.selected.has(it.id);
          const rowMissing = unsupportedFor(batchState.printer, eff);
          return `
            <div class="queue-row ${isSel ? "selected" : ""}" draggable="true" data-qid="${it.id}">
              <input type="checkbox" class="q-check" data-qid="${it.id}" ${isSel ? "checked" : ""} aria-label="${it.name}">
              <span class="drag-handle" title="Drag to reorder">≡</span>
              <div class="q-name">
                <div class="q-title">
                  <span class="num">${idx + 1}.</span> ${it.name}
                  ${it.custom ? `<span class="q-override-badge">${t("simCustomBadge")}</span>` : ""}
                  ${rowMissing.length ? `<span class="badge-warn" style="margin-left:4px">${lang === "ko" ? "일부 불가" : "Partial"}</span>` : ""}
                </div>
                <div class="q-meta">${it.pages}p (${it.range}) · ${labelSides(eff.sides)} · ${labelFinishing(eff.finishing)} · ${labelColor(eff.color)}</div>
              </div>
              <input type="number" min="1" max="99" value="${it.copies}" class="q-copies" data-copies="${it.id}" aria-label="Copies">
              <button type="button" class="q-act q-hide-sm" data-dup="${it.id}" title="${t("simDuplicate")}">${t("simDuplicate")}</button>
              <button type="button" class="q-act q-hide-sm" data-del="${it.id}" title="${t("simRemove")}">×</button>
            </div>
          `;
        }).join("")}
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;align-items:center">
        <button type="button" class="btn btn-primary" id="sim-run-btn">${t("simRunBtn")}</button>
      </div>

      ${batchState.simulated ? renderSpoolJobsHtml() : ""}
    `;

    // Wire events
    root.querySelector("#sim-printer-sel").addEventListener("change", (e) => {
      batchState.printer = e.target.value;
      renderBatchSim();
    });
    root.querySelector("#sim-sides").addEventListener("change", (e) => applySettingChange({ sides: e.target.value }));
    root.querySelector("#sim-finishing").addEventListener("change", (e) => applySettingChange({ finishing: e.target.value }));
    root.querySelector("#sim-color").addEventListener("change", (e) => applySettingChange({ color: e.target.value }));

    root.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS.find((x) => x.id === btn.dataset.preset);
        if (!p) return;
        applySettingChange({ sides: p.sides, finishing: p.finishing, color: p.color });
        batchState.activePreset = p.id;
        renderBatchSim();
      });
    });

    const resetBtn = root.querySelector("#sim-reset-custom");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        batchState.items.forEach((it) => {
          if (batchState.selected.has(it.id)) it.custom = null;
        });
        renderBatchSim();
      });
    }
    const doneBtn = root.querySelector("#sim-done-sel");
    if (doneBtn) {
      doneBtn.addEventListener("click", () => {
        batchState.selected.clear();
        renderBatchSim();
      });
    }

    root.querySelector("#sim-sort").addEventListener("click", () => {
      batchState.items.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }));
      renderBatchSim();
    });

    root.querySelector("#sim-sel-toggle").addEventListener("click", () => {
      if (batchState.selected.size === batchState.items.length) {
        batchState.selected.clear();
      } else {
        batchState.items.forEach((it) => batchState.selected.add(it.id));
      }
      renderBatchSim();
    });

    root.querySelectorAll(".q-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = Number(cb.dataset.qid);
        if (cb.checked) batchState.selected.add(id);
        else batchState.selected.delete(id);
        renderBatchSim();
      });
    });

    root.querySelectorAll("[data-copies]").forEach((inp) => {
      inp.addEventListener("change", () => {
        const id = Number(inp.dataset.copies);
        const item = batchState.items.find((x) => x.id === id);
        if (item) {
          item.copies = Math.max(1, Math.min(99, parseInt(inp.value, 10) || 1));
          renderBatchSim();
        }
      });
    });

    root.querySelectorAll("[data-dup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.dataset.dup);
        const idx = batchState.items.findIndex((x) => x.id === id);
        if (idx < 0) return;
        const src = batchState.items[idx];
        const copy = {
          ...src,
          id: ++nextQueueId,
          range: src.pages >= 6 ? `1-${Math.ceil(src.pages / 2)}` : src.range,
          custom: { sides: "booklet", finishing: "saddle", color: "bw" }
        };
        batchState.items.splice(idx + 1, 0, copy);
        batchState.selected.clear();
        batchState.selected.add(copy.id);
        renderBatchSim();
      });
    });

    root.querySelectorAll("[data-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (batchState.items.length <= 1) return;
        const id = Number(btn.dataset.del);
        batchState.items = batchState.items.filter((x) => x.id !== id);
        batchState.selected.delete(id);
        renderBatchSim();
      });
    });

    root.querySelector("#sim-run-btn").addEventListener("click", () => {
      batchState.simulated = true;
      renderBatchSim();
    });

    // HTML5 row drag reorder
    root.querySelectorAll(".queue-row").forEach((row) => {
      row.addEventListener("dragstart", () => {
        dragRowId = Number(row.dataset.qid);
      });
      row.addEventListener("dragover", (e) => {
        e.preventDefault();
        row.classList.add("drag-over");
      });
      row.addEventListener("dragleave", () => row.classList.remove("drag-over"));
      row.addEventListener("drop", (e) => {
        e.preventDefault();
        row.classList.remove("drag-over");
        const targetId = Number(row.dataset.qid);
        if (dragRowId == null || dragRowId === targetId) return;
        const from = batchState.items.findIndex((x) => x.id === dragRowId);
        const to = batchState.items.findIndex((x) => x.id === targetId);
        if (from < 0 || to < 0) return;
        const [moved] = batchState.items.splice(from, 1);
        batchState.items.splice(to, 0, moved);
        dragRowId = null;
        renderBatchSim();
      });
    });
  }

  function renderSpoolJobsHtml() {
    return `
      <div class="spool-output">
        <h4>${t("simSpoolTitle")}</h4>
        <div class="spool-jobs">
          ${batchState.items.map((it, i) => {
            const eff = effectiveSettings(it);
            const missing = unsupportedFor(batchState.printer, eff);
            const fin = missing.length ? `<span class="badge-warn">${lang === "ko" ? "일부 제외" : "Adjusted"}</span>` : `<span class="badge-ok">${labelFinishing(eff.finishing)}</span>`;
            return `
              <div class="spool-job">
                <div><strong>Job #${i + 1}</strong> ${it.name} <span class="num" style="color:var(--ink-weak)">×${it.copies}</span></div>
                <div style="display:flex;gap:8px;align-items:center">
                  <span style="color:var(--ink-muted)">${labelSides(eff.sides)} · ${labelColor(eff.color)}</span>
                  ${fin}
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div style="font-size:12px;color:var(--ink-weak);margin-top:8px">${t("simSpoolNote")}</div>
      </div>
    `;
  }

  // ---- Init ----
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.langBtn;
        const url = new URL(window.location.href);
        url.searchParams.set("lang", next);
        window.history.replaceState({}, "", url.toString());
        applyLanguage(next);
      });
    });

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => applyTheme(theme === "dark" ? "light" : "dark"));
    }

    document.querySelectorAll("[data-hero-shot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeHeroShot = btn.dataset.heroShot;
        updateScreenshots();
      });
    });

    const compareSameBtn = document.getElementById("split-compare-same");
    if (compareSameBtn) {
      compareSameBtn.addEventListener("click", () => {
        splitState.mode = "twoCols";
        splitState.ratios[0] = 0.5;
        splitState.panes[0] = { docId: "exam", page: 1, zoom: 100 };
        splitState.panes[1] = { docId: "exam", page: 4, zoom: 100 };
        splitState.focused = 0;
        renderSplitDemo();
      });
    }

    const resetSplitBtn = document.getElementById("split-reset");
    if (resetSplitBtn) {
      resetSplitBtn.addEventListener("click", () => {
        splitState.mode = "onePlusTwo";
        splitState.ratios = [0.5, 0.667, 0.5, 0.5];
        splitState.panes = [
          { docId: "report", page: 1, zoom: 100 },
          { docId: "exam", page: 1, zoom: 100 },
          { docId: "key", page: 1, zoom: 100 },
          { docId: "handout", page: 1, zoom: 100 }
        ];
        splitState.focused = 0;
        renderSplitDemo();
      });
    }

    setupLightbox();
    applyTheme(theme);
    applyLanguage(lang);
    refreshLatestRelease();
  });
})();
