(function () {
  "use strict";

  var LINK_LABELS = {
    steam: "Steam",
    steamdb: "SteamDB",
    imdb: "IMDb",
    kp: "Kinopoisk",
    tmdb: "TMDB",
    letterboxd: "Letterboxd",
    wiki: "Wikipedia",
    gog: "GOG",
    site: "Official site"
  };

  var DEFAULT_ORDER = ["S", "A", "B", "C", "D", "E"];

  var DEFAULT_TIER_LABELS = {
    S: "Masterpiece",
    A: "Excellent",
    B: "Good",
    C: "Decent",
    D: "Weak",
    E: "Painful but finished"
  };

  var SORT_LABELS = {
    data: "My order",
    year: "By year",
    title: "A\u2013Z"
  };

  var config = window.TOP_LIST;

  if (!config) {
    return;
  }

  var labels = Object.assign({}, LINK_LABELS, config.linkLabels || {});
  var tierOrder = config.order || DEFAULT_ORDER;
  var collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text != null) {
      node.textContent = text;
    }
    return node;
  }

  function slug(value) {
    return String(value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function sortKey(title) {
    return String(title).replace(/^(the|a|an)\s+/i, "");
  }

  function tierLabel(key, tier) {
    return (tier && tier.label) || DEFAULT_TIER_LABELS[key] || "";
  }

  function linkEntries(item) {
    var out = [];
    var seen = {};

    function push(key, url) {
      if (!url || seen[key + url]) {
        return;
      }
      seen[key + url] = true;
      out.push({ key: key, label: labels[key] || key, url: url });
    }

    if (item.links) {
      Object.keys(item.links).forEach(function (key) {
        push(key, item.links[key]);
      });
    }

    if (item.steam) {
      push("steam", "https://store.steampowered.com/app/" + item.steam + "/");
      push("steamdb", "https://steamdb.info/app/" + item.steam + "/");
    }

    return out;
  }

  function buildItem(item, tierKey) {
    var li = el("li", "item");
    li.dataset.tier = tierKey;

    var main = el("div", "main");
    var heading = el("h3");
    heading.appendChild(document.createTextNode(item.title));

    if (item.year) {
      heading.appendChild(el("span", "year", String(item.year)));
    }

    main.appendChild(heading);

    if (item.author) {
      main.appendChild(el("p", "meta", item.author));
    }

    if (item.note) {
      main.appendChild(el("p", "note", item.note));
    }

    li.appendChild(main);

    var entries = linkEntries(item);

    if (entries.length) {
      var links = el("div", "links");
      entries.forEach(function (entry) {
        var a = el("a", null, entry.label);
        a.href = entry.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.title = item.title + " \u2014 " + entry.label;
        links.appendChild(a);
      });
      li.appendChild(links);
    }

    li.dataset.search = [
      item.title,
      item.year || "",
      item.author || "",
      item.note || ""
    ].join(" ").toLowerCase();

    return li;
  }

  function buildTier(key, tier) {
    var section = el("section", "tier");
    section.id = "tier-" + slug(key);
    section.dataset.tier = key;

    var head = el("div", "tier-head");
    head.appendChild(el("span", "key", key));

    var h2 = el("h2", null, tierLabel(key, tier));
    h2.id = "tier-" + slug(key) + "-title";
    head.appendChild(h2);

    var count = el("span", "count", "0");
    head.appendChild(count);

    section.appendChild(head);
    section.setAttribute("aria-labelledby", h2.id);

    var list = el("ul", "items");
    var nodes = [];

    (tier.items || []).forEach(function (item, index) {
      var li = buildItem(item, key);
      li.dataset.index = String(index);
      li.dataset.iid = slug(item.title) + "-" + (item.year || "0");
      list.appendChild(li);
      nodes.push(li);
    });

    section.appendChild(list);

    return { section: section, list: list, count: count, nodes: nodes };
  }

  function buildHeader(root) {
    var head = el("header", "site-head");

    if (config.crumbs) {
      var crumbs = el("p", "crumbs");
      var home = el("a", null, config.crumbs.label);
      home.href = config.crumbs.href;
      crumbs.appendChild(home);
      crumbs.appendChild(document.createTextNode(" / " + config.heading));
      head.appendChild(crumbs);
    }

    head.appendChild(el("h1", null, config.heading));

    if (config.intro) {
      head.appendChild(el("p", "lede", config.intro));
    }

    if (config.rule) {
      head.appendChild(el("p", "rule", config.rule));
    }

    root.appendChild(head);
  }

  function syncOffsets(toolbar, nav, barHidden) {
    var root = document.documentElement;
    var barHeight = toolbar ? toolbar.getBoundingClientRect().height : 0;
    var navHeight = nav ? nav.getBoundingClientRect().height : 0;

    if (barHeight < 1 || navHeight < 1) {
      return;
    }

    root.style.setProperty("--nav-top", barHidden ? "0px" : Math.round(barHeight) + "px");
    root.style.setProperty("--scroll-offset", Math.round(barHeight + navHeight + 24) + "px");
  }

  function buildToolbar(root, onSearch, onSort) {
    var bar = el("div", "toolbar");
    bar.setAttribute("role", "search");

    var field = el("div", "field");

    var input = el("input", "search");
    input.type = "search";
    input.id = "q";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = config.searchPlaceholder || "Search";
    input.setAttribute("aria-label", config.searchPlaceholder || "Search");

    var clear = el("button", "clear", "\u00d7");
    clear.type = "button";
    clear.setAttribute("aria-label", "Clear search");

    field.appendChild(input);
    field.appendChild(clear);
    bar.appendChild(field);

    var sorter = el("div", "sorter");
    var label = el("label", null, "Sort");
    label.setAttribute("for", "sort");
    sorter.appendChild(label);

    var select = el("select", "sort");
    select.id = "sort";

    Object.keys(SORT_LABELS).forEach(function (key) {
      var option = el("option", null, SORT_LABELS[key]);
      option.value = key;
      select.appendChild(option);
    });

    sorter.appendChild(select);
    bar.appendChild(sorter);

    var counter = el("p", "counter");
    counter.setAttribute("role", "status");
    counter.setAttribute("aria-live", "polite");
    bar.appendChild(counter);

    root.appendChild(bar);

    input.addEventListener("input", function () {
      field.classList.toggle("has-value", input.value !== "");
      onSearch();
    });

    clear.addEventListener("click", function () {
      input.value = "";
      field.classList.remove("has-value");
      onSearch();
      input.focus();
    });

    input.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        input.value = "";
        field.classList.remove("has-value");
        onSearch();
      }
    });

    select.addEventListener("change", function () {
      onSort();
    });

    document.addEventListener("keydown", function (event) {
      var tag = (event.target.tagName || "").toLowerCase();
      if (event.key === "/" && tag !== "input" && tag !== "select" && tag !== "textarea") {
        event.preventDefault();
        input.focus();
      }
    });

    return { bar: bar, input: input, counter: counter, select: select };
  }

  function buildNav(root, tiers, onJump) {
    var nav = el("nav", "tier-nav");
    nav.setAttribute("aria-label", "Tiers");
    var links = {};

    tierOrder.forEach(function (key) {
      if (!tiers[key]) {
        return;
      }

      var a = el("a");
      a.href = "#tier-" + slug(key);
      a.dataset.tier = key;

      a.appendChild(el("span", "key", key));
      a.appendChild(el("span", "label", tierLabel(key, tiers[key])));

      var count = el("span", "count", "0");
      a.appendChild(count);

      a.addEventListener("click", function () {
        onJump(key);
      });

      nav.appendChild(a);
      links[key] = { anchor: a, count: count };
    });

    root.appendChild(nav);

    return { nav: nav, links: links };
  }

  function buildEmpty(root) {
    var box = el("div", "empty");
    box.appendChild(el("p", null, config.emptyMessage || "Nothing matches your search."));
    root.appendChild(box);
    return box;
  }

  function buildFooter(root) {
    var foot = el("footer", "site-foot");
    var pieces = [];

    if (config.footer) {
      pieces.push(config.footer);
    }

    pieces.push(tierOrder.length + " tiers");

    foot.textContent = pieces.join(" \u00b7 ");
    root.appendChild(foot);
  }

  function init() {
    var mount = document.getElementById("list");

    if (!mount) {
      return;
    }

    var tiers = config.tiers || {};
    var built = {};
    var total = 0;

    buildHeader(mount);

    var toolbar = buildToolbar(mount, onSearch, onSort);
    var navResult = buildNav(mount, tiers, markActive);
    var navLinks = navResult.links;

    tierOrder.forEach(function (key) {
      if (!tiers[key]) {
        return;
      }
      var result = buildTier(key, tiers[key]);
      mount.appendChild(result.section);
      built[key] = result;
      total += result.nodes.length;
    });

    buildEmpty(mount);
    buildFooter(mount);

    var sections = tierOrder
      .filter(function (key) { return built[key]; })
      .map(function (key) { return built[key].section; });

    var barHidden = false;

    function setBarHidden(hidden) {
      if (hidden === barHidden) {
        return;
      }
      barHidden = hidden;
      toolbar.bar.classList.toggle("is-hidden", hidden);
      syncOffsets(toolbar.bar, navResult.nav, barHidden);
    }

    function refresh() {
      syncOffsets(toolbar.bar, navResult.nav, barHidden);
    }

    refresh();
    window.addEventListener("resize", refresh);
    window.addEventListener("load", refresh);

    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(refresh);
    }

    var lastScroll = window.pageYOffset || document.documentElement.scrollTop || 0;
    var ticking = false;

    function handleScroll() {
      var currentScroll = window.pageYOffset || document.documentElement.scrollTop;

      if (currentScroll <= 0) {
        setBarHidden(false);
      } else if (currentScroll > lastScroll && currentScroll > 80) {
        setBarHidden(true);
      } else if (currentScroll < lastScroll) {
        setBarHidden(false);
      }

      lastScroll = currentScroll;
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    });

    function markActive(key) {
      Object.keys(navLinks).forEach(function (tierKey) {
        var isActive = tierKey === key;
        navLinks[tierKey].anchor.classList.toggle("is-active", isActive);
        if (isActive) {
          navLinks[tierKey].anchor.setAttribute("aria-current", "true");
        } else {
          navLinks[tierKey].anchor.removeAttribute("aria-current");
        }
      });
    }

    var observer = null;

    function observeSections() {
      if (!("IntersectionObserver" in window)) {
        return;
      }

      if (!observer) {
        observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              markActive(entry.target.dataset.tier);
            }
          });
        }, { rootMargin: "-130px 0px -68% 0px", threshold: 0 });
      }

      observer.disconnect();
      sections.forEach(function (section) {
        if (!section.classList.contains("is-filtered")) {
          observer.observe(section);
        }
      });
    }

    function currentQuery() {
      return toolbar.input.value.trim().toLowerCase();
    }

    function matches(node, terms) {
      if (!terms.length) {
        return true;
      }
      var haystack = node.dataset.search;
      return terms.every(function (term) {
        return haystack.indexOf(term) !== -1;
      });
    }

    function sortNodes(nodes, mode) {
      var copy = nodes.slice();

      if (mode === "year") {
        copy.sort(function (a, b) {
          var ya = Number((a.querySelector(".year") || {}).textContent) || 0;
          var yb = Number((b.querySelector(".year") || {}).textContent) || 0;
          if (ya !== yb) {
            return yb - ya;
          }
          return Number(a.dataset.index) - Number(b.dataset.index);
        });
      } else if (mode === "title") {
        copy.sort(function (a, b) {
          var ta = sortKey(a.querySelector("h3").childNodes[0].nodeValue);
          var tb = sortKey(b.querySelector("h3").childNodes[0].nodeValue);
          var cmp = collator.compare(ta, tb);
          if (cmp !== 0) {
            return cmp;
          }
          return Number(a.dataset.index) - Number(b.dataset.index);
        });
      }

      return copy;
    }

    function applyView() {
      var terms = currentQuery().split(/\s+/).filter(Boolean);
      var mode = document.getElementById("sort").value;
      var visibleTotal = 0;
      var firstMatch = null;

      tierOrder.forEach(function (key) {
        var tier = built[key];
        if (!tier) {
          return;
        }

        var visible = [];

        tier.nodes.forEach(function (node) {
          if (matches(node, terms)) {
            node.classList.remove("is-filtered");
            visible.push(node);
            visibleTotal += 1;
          } else {
            node.classList.add("is-filtered");
          }
        });

        sortNodes(visible, mode).forEach(function (node) {
          tier.list.appendChild(node);
        });

        tier.count.textContent = String(visible.length);

        var hideTier = visible.length === 0;
        tier.section.classList.toggle("is-filtered", hideTier);
        tier.section.hidden = hideTier;

        var link = navLinks[key];
        if (link) {
          link.count.textContent = String(visible.length);
          link.anchor.classList.toggle("is-empty", hideTier);
          link.anchor.classList.toggle("is-hidden", hideTier && terms.length > 0);
        }

        if (!hideTier && !firstMatch) {
          firstMatch = key;
        }
      });

      var noun = config.itemNoun || "items";
      var empty = visibleTotal === 0;
      document.body.classList.toggle("is-empty", empty);

      if (empty) {
        var emptyBox = mount.querySelector(".empty p");
        if (emptyBox) {
          emptyBox.textContent = "\u201c" + toolbar.input.value + "\u201d \u2014 " +
            (config.emptyMessage || "nothing matches.");
        }
        toolbar.counter.textContent = "0 " + noun;
      } else if (terms.length) {
        toolbar.counter.textContent = visibleTotal + " of " + total + " " + noun;
      } else {
        toolbar.counter.textContent = total + " " + noun;
      }

      if (firstMatch) {
        markActive(firstMatch);
      }

      observeSections();
    }

    function onSearch() {
      applyView();
    }

    function onSort() {
      applyView();
    }

    applyView();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
