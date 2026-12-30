/* 云边承诺的海 · 轻量化原生 JS 交互 */

(function () {
  const THEME_KEY = "yunbian_blog_theme";
  const posts = window.BLOG_POSTS || [];
  const notes = window.BLOG_NOTES || [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Theme management */
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
      btn.setAttribute("title", theme === "dark" ? "切换到浅色模式" : "切换到深色模式");
    });
  }

  applyTheme(getInitialTheme());

  document.addEventListener("DOMContentLoaded", () => {
    /* Bind theme toggle */
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {}
      });
    });

    /* Mobile navigation */
    const menuBtn = document.getElementById("menuBtn");
    const mobileNav = document.getElementById("mobileNav");
    if (menuBtn && mobileNav) {
      function setMenu(open) {
        mobileNav.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
      }
      menuBtn.addEventListener("click", () => {
        setMenu(!mobileNav.classList.contains("open"));
      });
      mobileNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) setMenu(false);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileNav.classList.contains("open")) {
          setMenu(false);
          menuBtn.focus();
        }
      });
    }

    /* Toast helper */
    let toastTimer = null;
    function showToast(msg) {
      let el = document.getElementById("blogToast");
      if (!el) {
        el = document.createElement("div");
        el.id = "blogToast";
        el.className = "toast";
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
    }

    /* Search overlay */
    const searchOverlay = document.getElementById("searchOverlay");
    const searchInput = document.getElementById("searchInput");
    const searchResults = document.getElementById("searchResults");
    let searchTrigger = null;

    function renderSearch(query) {
      if (!searchResults) return;
      const q = query.trim().toLowerCase();
      const matched = q
        ? posts.filter((p) => {
            const plain = (p.title + " " + p.excerpt + " " + p.category + " " + p.content.replace(/<[^>]+>/g, "")).toLowerCase();
            return plain.includes(q);
          })
        : posts;

      if (!matched.length) {
        searchResults.innerHTML = `<div class="search-empty">没有找到与「${escapeHtml(query)}」匹配的示例文章</div>`;
        return;
      }

      searchResults.innerHTML = matched
        .map(
          (p) => `
          <a class="search-result-item" href="post.html?slug=${encodeURIComponent(p.slug)}">
            <div class="search-result-title">${escapeHtml(p.title)}</div>
            <div class="search-result-meta">${escapeHtml(p.date)} · ${escapeHtml(p.category)} · 示例文章</div>
          </a>`
        )
        .join("");
    }

    function openSearch() {
      if (!searchOverlay) return;
      searchTrigger = document.activeElement;
      searchOverlay.classList.add("open");
      renderSearch(searchInput ? searchInput.value : "");
      setTimeout(() => searchInput && searchInput.focus(), 40);
    }

    function closeSearch() {
      if (!searchOverlay || !searchOverlay.classList.contains("open")) return;
      searchOverlay.classList.remove("open");
      if (searchTrigger && typeof searchTrigger.focus === "function") searchTrigger.focus();
    }

    document.querySelectorAll("[data-search-open]").forEach((btn) => {
      btn.addEventListener("click", openSearch);
    });

    document.querySelectorAll("[data-search-close]").forEach((btn) => {
      btn.addEventListener("click", closeSearch);
    });

    if (searchOverlay) {
      searchOverlay.addEventListener("click", (e) => {
        if (e.target === searchOverlay) closeSearch();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => renderSearch(e.target.value));
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSearch();
      } else if (e.key === "/" && !["INPUT", "TEXTAREA"].includes((document.activeElement || {}).tagName)) {
        e.preventDefault();
        openSearch();
      }
    });

    /* Scroll to top buttons */
    document.querySelectorAll("[data-scroll-top]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    /* Reading progress bar */
    const progressBar = document.getElementById("progressBar");
    if (progressBar) {
      const updateProgress = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
    }

    /* Homepage rendering */
    const featuredSlot = document.getElementById("featuredPost");
    const postListEl = document.getElementById("postList");
    const notesGridEl = document.getElementById("notesGrid");

    if (featuredSlot) {
      const fp = posts.find((p) => p.featured) || posts[0];
      if (fp) {
        featuredSlot.innerHTML = `
          <a class="featured-card" href="post.html?slug=${encodeURIComponent(fp.slug)}">
            <div>
              <div class="featured-label">
                <span>置顶示例</span>
                <span>·</span>
                <span>${escapeHtml(fp.category)}</span>
              </div>
              <h3 class="featured-title">${escapeHtml(fp.title)}</h3>
              <p class="featured-excerpt">${escapeHtml(fp.excerpt)}</p>
              <div class="post-meta">
                <span>${escapeHtml(fp.date)}</span>
                <span class="meta-sep">/</span>
                <span>约 ${escapeHtml(fp.readTime)}</span>
                <span class="meta-sep">/</span>
                <span class="tag-chip">阅读示例全文 →</span>
              </div>
            </div>
            <div class="featured-visual" aria-hidden="true">
              <svg width="140" height="44" viewBox="0 0 140 44" fill="none">
                <path d="M18 24C26 14 40 12 52 18C59 10 73 10 81 18C91 14 106 16 112 24" stroke="var(--ink-muted)" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
                <path d="M8 31C28 28 48 34 68 31C88 28 110 34 132 30" stroke="var(--accent)" stroke-width="1.4" stroke-linecap="round"/>
                <path d="M26 37C46 35 66 39 86 36C102 34 114 37 124 36" stroke="var(--accent-soft)" stroke-width="1.1" stroke-linecap="round"/>
              </svg>
              <p class="featured-quote">${escapeHtml(fp.quote || "“留白处，留给即将写下的故事。”")}</p>
            </div>
          </a>`;
      }
    }

    if (postListEl) {
      const filterTabs = document.querySelectorAll("[data-filter]");
      function renderPosts(category) {
        const filtered = category === "全部" ? posts : posts.filter((p) => p.category === category);
        if (!filtered.length) {
          postListEl.innerHTML = `<div class="empty-state">该分类下暂时没有示例文章</div>`;
          return;
        }
        postListEl.innerHTML = filtered
          .map(
            (p) => `
            <a class="post-row" href="post.html?slug=${encodeURIComponent(p.slug)}">
              <div class="post-date">${escapeHtml(p.date)}</div>
              <div>
                <h3 class="post-row-title">${escapeHtml(p.title)}</h3>
                <p class="post-row-excerpt">${escapeHtml(p.excerpt)}</p>
                <div class="post-meta">
                  <span class="tag-chip">${escapeHtml(p.category)}</span>
                  <span class="meta-sep">·</span>
                  <span>约 ${escapeHtml(p.readTime)}</span>
                  <span class="meta-sep">·</span>
                  <span>示例排版</span>
                </div>
              </div>
              <div class="post-row-arrow" aria-hidden="true">→</div>
            </a>`
          )
          .join("");
      }

      filterTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          filterTabs.forEach((t) => {
            t.classList.remove("active");
            t.setAttribute("aria-pressed", "false");
          });
          tab.classList.add("active");
          tab.setAttribute("aria-pressed", "true");
          renderPosts(tab.getAttribute("data-filter"));
        });
      });

      renderPosts("全部");
    }

    if (notesGridEl) {
      notesGridEl.innerHTML = notes
        .map(
          (n) => `
          <div class="note-card">
            <p class="note-text">${escapeHtml(n.text)}</p>
            <div class="note-foot">
              <span>${escapeHtml(n.tag)}</span>
              <span>${escapeHtml(n.date)}</span>
            </div>
          </div>`
        )
        .join("");
    }

    /* Post Reader Page */
    const articleContainer = document.getElementById("articleContent");
    if (articleContainer) {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get("slug") || (posts[0] && posts[0].slug);
      const idx = posts.findIndex((p) => p.slug === slug);
      const post = idx >= 0 ? posts[idx] : posts[0];

      if (post) {
        document.title = `${post.title} · 云边承诺的海`;
        const prev = idx < posts.length - 1 ? posts[idx + 1] : null;
        const next = idx > 0 ? posts[idx - 1] : null;

        articleContainer.innerHTML = `
          <a class="back-link" href="index.html">← 返回首页</a>
          <header class="article-header">
            <div class="post-meta">
              <span class="tag-chip">${escapeHtml(post.category)}</span>
              <span class="meta-sep">·</span>
              <span>${escapeHtml(post.date)}</span>
              <span class="meta-sep">·</span>
              <span>约 ${escapeHtml(post.readTime)}</span>
            </div>
            <h1 class="article-title">${escapeHtml(post.title)}</h1>
            <div class="article-sample-banner">
              这是一篇用于预览排版与阅读体验的示例文章，后续可替换为你的正式内容。
            </div>
          </header>
          <div class="prose">${post.content}</div>
          <div class="article-actions">
            <div class="post-meta"><span>作者：云边承诺的海</span></div>
            <button type="button" class="btn btn-ghost" id="copyLinkBtn">复制本文链接</button>
          </div>
          <nav class="article-nav" aria-label="相邻文章">
            ${
              prev
                ? `<a class="article-nav-card" href="post.html?slug=${encodeURIComponent(prev.slug)}">
                    <span class="article-nav-label">← 上一篇示例</span>
                    <span class="article-nav-title">${escapeHtml(prev.title)}</span>
                  </a>`
                : `<div></div>`
            }
            ${
              next
                ? `<a class="article-nav-card next" href="post.html?slug=${encodeURIComponent(next.slug)}">
                    <span class="article-nav-label">下一篇示例 →</span>
                    <span class="article-nav-title">${escapeHtml(next.title)}</span>
                  </a>`
                : `<div></div>`
            }
          </nav>
        `;

        const copyBtn = document.getElementById("copyLinkBtn");
        if (copyBtn) {
          copyBtn.addEventListener("click", async () => {
            try {
              await navigator.clipboard.writeText(window.location.href);
              showToast("已复制链接");
            } catch (_) {
              showToast("当前环境不支持自动复制，请从地址栏复制");
            }
          });
        }
      }
    }

    /* Archive Page */
    const archiveContainer = document.getElementById("archiveList");
    if (archiveContainer) {
      const grouped = {};
      const catCounts = {};
      posts.forEach((p) => {
        const year = p.date.slice(0, 4);
        if (!grouped[year]) grouped[year] = [];
        grouped[year].push(p);
        catCounts[p.category] = (catCounts[p.category] || 0) + 1;
      });

      const statsEl = document.getElementById("archiveStats");
      if (statsEl) {
        const catStr = Object.entries(catCounts)
          .map(([k, v]) => `<span>${escapeHtml(k)} <strong>${v}</strong></span>`)
          .join("");
        statsEl.innerHTML = `<span>示例文章 <strong>${posts.length}</strong> 篇</span>${catStr}`;
      }

      const years = Object.keys(grouped).sort((a, b) => b.localeCompare(a));
      archiveContainer.innerHTML = years
        .map(
          (year) => `
          <section class="archive-year-block">
            <h2 class="archive-year">${escapeHtml(year)}</h2>
            <div>
              ${grouped[year]
                .map(
                  (p) => `
                  <a class="archive-item" href="post.html?slug=${encodeURIComponent(p.slug)}">
                    <div class="archive-item-left">
                      <span class="archive-item-date">${escapeHtml(p.date.slice(5))}</span>
                      <span class="archive-item-title">${escapeHtml(p.title)}</span>
                    </div>
                    <span class="tag-chip">${escapeHtml(p.category)}</span>
                  </a>`
                )
                .join("")}
            </div>
          </section>`
        )
        .join("");
    }
  });
})();
