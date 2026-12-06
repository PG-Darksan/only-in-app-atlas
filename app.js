/* ==========================================================================
   そのアプリにしかない機能大図鑑 (ONLY-IN-APP ATLAS)
   Interactive Application Logic (Catalog, Filter, Bookmark, Compare,
   Detail Dossier, Store DNA, 3-Step Finder, 6-Question Quiz, Counter Boot)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.APP_ATLAS_DATA;
  if (!DATA || !Array.isArray(DATA.apps)) return;

  const SAVED_STORAGE_KEY = "only_in_app_atlas_saved_v1";
  const MAX_COMPARE = 3;

  const state = {
    store: "all",
    category: "all",
    price: "all",
    sort: "code",
    query: "",
    onlySaved: false,
    savedIds: loadSavedIds(),
    compareIds: [],
    finder: {
      platform: "all",
      goal: "automation",
      style: "instant"
    },
    quiz: {
      index: 0,
      score: 0,
      answered: false,
      selectedOption: null,
      finished: false
    }
  };

  /* -------------------- Utilities -------------------- */
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadSavedIds() {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      const parsed = JSON.parse(raw || "[]");
      return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
    } catch (_) {
      return [];
    }
  }

  function persistSavedIds() {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(state.savedIds));
    } catch (_) {}
  }

  function getAppById(id) {
    return DATA.apps.find((a) => a.id === id) || null;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove("is-show");
    }, 2400);
  }

  function storeBadgeHtml(storeId) {
    const s = DATA.stores[storeId];
    if (!s) return "";
    return `<span class="store-badge is-${escapeHtml(storeId)}">${escapeHtml(s.shortName)}</span>`;
  }

  /* -------------------- Catalog Filtering & Rendering -------------------- */
  function getFilteredApps() {
    const q = state.query.trim().toLowerCase();

    const filtered = DATA.apps.filter((app) => {
      if (state.store !== "all" && app.store !== state.store) return false;
      if (state.category !== "all" && app.category !== state.category) return false;
      if (state.price !== "all" && app.priceType !== state.price) return false;
      if (state.onlySaved && !state.savedIds.includes(app.id)) return false;

      if (q) {
        const haystack = [
          app.code,
          app.name,
          app.developer,
          app.categoryLabel,
          app.killerTitle,
          app.killerSummary,
          app.whyUnique,
          app.techMechanism,
          app.bestFor,
          ...(app.tags || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = filtered.slice();
    if (state.sort === "rarity") {
      sorted.sort((a, b) => b.rarityScore - a.rarityScore || b.osDepthScore - a.osDepthScore);
    } else if (state.sort === "osDepth") {
      sorted.sort((a, b) => b.osDepthScore - a.osDepthScore || b.rarityScore - a.rarityScore);
    } else if (state.sort === "ease") {
      sorted.sort((a, b) => b.easeScore - a.easeScore || b.rarityScore - a.rarityScore);
    }
    return sorted;
  }

  function renderCategoryPills() {
    const container = document.getElementById("category-pills");
    if (!container) return;

    container.innerHTML = DATA.categories
      .map((cat) => {
        const active = state.category === cat.id ? " is-active" : "";
        return `<button type="button" class="category-pill${active}" data-category="${escapeHtml(cat.id)}">${escapeHtml(cat.label)}</button>`;
      })
      .join("");
  }

  function updateSavedIndicators() {
    const countEl = document.getElementById("header-saved-count");
    const headerBtn = document.getElementById("header-saved-btn");
    const filterBtn = document.getElementById("only-saved-toggle");

    if (countEl) countEl.textContent = String(state.savedIds.length);
    if (headerBtn) {
      headerBtn.classList.toggle("is-active", state.onlySaved);
      headerBtn.setAttribute("aria-pressed", String(state.onlySaved));
    }
    if (filterBtn) {
      filterBtn.classList.toggle("is-active", state.onlySaved);
      filterBtn.setAttribute("aria-pressed", String(state.onlySaved));
    }
  }

  function hasActiveFilters() {
    return (
      state.store !== "all" ||
      state.category !== "all" ||
      state.price !== "all" ||
      state.query.trim() !== "" ||
      state.onlySaved
    );
  }

  function renderCatalog() {
    const grid = document.getElementById("app-grid");
    const resultCountEl = document.getElementById("result-count");
    const resetBtn = document.getElementById("reset-filters-btn");
    if (!grid) return;

    const list = getFilteredApps();
    if (resultCountEl) resultCountEl.textContent = String(list.length);
    if (resetBtn) resetBtn.hidden = !hasActiveFilters();

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>条件に一致するアプリ標本が見つかりませんでした。</p>
          <button type="button" class="btn btn-secondary btn-sm" id="empty-reset-btn">絞り込み条件をすべてリセット</button>
        </div>
      `;
      const emptyBtn = document.getElementById("empty-reset-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list
      .map((app) => {
        const isSaved = state.savedIds.includes(app.id);
        const isCompared = state.compareIds.includes(app.id);
        const partnerBadge = app.featuredPartner ? `<span class="pr-tag-light" style="margin:0;">PARTNER</span>` : "";

        return `
          <article class="app-card" data-store="${escapeHtml(app.store)}" data-app-id="${escapeHtml(app.id)}">
            <div class="app-card-top">
              <div class="card-code-group">
                <span class="card-code">${escapeHtml(app.code)}</span>
                ${storeBadgeHtml(app.store)}
                ${partnerBadge}
              </div>
              <span class="card-price">${escapeHtml(app.priceLabel)}</span>
            </div>

            <div class="card-title-row">
              <h3 class="card-app-name">${escapeHtml(app.name)}</h3>
              <div class="card-dev">
                <span>${escapeHtml(app.developer)}</span>
                <span>·</span>
                <span>${escapeHtml(app.categoryLabel)}</span>
              </div>
            </div>

            <div class="card-killer-block">
              <span class="card-killer-label">ONLY-IN-THIS-APP FEATURE</span>
              <p class="card-killer-title">${escapeHtml(app.killerTitle)}</p>
            </div>

            <p class="card-summary">${escapeHtml(app.killerSummary)}</p>

            <div class="card-tags">
              ${(app.tags || [])
                .slice(0, 4)
                .map((tag) => `<span class="card-tag">#${escapeHtml(tag)}</span>`)
                .join("")}
            </div>

            <div class="card-scores">
              <div>
                <div class="mini-meter-label"><span>唯一無二度</span><strong>${app.rarityScore}</strong></div>
                <div class="mini-meter-track"><div class="mini-meter-fill" style="width:${app.rarityScore}%"></div></div>
              </div>
              <div>
                <div class="mini-meter-label"><span>OS深部活用</span><strong>${app.osDepthScore}</strong></div>
                <div class="mini-meter-track"><div class="mini-meter-fill" style="width:${app.osDepthScore}%"></div></div>
              </div>
            </div>

            <div class="card-actions">
              <button type="button" class="card-detail-btn" data-open-detail="${escapeHtml(app.id)}">仕組みと詳細を見る</button>
              <button type="button" class="icon-toggle-btn${isCompared ? " is-active" : ""}" data-toggle-compare="${escapeHtml(app.id)}" aria-pressed="${isCompared}" title="横並び比較に追加">
                ${isCompared ? "比較中" : "＋比較"}
              </button>
              <button type="button" class="icon-toggle-btn${isSaved ? " is-active" : ""}" data-toggle-save="${escapeHtml(app.id)}" aria-pressed="${isSaved}" aria-label="${escapeHtml(app.name)}を保存">
                ${isSaved ? "★" : "☆"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function syncStoreTabs() {
    document.querySelectorAll("#store-tabs .store-tab").forEach((btn) => {
      const active = btn.dataset.store === state.store;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function resetFilters() {
    state.store = "all";
    state.category = "all";
    state.price = "all";
    state.query = "";
    state.onlySaved = false;

    const searchInput = document.getElementById("catalog-search");
    const clearBtn = document.getElementById("search-clear-btn");
    const priceSelect = document.getElementById("price-filter");

    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.classList.remove("is-visible");
    if (priceSelect) priceSelect.value = "all";

    syncStoreTabs();
    renderCategoryPills();
    updateSavedIndicators();
    renderCatalog();
  }

  /* -------------------- Save & Compare Actions -------------------- */
  function toggleSave(appId) {
    const app = getAppById(appId);
    if (!app) return;

    const idx = state.savedIds.indexOf(appId);
    if (idx >= 0) {
      state.savedIds.splice(idx, 1);
      showToast(`「${app.name}」を保存リストから外しました`);
    } else {
      state.savedIds.push(appId);
      showToast(`「${app.name}」を保存しました`);
    }
    persistSavedIds();
    updateSavedIndicators();
    renderCatalog();
  }

  function toggleCompare(appId) {
    const app = getAppById(appId);
    if (!app) return;

    const idx = state.compareIds.indexOf(appId);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= MAX_COMPARE) {
        showToast(`横並び比較は最大${MAX_COMPARE}本まで選べます`);
        return;
      }
      state.compareIds.push(appId);
      showToast(`「${app.name}」を比較トレイに追加しました`);
    }
    renderCompareDock();
    renderCatalog();
  }

  function renderCompareDock() {
    const dock = document.getElementById("compare-dock");
    const chips = document.getElementById("compare-dock-chips");
    const openBtn = document.getElementById("compare-open-btn");
    if (!dock || !chips) return;

    if (state.compareIds.length === 0) {
      dock.classList.remove("is-visible");
      return;
    }

    chips.innerHTML =
      `<span style="font-size:12px;color:rgba(255,255,255,0.72);margin-right:4px;">比較中 (${state.compareIds.length}/${MAX_COMPARE}):</span>` +
      state.compareIds
        .map((id) => {
          const app = getAppById(id);
          if (!app) return "";
          return `<span class="compare-chip">${escapeHtml(app.name)}<button type="button" data-remove-compare="${escapeHtml(id)}" aria-label="${escapeHtml(app.name)}を比較から外す">×</button></span>`;
        })
        .join("");

    if (openBtn) {
      openBtn.textContent =
        state.compareIds.length >= 2
          ? `${state.compareIds.length}本を横並び比較`
          : "詳細比較を開く（あと1本以上推奨）";
    }
    dock.classList.add("is-visible");
  }

  /* -------------------- Modals (Detail & Compare) -------------------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("is-open");
    el.hidden = true;
    if (!document.querySelector(".modal-backdrop.is-open")) {
      document.body.style.overflow = "";
    }
  }

  function openDetailModal(appId) {
    const app = getAppById(appId);
    if (!app) return;

    const headEl = document.getElementById("detail-modal-header-content");
    const bodyEl = document.getElementById("detail-modal-body");
    if (!headEl || !bodyEl) return;

    const isSaved = state.savedIds.includes(app.id);
    const isCompared = state.compareIds.includes(app.id);
    const storeInfo = DATA.stores[app.store];

    headEl.innerHTML = `
      <div class="card-code-group" style="margin-bottom:6px;">
        <span class="card-code">${escapeHtml(app.code)}</span>
        ${storeBadgeHtml(app.store)}
        <span class="card-price">${escapeHtml(app.categoryLabel)} · ${escapeHtml(app.priceLabel)}</span>
      </div>
      <h2 id="detail-modal-title" class="section-title" style="font-size:24px;">${escapeHtml(app.name)}</h2>
      <p style="margin:3px 0 0;font-size:12.5px;color:var(--ink-muted);">${escapeHtml(app.developer)} · ${escapeHtml(storeInfo ? storeInfo.platform : "")}</p>
    `;

    bodyEl.innerHTML = `
      <div class="dossier-killer-hero" style="border-left-color:${escapeHtml(storeInfo ? storeInfo.accent : "#C85A17")}">
        <span class="card-killer-label">IRREPLACEABLE KILLER FEATURE</span>
        <h3>${escapeHtml(app.killerTitle)}</h3>
        <p>${escapeHtml(app.killerSummary)}</p>
      </div>

      <div class="dossier-grid">
        <div class="dossier-box">
          <h4>なぜ他アプリ・他OSで代替できないのか</h4>
          <p>${escapeHtml(app.whyUnique)}</p>
        </div>
        <div class="dossier-box">
          <h4>裏側で動くOS固有技術・アーキテクチャ</h4>
          <p>${escapeHtml(app.techMechanism)}</p>
        </div>
        <div class="dossier-box">
          <h4>標準機能・一般アプリとの決定的違い</h4>
          <p>${escapeHtml(app.vsAlternative)}</p>
        </div>
        <div class="dossier-box">
          <h4>このアプリが最も刺さる人</h4>
          <p>${escapeHtml(app.bestFor)}</p>
        </div>
      </div>

      <div class="dossier-metrics">
        <div class="dossier-box">
          <div class="mini-meter-label"><span>唯一無二度</span><strong>${app.rarityScore} / 100</strong></div>
          <div class="mini-meter-track"><div class="mini-meter-fill" style="width:${app.rarityScore}%;background:${escapeHtml(storeInfo ? storeInfo.accent : "#16181D")}"></div></div>
        </div>
        <div class="dossier-box">
          <div class="mini-meter-label"><span>OS深部活用度</span><strong>${app.osDepthScore} / 100</strong></div>
          <div class="mini-meter-track"><div class="mini-meter-fill" style="width:${app.osDepthScore}%;background:${escapeHtml(storeInfo ? storeInfo.accent : "#16181D")}"></div></div>
        </div>
        <div class="dossier-box">
          <div class="mini-meter-label"><span>導入の手軽さ</span><strong>${app.easeScore} / 100</strong></div>
          <div class="mini-meter-track"><div class="mini-meter-fill" style="width:${app.easeScore}%;background:${escapeHtml(storeInfo ? storeInfo.accent : "#16181D")}"></div></div>
        </div>
      </div>

      <div class="dossier-actions">
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-secondary btn-sm" id="modal-save-btn">${isSaved ? "★ 保存済み" : "☆ 保存する"}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="modal-compare-btn">${isCompared ? "比較トレイから外す" : "＋ 横並び比較に追加"}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="modal-share-btn">標本URLをコピー</button>
        </div>
        <a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer${app.featuredPartner ? " sponsored" : ""}" class="btn btn-primary btn-sm">
          公式ストア / ページを開く ↗
        </a>
      </div>
    `;

    const modalSaveBtn = document.getElementById("modal-save-btn");
    const modalCompareBtn = document.getElementById("modal-compare-btn");
    const modalShareBtn = document.getElementById("modal-share-btn");

    if (modalSaveBtn) {
      modalSaveBtn.addEventListener("click", () => {
        toggleSave(app.id);
        openDetailModal(app.id);
      });
    }
    if (modalCompareBtn) {
      modalCompareBtn.addEventListener("click", () => {
        toggleCompare(app.id);
        openDetailModal(app.id);
      });
    }
    if (modalShareBtn) {
      modalShareBtn.addEventListener("click", () => {
        const shareUrl = `${window.location.origin}${window.location.pathname}#app-${app.id}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(() => showToast("標本の直リンクURLをコピーしました"));
        } else {
          showToast(shareUrl);
        }
      });
    }

    try {
      window.history.replaceState(null, "", `#app-${app.id}`);
    } catch (_) {}

    openModal("detail-modal");
  }

  function openCompareModal() {
    const bodyEl = document.getElementById("compare-modal-body");
    if (!bodyEl || state.compareIds.length === 0) return;

    const apps = state.compareIds.map(getAppById).filter(Boolean);
    const rows = [
      { label: "配信ストア", render: (a) => storeBadgeHtml(a.store) },
      { label: "カテゴリ / 価格", render: (a) => `${escapeHtml(a.categoryLabel)}<br><span class="card-price">${escapeHtml(a.priceLabel)}</span>` },
      { label: "オンリーワン機能", render: (a) => `<strong>${escapeHtml(a.killerTitle)}</strong>` },
      { label: "代替不可の理由", render: (a) => escapeHtml(a.whyUnique) },
      { label: "OS固有技術・API", render: (a) => `<span class="mono" style="font-size:12px;">${escapeHtml(a.techMechanism)}</span>` },
      { label: "標準との決定的差", render: (a) => escapeHtml(a.vsAlternative) },
      { label: "スコア評価", render: (a) => `唯一無二度 <strong class="mono">${a.rarityScore}</strong> / OS深部 <strong class="mono">${a.osDepthScore}</strong> / 手軽さ <strong class="mono">${a.easeScore}</strong>` },
      { label: "公式ページ", render: (a) => `<a href="${escapeHtml(a.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">開く ↗</a>` }
    ];

    bodyEl.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>比較項目</th>
              ${apps.map((a) => `<th><span class="card-code">${escapeHtml(a.code)}</span><br>${escapeHtml(a.name)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (row) => `
                  <tr>
                    <th>${escapeHtml(row.label)}</th>
                    ${apps.map((a) => `<td>${row.render(a)}</td>`).join("")}
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;

    openModal("compare-modal");
  }

  /* -------------------- Store DNA Section -------------------- */
  function renderStoreDna() {
    const container = document.getElementById("dna-grid");
    if (!container) return;

    const order = ["microsoft", "google", "apple"];
    container.innerHTML = order
      .map((id) => {
        const s = DATA.stores[id];
        return `
          <article class="dna-card" data-store="${escapeHtml(id)}">
            <div class="dna-card-head">
              <h3 class="dna-store-name">${escapeHtml(s.name)}</h3>
              <span class="dna-platform">${escapeHtml(s.platform)}</span>
            </div>
            <h4 class="dna-title">${escapeHtml(s.dnaTitle)}</h4>
            <p class="dna-summary">${escapeHtml(s.dnaSummary)}</p>
            <div class="dna-apis">
              ${s.signatureApis.map((api) => `<span class="dna-api-chip">${escapeHtml(api)}</span>`).join("")}
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-jump-store="${escapeHtml(id)}">
              ${escapeHtml(s.shortName)}の12選を絞り込む →
            </button>
          </article>
        `;
      })
      .join("");
  }

  /* -------------------- 3-Step Interactive App Finder -------------------- */
  function renderFinderResults() {
    const container = document.getElementById("finder-cards");
    if (!container) return;

    const { platform, goal, style } = state.finder;
    const goalCategoryMap = {
      automation: ["system"],
      creative: ["creative", "camera", "audio"],
      knowledge: ["knowledge"],
      daily: ["utility", "audio"]
    };

    const scored = DATA.apps
      .filter((app) => platform === "all" || app.store === platform)
      .map((app) => {
        let pts = app.rarityScore * 0.4;
        const reasons = [];

        if ((goalCategoryMap[goal] || []).includes(app.category)) {
          pts += 42;
          reasons.push(`「${app.categoryLabel}」分野の代表格`);
        }

        if (style === "instant") {
          pts += app.easeScore * 0.55;
          if (app.easeScore >= 92) reasons.push("導入後すぐ効果を体感できる即効性");
        } else if (style === "deep") {
          pts += app.osDepthScore * 0.6;
          if (app.osDepthScore >= 94) reasons.push("OS深部まで使い倒せる玄人志向");
        } else if (style === "free") {
          if (app.priceType === "free") {
            pts += 36;
            reasons.push("完全無料・OSSで気軽に試せる");
          } else if (app.priceType === "freemium") {
            pts += 16;
            reasons.push("無料プランから始められる");
          }
        }

        if (reasons.length === 0) {
          reasons.push(`唯一無二度 ${app.rarityScore} 点の高評価標本`);
        }

        return { app, pts, reason: reasons.join("・") };
      })
      .sort((a, b) => b.pts - a.pts)
      .slice(0, 3);

    container.innerHTML = scored
      .map(
        ({ app, reason }, idx) => `
          <div class="finder-rec-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <span class="finder-rank" style="margin:0;">MATCH #0${idx + 1}</span>
              ${storeBadgeHtml(app.store)}
            </div>
            <h4 class="finder-rec-name">${escapeHtml(app.name)}</h4>
            <p class="finder-rec-killer">${escapeHtml(app.killerTitle)}</p>
            <p class="finder-rec-reason">推薦理由：${escapeHtml(reason)}。</p>
            <button type="button" class="btn btn-secondary btn-sm" data-open-detail="${escapeHtml(app.id)}">詳細標本を開く</button>
          </div>
        `
      )
      .join("");
  }

  /* -------------------- 6-Question Interactive Quiz -------------------- */
  function renderQuiz() {
    const shell = document.getElementById("quiz-shell");
    if (!shell || !Array.isArray(DATA.quiz)) return;

    const total = DATA.quiz.length;
    const qState = state.quiz;

    if (qState.finished) {
      const ratio = qState.score / total;
      let rank = "ビギナー探索者";
      if (ratio === 1) rank = "伝説のアプリ目利きマスター";
      else if (ratio >= 0.66) rank = "上級ストア研究員";
      else if (ratio >= 0.34) rank = "中級機能ハンター";

      shell.innerHTML = `
        <p class="section-kicker" style="margin-bottom:6px;">QUIZ RESULT</p>
        <h3 class="quiz-question" style="margin-bottom:10px;">スコア：${qState.score} / ${total} 問正解 — 称号「${escapeHtml(rank)}」</h3>
        <p style="margin:0 0 20px;color:var(--ink-secondary);font-size:14px;">
          3大ストアには、OSの仕組みや専用センサーを極限まで活かした唯一無二のアプリがまだまだ眠っています。気になる標本をカタログから掘り下げてみてください。
        </p>
        <div class="quiz-footer-actions">
          <button type="button" class="btn btn-primary btn-sm" id="quiz-restart-btn">もう一度挑戦する</button>
          <a href="#catalog" class="btn btn-secondary btn-sm">全36選カタログへ戻る</a>
        </div>
      `;

      const restartBtn = document.getElementById("quiz-restart-btn");
      if (restartBtn) {
        restartBtn.addEventListener("click", () => {
          state.quiz = { index: 0, score: 0, answered: false, selectedOption: null, finished: false };
          renderQuiz();
        });
      }
      return;
    }

    const q = DATA.quiz[qState.index];
    const progressPct = Math.round(((qState.index + (qState.answered ? 1 : 0)) / total) * 100);
    const isCorrect = qState.answered && qState.selectedOption === q.answerIndex;

    shell.innerHTML = `
      <div class="quiz-progress-row">
        <span>QUESTION 0${qState.index + 1} / 0${total}</span>
        <span>SCORE: ${qState.score}</span>
      </div>
      <div class="quiz-bar"><div class="quiz-bar-fill" style="width:${progressPct}%"></div></div>
      <h3 class="quiz-question">${escapeHtml(q.prompt)}</h3>
      <div class="quiz-options">
        ${q.options
          .map((opt, idx) => {
            let cls = "quiz-opt-btn";
            if (qState.answered) {
              if (idx === q.answerIndex) cls += " is-correct";
              else if (idx === qState.selectedOption) cls += " is-wrong";
            }
            return `<button type="button" class="${cls}" data-quiz-opt="${idx}" ${qState.answered ? "disabled" : ""}>${escapeHtml(opt)}</button>`;
          })
          .join("")}
      </div>
      ${
        qState.answered
          ? `
            <div class="quiz-feedback ${isCorrect ? "is-correct" : "is-wrong"}">
              <strong>${isCorrect ? "正解！" : "惜しい！"}</strong> ${escapeHtml(q.explanation)}
            </div>
            <div class="quiz-footer-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-open-detail="${escapeHtml(q.appId)}">このアプリの標本を見る</button>
              <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn">${qState.index + 1 < total ? "次の問題へ →" : "結果を見る →"}</button>
            </div>
          `
          : ""
      }
    `;

    shell.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (state.quiz.answered) return;
        const chosen = parseInt(btn.dataset.quizOpt, 10);
        state.quiz.answered = true;
        state.quiz.selectedOption = chosen;
        if (chosen === q.answerIndex) state.quiz.score += 1;
        renderQuiz();
      });
    });

    const nextBtn = document.getElementById("quiz-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (state.quiz.index + 1 < total) {
          state.quiz.index += 1;
          state.quiz.answered = false;
          state.quiz.selectedOption = null;
        } else {
          state.quiz.finished = true;
        }
        renderQuiz();
      });
    }
  }

  /* -------------------- Jump to Store Helper -------------------- */
  function jumpToStore(storeId) {
    state.store = storeId;
    state.onlySaved = false;
    syncStoreTabs();
    updateSavedIndicators();
    renderCatalog();
    const catalog = document.getElementById("catalog");
    if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
  }

  /* -------------------- Event Binding -------------------- */
  function bindEvents() {
    // Store tabs
    const storeTabs = document.getElementById("store-tabs");
    if (storeTabs) {
      storeTabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-store]");
        if (!btn) return;
        state.store = btn.dataset.store;
        syncStoreTabs();
        renderCatalog();
      });
    }

    // Category pills
    const catPills = document.getElementById("category-pills");
    if (catPills) {
      catPills.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-category]");
        if (!btn) return;
        state.category = btn.dataset.category;
        renderCategoryPills();
        renderCatalog();
      });
    }

    // Search input
    const searchInput = document.getElementById("catalog-search");
    const clearBtn = document.getElementById("search-clear-btn");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        if (clearBtn) clearBtn.classList.toggle("is-visible", state.query.length > 0);
        renderCatalog();
      });
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.query = "";
        clearBtn.classList.remove("is-visible");
        renderCatalog();
        searchInput.focus();
      });
    }

    // Price & Sort selects
    const priceSelect = document.getElementById("price-filter");
    if (priceSelect) {
      priceSelect.addEventListener("change", () => {
        state.price = priceSelect.value;
        renderCatalog();
      });
    }
    const sortSelect = document.getElementById("sort-select");
    if (sortSelect) {
      sortSelect.addEventListener("change", () => {
        state.sort = sortSelect.value;
        renderCatalog();
      });
    }

    // Saved toggles
    const toggleOnlySaved = () => {
      state.onlySaved = !state.onlySaved;
      updateSavedIndicators();
      renderCatalog();
      if (state.onlySaved) {
        const catalog = document.getElementById("catalog");
        if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
      }
    };
    const headerSavedBtn = document.getElementById("header-saved-btn");
    const onlySavedBtn = document.getElementById("only-saved-toggle");
    if (headerSavedBtn) headerSavedBtn.addEventListener("click", toggleOnlySaved);
    if (onlySavedBtn) onlySavedBtn.addEventListener("click", toggleOnlySaved);

    // Reset button
    const resetBtn = document.getElementById("reset-filters-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    // Finder buttons
    document.querySelectorAll("[data-finder-group]").forEach((group) => {
      group.addEventListener("click", (e) => {
        const btn = e.target.closest(".finder-opt");
        if (!btn) return;
        const key = group.dataset.finderGroup;
        state.finder[key] = btn.dataset.value;
        group.querySelectorAll(".finder-opt").forEach((el) => {
          el.classList.toggle("is-selected", el === btn);
        });
        renderFinderResults();
      });
    });

    // Global delegated clicks (detail modal, save, compare, store jump, modal close)
    document.addEventListener("click", (e) => {
      const detailBtn = e.target.closest("[data-open-detail]");
      if (detailBtn) {
        openDetailModal(detailBtn.dataset.openDetail);
        return;
      }

      const saveBtn = e.target.closest("[data-toggle-save]");
      if (saveBtn) {
        toggleSave(saveBtn.dataset.toggleSave);
        return;
      }

      const compareBtn = e.target.closest("[data-toggle-compare]");
      if (compareBtn) {
        toggleCompare(compareBtn.dataset.toggleCompare);
        return;
      }

      const removeCompareBtn = e.target.closest("[data-remove-compare]");
      if (removeCompareBtn) {
        toggleCompare(removeCompareBtn.dataset.removeCompare);
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-store]");
      if (jumpBtn) {
        jumpToStore(jumpBtn.dataset.jumpStore);
        return;
      }

      const closeBtn = e.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }

      if (e.target.classList && e.target.classList.contains("modal-backdrop")) {
        closeModal(e.target.id);
      }
    });

    // Compare dock buttons
    const compareClearBtn = document.getElementById("compare-clear-btn");
    const compareOpenBtn = document.getElementById("compare-open-btn");
    if (compareClearBtn) {
      compareClearBtn.addEventListener("click", () => {
        state.compareIds = [];
        renderCompareDock();
        renderCatalog();
      });
    }
    if (compareOpenBtn) {
      compareOpenBtn.addEventListener("click", openCompareModal);
    }

    // Escape closes active modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.is-open").forEach((m) => closeModal(m.id));
      }
    });
  }

  /* -------------------- Initial Boot -------------------- */
  function init() {
    renderCategoryPills();
    updateSavedIndicators();
    renderCatalog();
    renderStoreDna();
    renderFinderResults();
    renderQuiz();
    renderCompareDock();
    bindEvents();

    // Boot real-time visitor counter from counter.js
    if (typeof window.initAppAtlasVisitorCounter === "function") {
      window.initAppAtlasVisitorCounter();
    }

    // Open deep-linked app dossier if URL hash matches #app-<id>
    if (window.location.hash && window.location.hash.startsWith("#app-")) {
      const targetId = window.location.hash.slice(5);
      if (getAppById(targetId)) {
        openDetailModal(targetId);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
