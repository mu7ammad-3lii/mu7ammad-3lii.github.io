/* Progressive enhancement for the portfolio. No dependencies. */
(function () {
  "use strict";

  var root = document.documentElement;
  var base = root.dataset.base || "";
  var $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  var $$ = function (selector, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(selector)); };

  /* ---------- Header state ---------- */
  var header = $(".site-header");
  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ---------- Theme ---------- */
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var themeMetas = $$('meta[name="theme-color"]');

  function currentTheme() {
    return root.dataset.theme || (darkQuery.matches ? "dark" : "light");
  }

  function paintThemeUI() {
    var isDark = currentTheme() === "dark";
    var label = isDark ? "Switch to light theme" : "Switch to dark theme";
    $$("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    });
    $$("[data-theme-label]").forEach(function (element) {
      element.textContent = label;
    });
    $$("meta[name='theme-color']").forEach(function (meta) {
      meta.setAttribute("content", isDark ? "#0c0d0f" : "#f2eee6");
    });
  }

  function setTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist !== false) {
      try { localStorage.setItem("theme", theme); } catch (error) { /* ignore */ }
    }
    paintThemeUI();
  }

  $$("[data-theme-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  });
  if (darkQuery.addEventListener) {
    darkQuery.addEventListener("change", paintThemeUI);
  } else if (darkQuery.addListener) {
    darkQuery.addListener(paintThemeUI);
  }
  paintThemeUI();

  /* ---------- Mobile menu ---------- */
  $$(".mobile-menu").forEach(function (details) {
    var summary = $("summary", details);
    var menu = $(".mobile-nav", details);
    if (menu) {
      menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) details.open = false;
      });
    }
    document.addEventListener("click", function (event) {
      if (details.open && !details.contains(event.target)) details.open = false;
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        if (summary) summary.focus();
      }
    });
  });

  /* ---------- Toast + copy email ---------- */
  var toastEl = $("#toast");
  var toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "sr-only";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (error) { ok = false; }
    area.remove();
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function copyEmail(email, sourceButton) {
    copyText(email).then(function (ok) {
      if (ok) {
        showToast("Email copied — " + email);
        if (sourceButton) {
          var label = $(".copy-label", sourceButton);
          if (label) {
            var original = label.dataset.original || label.textContent;
            label.dataset.original = original;
            label.textContent = "Copied";
            window.clearTimeout(sourceButton._copyTimer);
            sourceButton._copyTimer = window.setTimeout(function () {
              label.textContent = original;
            }, 1800);
          }
        }
      } else {
        showToast("Couldn't copy automatically — " + email);
      }
    });
  }

  $$("[data-copy-email]").forEach(function (button) {
    button.addEventListener("click", function () {
      copyEmail(button.dataset.email || "", button);
    });
  });

  /* ---------- Command palette ---------- */
  var dialog = $("#command-palette");
  if (dialog && typeof dialog.showModal === "function") {
    var input = $("#cmd-input", dialog);
    var list = $("#cmd-list", dialog);
    var items = list ? $$(".cmd-item", list) : [];
    var emptyState = $("#cmd-empty", dialog);
    var labels = list ? $$(".cmd-group-label", list) : [];
    var visibleItems = items.slice();
    var activeIndex = 0;
    var lastFocused = null;

    var isApple = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || "");
    $$("[data-kbd]").forEach(function (kbd) {
      kbd.textContent = isApple ? "⌘K" : "Ctrl K";
    });

    var setActive = function (index) {
      visibleItems.forEach(function (item, itemIndex) {
        item.setAttribute("aria-selected", itemIndex === index ? "true" : "false");
      });
      activeIndex = index;
      var current = visibleItems[index];
      if (current) {
        input.setAttribute("aria-activedescendant", current.id);
        current.scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    };

    var applyFilter = function () {
      var query = (input.value || "").trim().toLowerCase();
      var words = query.split(/\s+/).filter(Boolean);
      items.forEach(function (item) {
        var haystack = ((item.dataset.keywords || "") + " " + item.textContent).toLowerCase();
        item.hidden = !words.every(function (word) { return haystack.indexOf(word) !== -1; });
      });
      labels.forEach(function (label) {
        var anyVisible = false;
        var next = label.nextElementSibling;
        while (next && !next.classList.contains("cmd-group-label")) {
          if (next.classList.contains("cmd-item") && !next.hidden) {
            anyVisible = true;
            break;
          }
          next = next.nextElementSibling;
        }
        label.hidden = !anyVisible;
      });
      visibleItems = items.filter(function (item) { return !item.hidden; });
      if (emptyState) emptyState.hidden = visibleItems.length > 0;
      setActive(0);
    };

    var openPalette = function (trigger) {
      lastFocused = trigger || document.activeElement;
      if (!dialog.open) dialog.showModal();
      input.value = "";
      applyFilter();
      window.setTimeout(function () { input.focus(); }, 0);
    };

    var executeItem = function (item) {
      if (!item) return;
      var action = item.dataset.action;
      var href = item.dataset.href;
      var external = item.dataset.external === "true";
      var download = item.dataset.download === "true";

      if (action === "theme") {
        setTheme(currentTheme() === "dark" ? "light" : "dark");
        dialog.close();
        showToast("Theme switched to " + currentTheme());
        return;
      }
      if (action === "copy-email") {
        dialog.close();
        copyEmail(item.dataset.email || "");
        return;
      }
      if (href) {
        dialog.close();
        if (download) {
          var anchor = document.createElement("a");
          anchor.href = href;
          anchor.download = "";
          document.body.appendChild(anchor);
          anchor.click();
          anchor.remove();
          showToast("Résumé download started");
        } else if (external) {
          window.open(href, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = href;
        }
      }
    };

    $$("[data-cmd-open]").forEach(function (trigger) {
      trigger.addEventListener("click", function () { openPalette(trigger); });
    });
    $$("[data-cmd-close]").forEach(function (button) {
      button.addEventListener("click", function () { dialog.close(); });
    });

    document.addEventListener("keydown", function (event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.open) dialog.close();
        else openPalette(document.activeElement);
      }
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    });

    input.addEventListener("input", applyFilter);
    input.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (visibleItems.length) setActive((activeIndex + 1) % visibleItems.length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (visibleItems.length) setActive((activeIndex - 1 + visibleItems.length) % visibleItems.length);
      } else if (event.key === "Enter") {
        event.preventDefault();
        if (visibleItems[activeIndex]) executeItem(visibleItems[activeIndex]);
      } else if (event.key === "Home") {
        event.preventDefault();
        if (visibleItems.length) setActive(0);
      } else if (event.key === "End") {
        event.preventDefault();
        if (visibleItems.length) setActive(visibleItems.length - 1);
      }
    });
    if (list) {
      list.addEventListener("click", function (event) {
        var item = event.target.closest(".cmd-item");
        if (item) executeItem(item);
      });
      list.addEventListener("mousemove", function (event) {
        var item = event.target.closest(".cmd-item");
        if (!item || item.hidden) return;
        var index = visibleItems.indexOf(item);
        if (index !== -1 && index !== activeIndex) setActive(index);
      });
    }
  }

  /* ---------- Project filter + search ---------- */
  var controls = $("[data-project-controls]");
  if (controls) {
    var cards = $$(".project-card[data-category]", document);
    var filterButtons = $$("[data-filter]", controls);
    var searchInput = $("#project-search");
    var countEl = $("#project-count");
    var emptyEl = $("#project-empty");
    var projectGrid = $("#project-grid");
    var currentFilter = "all";
    var searchTimer;

    var applyProjectFilters = function () {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var words = query.split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (card) {
        var matchesCategory = currentFilter === "all" || card.dataset.category === currentFilter;
        var haystack = (card.dataset.search || card.textContent || "").toLowerCase();
        var matchesQuery = words.every(function (word) { return haystack.indexOf(word) !== -1; });
        var show = matchesCategory && matchesQuery;
        card.hidden = !show;
        if (show) shown += 1;
      });
      if (countEl) countEl.textContent = "Showing " + shown + " of " + cards.length + " systems";
      if (emptyEl) emptyEl.hidden = shown !== 0;
      if (projectGrid) projectGrid.hidden = shown === 0;
    };

    controls.hidden = false;
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        currentFilter = button.dataset.filter || "all";
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        applyProjectFilters();
      });
    });
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        window.clearTimeout(searchTimer);
        searchTimer = window.setTimeout(applyProjectFilters, 70);
      });
    }
    $$("[data-reset-filters]").forEach(function (button) {
      button.addEventListener("click", function () {
        currentFilter = "all";
        if (searchInput) searchInput.value = "";
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", other.dataset.filter === "all" ? "true" : "false");
        });
        applyProjectFilters();
        if (searchInput) searchInput.focus();
      });
    });
    applyProjectFilters();
  }

  /* ---------- Live GitHub lab ---------- */
  var labSection = $("#lab-section");
  if (labSection) {
    var labGrid = $("#lab-grid", labSection);
    var labStatus = $("#lab-status", labSection);
    var accounts = (labSection.dataset.accounts || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    var excluded = new Set((labSection.dataset.exclude || "").split(",").map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean));
    var cacheKey = "lab-repos-v2:" + accounts.join(",");
    var cacheTtl = 10 * 60 * 1000;

    var renderLab = function (repos) {
      if (!labGrid || !labStatus) return;
      labGrid.textContent = "";
      repos.forEach(function (repo) {
        var card = document.createElement("a");
        card.className = "lab-card";
        card.href = repo.html_url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        var top = document.createElement("div");
        top.className = "lab-card-top";
        var name = document.createElement("h3");
        name.textContent = repo.name;
        top.appendChild(name);
        var arrow = document.createElement("span");
        arrow.className = "lab-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>';
        top.appendChild(arrow);

        var desc = document.createElement("p");
        desc.textContent = repo.description || "Public repository";

        var meta = document.createElement("div");
        meta.className = "lab-card-meta";
        if (repo.language) {
          var lang = document.createElement("span");
          lang.className = "lab-lang";
          var dot = document.createElement("span");
          dot.className = "lang-dot lang-dot--" + repo.language.toLowerCase().replace(/[^a-z0-9]+/g, "-");
          lang.appendChild(dot);
          lang.appendChild(document.createTextNode(repo.language));
          meta.appendChild(lang);
        }
        var updated = document.createElement("span");
        var date = new Date(repo.pushed_at);
        updated.textContent = "Updated " + date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
        meta.appendChild(updated);
        if (repo.stargazers_count > 0) {
          var stars = document.createElement("span");
          stars.textContent = "★ " + repo.stargazers_count;
          meta.appendChild(stars);
        }

        card.appendChild(top);
        card.appendChild(desc);
        card.appendChild(meta);
        labGrid.appendChild(card);
      });
      labGrid.hidden = repos.length === 0;
      labStatus.textContent = repos.length
        ? repos.length + " public repositories, fetched live from GitHub."
        : "Nothing to show here right now — browse GitHub directly instead.";
    };

    var loadLab = function () {
      if (typeof fetch !== "function") return;
      try {
        var cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
        if (cached && cached.repos && Date.now() - cached.time < cacheTtl) {
          renderLab(cached.repos);
          return;
        }
      } catch (error) { /* ignore cache issues */ }

      Promise.all(accounts.map(function (account) {
        return fetch("https://api.github.com/users/" + encodeURIComponent(account) + "/repos?per_page=100&sort=pushed", {
          headers: { Accept: "application/vnd.github+json" }
        }).then(function (response) {
          if (!response.ok) throw new Error("GitHub responded " + response.status);
          return response.json();
        }).catch(function () { return []; });
      })).then(function (groups) {
        var seen = new Set();
        var collected = [];
        groups.forEach(function (group) {
          if (!Array.isArray(group)) return;
          group.forEach(function (repo) {
            if (!repo || repo.fork || !repo.description) return;
            if (repo.name.toLowerCase().indexOf("github.io") !== -1) return;
            if (excluded.has(repo.name.toLowerCase())) return;
            if (seen.has(repo.full_name)) return;
            seen.add(repo.full_name);
            collected.push(repo);
          });
        });
        collected.sort(function (a, b) { return new Date(b.pushed_at) - new Date(a.pushed_at); });
        var topRepos = collected.slice(0, 6);
        if (topRepos.length) {
          try { sessionStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), repos: topRepos })); } catch (error) { /* ignore */ }
        }
        renderLab(topRepos);
      }).catch(function () {
        if (labStatus) labStatus.textContent = "Live repository data is unavailable right now — browse GitHub directly instead.";
      });
    };

    if ("IntersectionObserver" in window) {
      var labObserver = new IntersectionObserver(function (entries, observer) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          observer.disconnect();
          loadLab();
        }
      }, { rootMargin: "400px 0px" });
      labObserver.observe(labSection);
    } else {
      loadLab();
    }
  }

  /* ---------- Print ---------- */
  $$("[data-print]").forEach(function (button) {
    button.addEventListener("click", function () { window.print(); });
  });

  /* ---------- Service worker (offline support) ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(base + "/sw.js", { scope: base + "/" }).catch(function () {
        /* Offline support is optional. */
      });
    });
  }
})();
