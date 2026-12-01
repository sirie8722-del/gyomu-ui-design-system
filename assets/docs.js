(function () {
  var root = document.documentElement;
  /* アイコン（Remix Icon のスプライトを参照する SVG） */
  /* 一覧の中だけをスクロールして行を見せる（scrollIntoView はページ全体も動かしてしまうため使わない） */
  function keepInView(el) {
    var c = el.parentElement;
    while (c && c !== document.body) {
      var ov = getComputedStyle(c).overflowY;
      if ((ov === "auto" || ov === "scroll") && c.scrollHeight > c.clientHeight) break;
      c = c.parentElement;
    }
    if (!c || c === document.body) return;
    var cr = c.getBoundingClientRect(), er = el.getBoundingClientRect();
    var head = c.querySelector("thead"), top = cr.top + (head && c.contains(head) ? head.getBoundingClientRect().height : 0);
    if (er.top < top) c.scrollTop -= top - er.top;
    else if (er.bottom > cr.bottom) c.scrollTop += er.bottom - cr.bottom;
  }
  function ic(name, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#ri-' + name + '"></use></svg>'; }


  /* ---------- 配色・密度の切り替え ---------- */
  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  var swatchGroups = [
    ["面と線", [["--color-canvas", "画面の地"], ["--color-surface", "カード・表"], ["--color-surface-sunken", "表見出し・合計行"], ["--color-border", "罫線"], ["--color-border-strong", "入力欄の枠"]]],
    ["文字", [["--color-text", "本文"], ["--color-text-muted", "ラベル・補足"], ["--color-text-subtle", "注記・無効"], ["--color-text-inverse", "濃い面の上の文字"]]],
    ["操作", [["--color-primary", "主ボタン・チェック・グラフ以外の塗り"], ["--color-primary-text", "リンク・主の色の文字とアイコン"], ["--color-indicator", "選択中の左の帯"], ["--color-primary-hover", "主ボタンのホバー"], ["--color-primary-soft", "選択中の面・チップ"], ["--color-focus", "フォーカスリング"], ["--color-row-selected", "選択行"]]],
    ["ナビゲーション", [["--color-nav-bg", "サイドバーの面"], ["--color-nav-text", "項目の文字"], ["--color-nav-active-bg", "現在地の面"]]],
    ["状態", [["--status-success", "完了"], ["--status-info", "進行中"], ["--status-warning", "対応が必要"], ["--status-danger", "問題・期限切れ"], ["--status-neutral", "下書き・取消"], ["--status-warning-soft", "不足行の背景"]]]
  ];
  var extraTokens = ["--radius-control", "--radius-surface", "--radius-badge", "--shadow-surface", "--shadow-overlay"];

  function val(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }

  function renderSwatches() {
    var box = document.getElementById("swatch-root");
    var html = "";
    swatchGroups.forEach(function (g) {
      html += '<div class="swatch-group"><h4>' + g[0] + '</h4><div class="swatches">';
      g[1].forEach(function (t) {
        html += '<div class="sw"><i style="background:var(' + t[0] + ')"></i><div><b>' + t[0] + '</b><span>' + t[1] + '</span><br><em>' + val(t[0]) + '</em></div></div>';
      });
      html += '</div></div>';
    });
    box.innerHTML = html;
    document.getElementById("v-rc").textContent = val("--radius-control");
    document.getElementById("v-rs").textContent = val("--radius-surface");
    renderTokenCss();
  }

  function renderTokenCss() {
    var names = [];
    swatchGroups.forEach(function (g) { g[1].forEach(function (t) { names.push(t[0]); }); });
    ["--status-success-soft", "--status-info-soft", "--status-danger-soft", "--status-neutral-soft", "--color-row-hover", "--color-nav-text-active", "--color-nav-group", "--color-nav-indicator", "--color-star", "--series-1", "--series-2", "--target"].forEach(function (n) { if (names.indexOf(n) < 0) names.push(n); });
    names = names.concat(extraTokens);
    var common = ["--font-sans", "--font-mono", "--icon-sm", "--icon", "--icon-lg", "--fs-caption", "--fs-label", "--fs-table", "--fs-body", "--fs-h3", "--fs-h2", "--fs-h1", "--fs-kpi", "--space-1", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-8", "--space-10", "--h-control", "--h-button-sm", "--h-button", "--h-button-lg", "--field-label-h", "--field-msg-h", "--h-touch", "--h-row", "--w-sidebar", "--w-sidebar-collapsed", "--motion"];
    var dk = root.getAttribute("data-theme") === "dark" || (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    var out = "/* 業務UI デザイントークン v1.0（ネイビー・" + (dk ? "ダーク" : "ライト") + "・標準密度） */\n:root {\n";
    names.forEach(function (n) { out += "  " + n + ": " + val(n) + ";\n"; });
    out += "\n  /* 共通 */\n";
    common.forEach(function (n) { out += "  " + n + ": " + val(n) + ";\n"; });
    out += "}\n";
    document.getElementById("token-css").textContent = out;
  }

  function setDensity(d) {
    if (d === "compact") root.setAttribute("data-density", "compact"); else root.removeAttribute("data-density");
    document.querySelectorAll("button[data-density]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.density === d)); });
    store("bizui-ds-density", d);
    renderTokenCss();
  }
  /* 表示（ライト／ダーク／自動） */
  function setTheme(t) {
    if (t === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", t);
    document.querySelectorAll("[data-themeset]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.themeset === t)); });
    store("bizui-ds-theme", t);
    renderSwatches();
    window.dispatchEvent(new Event("resize"));   /* グラフを描き直す */
  }
  document.querySelectorAll("[data-themeset]").forEach(function (b) { b.addEventListener("click", function () { setTheme(b.dataset.themeset); }); });
  (function () {
    var saved = load("bizui-ds-theme");
    var cur = saved || root.getAttribute("data-theme") || "auto";
    if (saved) { if (saved === "auto") root.removeAttribute("data-theme"); else root.setAttribute("data-theme", saved); }
    document.querySelectorAll("[data-themeset]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.themeset === cur)); });
  })();
  document.querySelectorAll("button[data-density]").forEach(function (b) { b.addEventListener("click", function () { setDensity(b.dataset.density); }); });
  renderSwatches();
  setDensity(load("bizui-ds-density") === "compact" ? "compact" : "standard");

  document.getElementById("copy-tokens").addEventListener("click", function () {
    var text = document.getElementById("token-css").textContent;
    var btn = this;
    function done(msg) { btn.textContent = msg; setTimeout(function () { btn.textContent = "コピー"; }, 1600); }
    try {
      navigator.clipboard.writeText(text).then(function () { done("コピーしました"); }, function () { selectPre(); done("選択しました"); });
    } catch (e) { selectPre(); done("選択しました"); }
    function selectPre() { var r = document.createRange(); r.selectNodeContents(document.getElementById("token-css")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
  });

  /* ---------- 入力部品: エラー表示の切り替え（高さが変わらないことの確認） ---------- */
  document.getElementById("toggle-error").addEventListener("click", function () {
    var f = document.getElementById("f-due").closest(".field");
    var on = !f.classList.contains("error");
    f.classList.toggle("error", on);
    document.getElementById("f-due").setAttribute("aria-invalid", String(on));
    document.getElementById("f-due-m").textContent = on ? "受注日（11/30）以降の日付にしてください。" : "";
    this.setAttribute("aria-pressed", String(on));
  });

  /* ---------- サイドバーの折りたたみ ---------- */
  var shell = document.getElementById("shell");
  document.getElementById("collapse-btn").addEventListener("click", function () {
    var c = shell.classList.toggle("collapsed");
    this.setAttribute("aria-expanded", String(!c));
    this.setAttribute("aria-label", c ? "サイドバーを広げる" : "サイドバーを折りたたむ");
    document.querySelector("#collapse-ic use").setAttribute("href", c ? "#ri-arrow-right-double-line" : "#ri-arrow-left-double-line");
  });

  /* ---------- タブ（詳細・状態） ---------- */
  function wireTabs(list, onSelect) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(t) {
      tabs.forEach(function (x) { x.setAttribute("aria-selected", String(x === t)); x.tabIndex = x === t ? 0 : -1; });
      if (onSelect) onSelect(t);
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = t.getAttribute("aria-selected") === "true" ? 0 : -1;
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
          n.focus(); select(n); e.preventDefault();
        }
      });
    });
  }
  wireTabs(document.querySelector('[aria-label="受注の詳細"]'), function (t) {
    document.querySelectorAll('#c-tabs [role="tabpanel"]').forEach(function (p) { p.hidden = p.id !== t.getAttribute("aria-controls"); });
  });
  wireTabs(document.getElementById("status-tabs"));

  /* ---------- 一覧: 選択と一括操作 ---------- */
  var grid = document.getElementById("order-grid");
  var rowChecks = Array.prototype.slice.call(grid.querySelectorAll("tbody input[type=checkbox]"));
  var all = document.getElementById("chk-all");
  function syncBulk() {
    var n = 0;
    rowChecks.forEach(function (c) { c.closest("tr").classList.toggle("selected", c.checked); if (c.checked) n++; });
    /* バーは常に表示。選択の有無で文言・背景・押せるかだけを変える（高さ・位置は変えない） */
    document.getElementById("bulk-count").textContent = n ? n + " 件を選択中" : "未選択";
    document.getElementById("bulkbar").classList.toggle("active", n > 0);
    document.querySelectorAll("[data-bulk]").forEach(function (b) { b.disabled = n === 0; });
    all.checked = n === rowChecks.length; all.indeterminate = n > 0 && n < rowChecks.length;
  }

  /* 絞り込み条件: 外しても行の高さは変えず、「なし」を表示する */
  document.getElementById("chips-row").addEventListener("click", function (e) {
    var b = e.target.closest("[data-chip]"); if (!b) return;
    b.closest(".chip").remove();
    document.getElementById("chips-none").hidden = !!this.querySelector(".chip");
  });

  /* ページ送り: 端のページではボタンを押せなくする（消さない）。件数表示の幅は固定 */
  var pg = { total: 55, per: 50, page: 1 };
  function renderPager() {
    var pages = Math.max(1, Math.ceil(pg.total / pg.per));
    pg.page = Math.min(Math.max(1, pg.page), pages);
    var start = (pg.page - 1) * pg.per + 1, end = Math.min(pg.total, pg.page * pg.per);
    document.getElementById("pg-range").textContent = pg.total + " 件中 " + start + "〜" + end + " 件";
    document.getElementById("pg-no").value = pg.page;
    document.getElementById("pg-total").textContent = pages;
    document.getElementById("pg-first").disabled = document.getElementById("pg-prev").disabled = pg.page <= 1;
    document.getElementById("pg-last").disabled = document.getElementById("pg-next").disabled = pg.page >= pages;
  }
  document.getElementById("pg-first").addEventListener("click", function () { pg.page = 1; renderPager(); });
  document.getElementById("pg-prev").addEventListener("click", function () { pg.page--; renderPager(); });
  document.getElementById("pg-next").addEventListener("click", function () { pg.page++; renderPager(); });
  document.getElementById("pg-last").addEventListener("click", function () { pg.page = 1e9; renderPager(); });
  document.getElementById("per-page").addEventListener("change", function () { pg.per = +this.value; pg.page = 1; renderPager(); });
  document.getElementById("pg-no").addEventListener("keydown", function (e) { if (e.key === "Enter") { pg.page = parseInt(this.value, 10) || 1; renderPager(); e.preventDefault(); } });
  document.getElementById("pg-no").addEventListener("change", function () { pg.page = parseInt(this.value, 10) || 1; renderPager(); });
  renderPager();
  rowChecks.forEach(function (c) { c.addEventListener("change", syncBulk); });
  all.addEventListener("change", function () { rowChecks.forEach(function (c) { c.checked = all.checked; }); syncBulk(); });
  document.getElementById("bulk-clear").addEventListener("click", function () { rowChecks.forEach(function (c) { c.checked = false; }); syncBulk(); });

  /* ---------- コンテキストメニュー（右クリック・行の ⋯ で共通） ---------- */
  /* 項目: { icon, label, key, disabled, why, danger, sub: [...] } / "-" = 区切り */
  var ctxOpen = null;
  function ctxItemsHtml(items) {
    return items.map(function (it, i) {
      if (it === "-") return '<div class="ctx-sep" role="separator"></div>';
      return '<button type="button" class="ctx-item' + (it.danger ? " danger" : "") + '" role="menuitem" data-i="' + i + '"' +
        (it.disabled ? " disabled" : "") + (it.why ? ' title="' + it.why + '"' : "") + (it.sub ? ' aria-haspopup="menu" aria-expanded="false"' : "") + ">" +
        ic(it.icon, "sm") + "<span>" + it.label + "</span>" + '<span class="key">' + (it.key || "") + "</span>" +
        (it.sub ? ic("arrow-right-s-line", "arrow") : "<span></span>") + "</button>";
    }).join("");
  }
  function buildCtx(title, items, isStatic) {
    var m = document.createElement("div");
    m.className = "ctx" + (isStatic ? " static" : "");
    m.setAttribute("role", "menu");
    m.innerHTML = (title ? '<div class="ctx-title">' + title + "</div>" : "") + ctxItemsHtml(items);
    m._items = items;
    return m;
  }
  function closeCtx() {
    if (!ctxOpen) return;
    var back = ctxOpen._opener;
    ctxOpen._subs.forEach(function (x) { x.remove(); });
    ctxOpen.remove(); ctxOpen = null;
    if (back && back.focus) back.focus();
  }
  function placeMenu(m, x, y) {
    var w = m.offsetWidth, h = m.offsetHeight, vw = innerWidth, vh = innerHeight;
    m.style.left = Math.max(8, Math.min(x, vw - w - 8)) + "px";
    m.style.top = Math.max(8, y + h > vh - 8 ? y - h : y) + "px";
  }
  function focusables(m) { return Array.prototype.slice.call(m.querySelectorAll(".ctx-item:not(:disabled)")); }
  function openCtx(title, items, x, y, opener) {
    closeCtx();
    var m = buildCtx(title, items);
    m._opener = opener; m._subs = [];
    document.body.appendChild(m);
    placeMenu(m, x, y);
    ctxOpen = m;
    wireCtx(m, null);
    var f = focusables(m)[0]; if (f) f.focus();
  }
  function wireCtx(m, parentBtn) {
    function openSub(btn) {
      var it = m._items[+btn.dataset.i];
      if (!it || !it.sub || btn.disabled) return null;
      ctxOpen._subs.filter(function (x) { return x._level > (m._level || 0); }).forEach(function (x) { x.remove(); });
      ctxOpen._subs = ctxOpen._subs.filter(function (x) { return x.isConnected; });
      m.querySelectorAll(".ctx-item.open").forEach(function (x) { x.classList.remove("open"); x.setAttribute("aria-expanded", "false"); });
      var sm = buildCtx("", it.sub);
      sm._level = (m._level || 0) + 1;
      document.body.appendChild(sm);
      var r = btn.getBoundingClientRect();
      var x = r.right + 2; if (x + sm.offsetWidth > innerWidth - 8) x = r.left - sm.offsetWidth - 2;
      placeMenu(sm, x, r.top - 5);
      btn.classList.add("open"); btn.setAttribute("aria-expanded", "true");
      ctxOpen._subs.push(sm);
      wireCtx(sm, btn);
      return sm;
    }
    m.addEventListener("mouseover", function (e) {
      var btn = e.target.closest(".ctx-item"); if (!btn) return;
      if (m._items[+btn.dataset.i] && m._items[+btn.dataset.i].sub) openSub(btn);
      else { ctxOpen._subs.filter(function (x) { return x._level > (m._level || 0); }).forEach(function (x) { x.remove(); }); m.querySelectorAll(".ctx-item.open").forEach(function (x) { x.classList.remove("open"); }); }
    });
    m.addEventListener("click", function (e) {
      var btn = e.target.closest(".ctx-item"); if (!btn || btn.disabled) return;
      var it = m._items[+btn.dataset.i];
      if (it.sub) { var sm = openSub(btn); if (sm) { var f = focusables(sm)[0]; if (f) f.focus(); } return; }
      closeCtx();
      showToast({ type: it.danger ? "warning" : "info", title: "「" + it.label + "」を選びました", msg: "見本のため実行はされません。" });
    });
    m.addEventListener("keydown", function (e) {
      var list = focusables(m), i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { list[(i + 1) % list.length].focus(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { list[(i - 1 + list.length) % list.length].focus(); e.preventDefault(); }
      else if (e.key === "Home") { list[0].focus(); e.preventDefault(); }
      else if (e.key === "End") { list[list.length - 1].focus(); e.preventDefault(); }
      else if (e.key === "ArrowRight") { var b = document.activeElement; var sm = b && b.closest(".ctx-item") ? openSub(b) : null; if (sm) { focusables(sm)[0].focus(); } e.preventDefault(); }
      else if (e.key === "ArrowLeft" && parentBtn) { m.remove(); parentBtn.classList.remove("open"); parentBtn.setAttribute("aria-expanded", "false"); parentBtn.focus(); e.preventDefault(); }
      else if (e.key === "Escape") { e.stopPropagation(); closeCtx(); e.preventDefault(); }
      else if (e.key === "Tab") { closeCtx(); }
    });
  }
  document.addEventListener("mousedown", function (e) { if (ctxOpen && !e.target.closest(".ctx")) closeCtx(); });
  window.addEventListener("resize", closeCtx);
  window.addEventListener("scroll", function () { if (ctxOpen) closeCtx(); }, true);

  /* 受注一覧の行のメニュー */
  function orderMenu(tr) {
    var no = tr.querySelector(".doclink").textContent, cust = tr.children[4].textContent;
    var title = "<b>" + no + "</b>" + cust;
    var printSub = [
      { icon: "printer-fill", label: "注文請書" },
      { icon: "printer-fill", label: "出荷指示書" },
      { icon: "printer-fill", label: "宛名ラベル" }
    ];
    var items = [
      { icon: "clipboard-fill", label: "開く", key: "Enter" },
      { icon: "hand-coin-fill", label: "売上を計上" },
      no === "O-0101" ? { icon: "shopping-cart-2-fill", label: "発注を作成", disabled: true, why: "この受注の明細はすべて発注済みです" } : { icon: "shopping-cart-2-fill", label: "発注を作成" },
      { icon: "printer-fill", label: "印刷", sub: printSub },
      { icon: "file-copy-fill", label: "伝票を複製", key: "Ctrl+D" },
      "-",
      { icon: "external-link-line", label: "新しいタブで開く" },
      { icon: "hashtag", label: "伝票番号をコピー", key: "Ctrl+C" },
      { icon: "table-line", label: "行をコピー（表形式）" },
      { icon: "links-line", label: "リンクをコピー" },
      "-",
      { icon: "delete-bin-fill", label: "削除", key: "Del", danger: true }
    ];
    return { title: title, items: items };
  }
  function bulkMenu(n) {
    return {
      title: "<b>" + n + " 件</b>を選択中",
      items: [
        { icon: "printer-fill", label: "注文請書をまとめて印刷" },
        { icon: "hand-coin-fill", label: "売上をまとめて計上" },
        "-",
        { icon: "table-line", label: "選んだ行をコピー", key: "Ctrl+C" },
        { icon: "download-2-fill", label: "選んだ行を CSV 出力" },
        "-",
        { icon: "close-line", label: "選択を解除", key: "Esc" }
      ]
    };
  }
  function lineMenu() {
    return {
      title: "",
      items: [
        { icon: "file-copy-fill", label: "行を複製", key: "Ctrl+D" },
        { icon: "add-line", label: "上に行を挿入" },
        { icon: "archive-2-fill", label: "在庫を見る" },
        "-",
        { icon: "table-line", label: "行をコピー", key: "Ctrl+C" },
        "-",
        { icon: "delete-bin-fill", label: "行を削除", key: "Ctrl+Del", danger: true }
      ]
    };
  }
  function menuFor(tr) {
    if (tr.closest("#lines")) return lineMenu();
    var checked = Array.prototype.slice.call(document.querySelectorAll("#order-grid tbody input[type=checkbox]:checked"));
    var mine = tr.querySelector("input[type=checkbox]");
    if (checked.length >= 2 && mine && mine.checked) return bulkMenu(checked.length);
    return orderMenu(tr);
  }
  /* 右クリック: 一覧・明細の行だけ。入力欄の中と Shift＋右クリックはブラウザ標準のメニュー */
  document.addEventListener("contextmenu", function (e) {
    var tr = e.target.closest("#order-grid tbody tr:not(.group), #lines tbody tr");
    if (!tr || e.shiftKey || e.target.closest("input:not([type=checkbox]), textarea")) return;
    e.preventDefault();
    var m = menuFor(tr);
    openCtx(m.title, m.items, e.clientX, e.clientY, tr.querySelector(".doclink, .menu-btn"));
  });
  /* ⋯ ボタン: 同じメニューをボタンの下に右寄せで出す */
  document.querySelectorAll(".menu-btn").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var tr = b.closest("tr");
      if (!tr) { showToast({ type: "info", title: "行のメニューの見本です", msg: "一覧の行で右クリックしても同じメニューが開きます。" }); return; }
      var r = b.getBoundingClientRect(), m = menuFor(tr);
      openCtx(m.title, m.items, r.right - 264, r.bottom + 4, b);
    });
  });
  /* キーボード: 行の中で Shift＋F10 またはメニューキー */
  document.addEventListener("keydown", function (e) {
    if (!(e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey))) return;
    var tr = document.activeElement && document.activeElement.closest && document.activeElement.closest("#order-grid tbody tr:not(.group), #lines tbody tr");
    if (!tr) return;
    e.preventDefault();
    var r = tr.getBoundingClientRect(), m = menuFor(tr);
    openCtx(m.title, m.items, r.left + 120, r.bottom, document.activeElement);
  });
  /* 仕様書の中に置く見本（固定表示） */
  (function () {
    var box = document.getElementById("ctx-demo");
    var single = orderMenu(document.querySelector("#order-grid tbody tr:not(.group)"));
    var f1 = document.createElement("figure");
    f1.innerHTML = "<figcaption><b>1 行</b>受注 O-0101 を右クリック</figcaption>";
    var m1 = buildCtx(single.title, single.items, true);
    m1.querySelector('[data-i="1"]').classList.add("open");
    f1.appendChild(m1);
    var f2 = document.createElement("figure");
    f2.innerHTML = "<figcaption><b>複数行</b>3 行を選んで右クリック</figcaption>";
    var bm = bulkMenu(3);
    f2.appendChild(buildCtx(bm.title, bm.items, true));
    box.appendChild(f1); box.appendChild(f2);
  })();

  /* ---------- 明細: コード入力の候補 ---------- */
  var products = [
    { code: "P003", name: "27インチモニター", unit: "台", price: 42000, avail: 6, last: "¥42,000（10/30）", fav: true },
    { code: "P007", name: "USB-C ドッキングステーション", unit: "個", price: 18000, avail: 21, last: "¥17,500（11/12）", fav: true },
    { code: "P001", name: "ノートPC スタンダードモデル", unit: "台", price: 128000, avail: 12 },
    { code: "P002", name: "ワイヤレスマウス", unit: "個", price: 3500, avail: 48 },
    { code: "P004", name: "年間保守サポート", unit: "式", price: 60000, avail: null },
    { code: "P005", name: "初期セットアップ作業", unit: "式", price: 25000, avail: null },
    { code: "P006", name: "デスクトップPC 高性能モデル", unit: "台", price: 98000, avail: 3 },
    { code: "P008", name: "オンサイト作業", unit: "式", price: 35000, avail: null }
  ];
  var input = document.getElementById("code-input");
  var list = document.getElementById("combo-list");
  var matches = [], active = 0;
  function yen(n) { return "¥" + Math.round(n).toLocaleString("ja-JP"); }
  function num(s) { var v = parseFloat(String(s).replace(/[^\d.]/g, "")); return isNaN(v) ? 0 : v; }

  function renderList() {
    var q = input.value.trim().toUpperCase();
    matches = products.filter(function (p) { return !q || p.code.indexOf(q) === 0 || p.name.toUpperCase().indexOf(q) >= 0; });
    if (!matches.length) { list.innerHTML = '<li aria-disabled="true"><span></span><span>該当する商品がありません。F4 で詳しく検索できます。</span><span></span></li>'; list.hidden = false; input.setAttribute("aria-expanded", "true"); return; }
    active = Math.min(active, matches.length - 1);
    var favs = matches.filter(function (p) { return p.fav; });
    var others = matches.filter(function (p) { return !p.fav; });
    var html = "", idx = 0;
    function item(p) {
      var i = idx++;
      var sub = p.avail === null ? "在庫管理なし" : "引当可能 " + p.avail;
      return '<li role="option" id="opt-' + i + '" data-i="' + i + '" aria-selected="' + (i === active) + '"><code>' + p.code + '</code><span>' + p.name + (p.last ? '<br><small>前回 ' + p.last + '</small>' : '') + '</span><small>' + yen(p.price) + '<br>' + sub + '</small></li>';
    }
    if (favs.length) { html += '<li class="grp" role="presentation">この得意先がよく買う商品</li>'; favs.forEach(function (p) { html += item(p); }); }
    if (others.length) { html += '<li class="grp" role="presentation">すべての商品</li>'; others.forEach(function (p) { html += item(p); }); }
    matches = favs.concat(others);
    list.innerHTML = html;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-activedescendant", "opt-" + active);
  }
  function closeList() { list.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); }
  function choose(p) {
    input.value = p.code;
    document.getElementById("new-name").textContent = p.name;
    document.getElementById("new-unit").textContent = p.unit;
    document.getElementById("new-price").value = p.price.toLocaleString("ja-JP");
    document.getElementById("new-qty").value = "1";
    document.getElementById("new-sub").dataset.base = p.last ? "前回単価 " + p.last : "";
    var st = document.getElementById("new-stock");
    st.innerHTML = p.avail === null ? '<span class="sample-tag">—</span>' : '<span class="stock-cell"><button class="stock-btn" type="button">' + p.avail + '</button></span>';
    st.dataset.avail = p.avail === null ? "" : p.avail;
    closeList();
    recalc();
    document.getElementById("new-qty").focus();
    document.getElementById("new-qty").select();
  }
  input.addEventListener("input", function () { active = 0; renderList(); });
  input.addEventListener("focus", renderList);
  input.addEventListener("keydown", function (e) {
    if (list.hidden && (e.key === "ArrowDown" || e.key === "Enter")) { renderList(); }
    if (e.key === "ArrowDown") { active = Math.min(active + 1, matches.length - 1); renderList(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { active = Math.max(active - 1, 0); renderList(); e.preventDefault(); }
    else if (e.key === "Enter") { if (matches[active]) choose(matches[active]); e.preventDefault(); }
    else if (e.key === "Escape") { closeList(); }
  });
  list.addEventListener("mousedown", function (e) {
    var li = e.target.closest("li[data-i]");
    if (li) { e.preventDefault(); choose(matches[Number(li.dataset.i)]); }
  });
  input.addEventListener("blur", function () { setTimeout(closeList, 120); });

  function recalc() {
    var sub = 0;
    document.querySelectorAll("#lines tbody tr").forEach(function (tr) {
      var q = tr.querySelector(".qty"), p = tr.querySelector(".price"), a = tr.querySelector(".amt");
      if (!q || !p || !a) return;
      var amount = num(q.value) * num(p.value);
      a.textContent = amount ? yen(amount) : "—";
      sub += amount;
      var st = tr.querySelector("#new-stock");
      if (st && st.dataset.avail !== undefined && st.dataset.avail !== "") {
        var short = num(q.value) > Number(st.dataset.avail);
        tr.classList.toggle("short", short);
        var b = st.querySelector(".stock-btn");
        if (b) { b.classList.toggle("warn", short); b.textContent = short ? st.dataset.avail + " 不足" : st.dataset.avail; }
        /* 注記は 2 段目の決まった場所に出す（行の高さは変わらない） */
        var subEl = document.getElementById("new-sub");
        var msg = short ? "在庫が " + (num(q.value) - Number(st.dataset.avail)) + " 足りません" : (subEl.dataset.base || "");
        subEl.textContent = msg; subEl.title = msg;
      }
    });
    var tax = Math.floor(sub * 0.1);
    document.getElementById("t-sub").textContent = yen(sub);
    document.getElementById("t-tax").textContent = yen(tax);
    document.getElementById("t-total").textContent = yen(sub + tax);
  }
  document.querySelectorAll("#lines .qty, #lines .price").forEach(function (el) { el.addEventListener("input", recalc); });
  document.querySelectorAll("#lines .qty, #lines .price, #lines .input.code").forEach(function (el) {
    el.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || el === input) return;
      var fields = Array.prototype.slice.call(document.querySelectorAll("#lines input"));
      var n = fields[fields.indexOf(el) + 1];
      if (n) { n.focus(); if (n.select) n.select(); }
      e.preventDefault();
    });
  });

  /* 在庫ボタン → ポップオーバーへ移動 */
  document.getElementById("lines").addEventListener("click", function (e) {
    if (e.target.closest(".stock-btn")) {
      var pop = document.getElementById("stock-pop");
      pop.scrollIntoView({ behavior: "smooth", block: "center" });
      pop.style.outline = "2px solid var(--color-focus)";
      setTimeout(function () { pop.style.outline = ""; }, 1400);
    }
  });

  /* ================= モーダル ================= */
  var TODAY = "2026-11-30";
  var HOLIDAYS = { "2026-10-12": "スポーツの日", "2026-11-03": "文化の日", "2026-11-23": "勤労感謝の日", "2027-01-01": "元日", "2027-01-11": "成人の日" };
  var WD = ["日", "月", "火", "水", "木", "金", "土"];
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function iso(y, m, d) { var t = new Date(y, m - 1, d); return t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate()); }
  function parts(s) { return { y: +s.slice(0, 4), m: +s.slice(5, 7), d: +s.slice(8, 10) }; }
  function addDays(s, n) { var p = parts(s); return iso(p.y, p.m, p.d + n); }
  function wday(s) { var p = parts(s); return new Date(p.y, p.m - 1, p.d).getDay(); }
  function fmtDate(s) { return s ? s.replace(/-/g, "/") + "（" + WD[wday(s)] + "）" : "未選択"; }
  function lastDay(y, m) { return new Date(y, m, 0).getDate(); }
  function eraText(y) { return y >= 2019 ? "令和" + (y === 2019 ? "元" : y - 2018) + "年" : ""; }

  /* カレンダー（単日・期間） */
  function createCalendar(o) {
    var mode = o.mode || "single";
    var value = o.value || "", from = o.from || "", to = o.to || "", min = o.min || "";
    var focusDate = value || from || TODAY;
    var view = parts(focusDate);
    var picking = "from";
    var uid = "cal" + Math.random().toString(36).slice(2, 8);
    var el = document.createElement("div");
    el.className = "modal " + (mode === "range" ? "w-range" : "w-calendar");
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-labelledby", uid + "-t");
    var presets = [["今日", TODAY, TODAY], ["昨日", addDays(TODAY, -1), addDays(TODAY, -1)], ["今週", addDays(TODAY, -wday(TODAY)), addDays(TODAY, 6 - wday(TODAY))], ["今月", "2026-11-01", "2026-11-30"], ["先月", "2026-10-01", "2026-10-31"], ["過去 30 日", addDays(TODAY, -29), TODAY], ["今年度", "2026-04-01", "2027-03-31"]];
    var yearOpts = "", monthOpts = "";
    for (var yy = 2024; yy <= 2028; yy++) yearOpts += '<option value="' + yy + '">' + yy + "年</option>";
    for (var mm = 1; mm <= 12; mm++) monthOpts += '<option value="' + mm + '">' + mm + "月</option>";
    var cal =
      '<div class="cal-bar">' +
      '<button type="button" class="icon-btn" data-step="-12" aria-label="前の年"><svg class="ic sm" aria-hidden="true"><use href="#ri-arrow-left-double-line"></use></svg></button>' +
      '<button type="button" class="icon-btn" data-step="-1" aria-label="前の月"><svg class="ic sm" aria-hidden="true"><use href="#ri-arrow-left-s-line"></use></svg></button>' +
      '<select class="select" data-sel="y" aria-label="年">' + yearOpts + "</select>" +
      '<select class="select" data-sel="m" aria-label="月">' + monthOpts + "</select>" +
      '<button type="button" class="icon-btn" data-step="1" aria-label="次の月"><svg class="ic sm" aria-hidden="true"><use href="#ri-arrow-right-s-line"></use></svg></button>' +
      '<button type="button" class="icon-btn" data-step="12" aria-label="次の年"><svg class="ic sm" aria-hidden="true"><use href="#ri-arrow-right-double-line"></use></svg></button>' +
      '<span class="sp"></span><button type="button" class="btn sm" data-today>今日</button></div>' +
      '<div class="cal-grid" role="grid" aria-label="' + o.title + 'のカレンダー"></div>' +
      '<div class="cal-legend"><span><i style="box-shadow:inset 0 0 0 1.5px var(--color-primary)"></i>今日</span><span><i style="background:var(--color-primary)"></i>選択中</span>' + (mode === "range" ? '<span><i style="background:var(--color-primary-soft)"></i>期間</span>' : "") + '<span style="color:var(--status-danger)">日・祝</span><span style="color:var(--status-info)">土</span></div>';
    el.innerHTML =
      '<div class="modal-head"><h4 id="' + uid + '-t">' + ic(mode === "range" ? "calendar-2-fill" : "calendar-fill") + "<span>" + o.title + '</span><span class="era"></span></h4><button type="button" class="icon-btn" data-close aria-label="閉じる"><svg class="ic" aria-hidden="true"><use href="#ri-close-line"></use></svg></button></div>' +
      '<div class="modal-body">' +
      (mode === "range"
        ? '<div class="range-wrap"><div class="presets" role="group" aria-label="よく使う期間">' + presets.map(function (p, i) { return '<button type="button" data-preset="' + i + '" aria-pressed="false">' + p[0] + "</button>"; }).join("") + '</div><div><div class="range-values"><input class="input" data-k="from" readonly aria-label="開始日"><span aria-hidden="true">〜</span><input class="input" data-k="to" readonly aria-label="終了日"></div>' + cal + "</div></div>"
        : cal) +
      (min ? '<p class="cal-min">' + fmtDate(min) + ' 以降の日付を選べます</p>' : '') +
      '<p class="keys"><span><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> 移動</span><span><kbd>PgUp</kbd><kbd>PgDn</kbd> 月</span><span><kbd>Shift</kbd>+<kbd>PgUp</kbd> 年</span><span><kbd>Enter</kbd> 決定</span><span><kbd>Esc</kbd> 閉じる</span></p></div>' +
      '<div class="modal-foot"><span class="status" aria-live="polite"></span><button type="button" class="btn" data-close>やめる</button><button type="button" class="btn primary" data-done>決定</button></div>';
    var grid = el.querySelector(".cal-grid");

    function render(keepFocus) {
      el.querySelector(".era").textContent = view.y + "年" + view.m + "月（" + eraText(view.y) + "）";
      el.querySelector('[data-sel="y"]').value = view.y;
      el.querySelector('[data-sel="m"]').value = view.m;
      var first = iso(view.y, view.m, 1);
      var start = addDays(first, -wday(first));
      var html = WD.map(function (w, i) { return '<div class="wd' + (i === 0 ? " sun" : i === 6 ? " sat" : "") + '" role="columnheader">' + w + "</div>"; }).join("");
      for (var i = 0; i < 42; i++) {
        var d = addDays(start, i), p = parts(d), w = i % 7, cls = ["day"];
        var label = HOLIDAYS[d] || (p.d === lastDay(p.y, p.m) ? "締日" : "");
        if (p.m !== view.m) cls.push("out");
        if (HOLIDAYS[d]) cls.push("hol"); else if (w === 0) cls.push("sun"); else if (w === 6) cls.push("sat");
        if (d === TODAY) cls.push("today");
        var selected = mode === "range" ? (d === from || d === to) : d === value;
        if (mode === "range" && from && to && d > from && d < to) cls.push("in-range");
        if (selected) cls.push(mode === "range" ? "edge" : "sel");
        var dis = min && d < min;
        html += '<button type="button" role="gridcell" class="' + cls.join(" ") + '" data-date="' + d + '" tabindex="' + (d === focusDate ? 0 : -1) + '" aria-selected="' + selected + '"' + (dis ? " disabled" : "") + ' aria-label="' + p.m + "月" + p.d + "日（" + WD[w] + "）" + (label ? " " + label : "") + '"' + (label ? ' title="' + label + '"' : "") + '>' + p.d + (label ? "<small>" + (label.length > 4 ? label.slice(0, 4) : label) + "</small>" : "") + "</button>";
      }
      grid.innerHTML = html;
      var status = el.querySelector(".status");
      if (mode === "range") {
        status.textContent = fmtDate(from) + " 〜 " + fmtDate(to);
        el.querySelector('[data-k="from"]').value = from ? fmtDate(from) : "";
        el.querySelector('[data-k="to"]').value = to ? fmtDate(to) : "";
        el.querySelector('[data-k="from"]').classList.toggle("active", picking === "from");
        el.querySelector('[data-k="to"]').classList.toggle("active", picking === "to");
        var hit = false;
        el.querySelectorAll("[data-preset]").forEach(function (b) { var p = presets[+b.dataset.preset]; var on = !hit && p[1] === from && p[2] === to; if (on) hit = true; b.setAttribute("aria-pressed", String(on)); });
      } else {
        status.textContent = value ? "選択中 " + parts(value).m + "/" + parts(value).d + "（" + WD[wday(value)] + "）" : "未選択";
      }
      if (keepFocus) { var f = grid.querySelector('[data-date="' + focusDate + '"]'); if (f) f.focus(); }
    }
    function go(d, keepFocus) { focusDate = d; var p = parts(d); if (p.y !== view.y || p.m !== view.m) view = { y: p.y, m: p.m }; render(keepFocus); }
    function pick(d) {
      if (min && d < min) return;
      focusDate = d;
      if (mode === "range") {
        if (picking === "from" || (from && d < from)) { from = d; to = ""; picking = "to"; }
        else { to = d; picking = "from"; }
        render(true);
      } else {
        value = d; render(true);
        if (o.onDone) o.onDone(value);
      }
    }
    el.addEventListener("click", function (e) {
      var t = e.target.closest("button,select");
      if (!t || !el.contains(t)) return;
      if (t.dataset.date) pick(t.dataset.date);
      else if (t.dataset.step) { var n = +t.dataset.step; var p = parts(focusDate); go(iso(p.y, p.m + n, Math.min(p.d, lastDay(p.y, p.m + n))), false); }
      else if (t.hasAttribute("data-today")) go(TODAY, true);
      else if (t.dataset.preset) { var pr = presets[+t.dataset.preset]; from = pr[1]; to = pr[2]; picking = "from"; go(pr[1], false); }
      else if (t.hasAttribute("data-done")) { if (o.onDone) o.onDone(mode === "range" ? { from: from, to: to } : value); }
      else if (t.hasAttribute("data-close")) { if (o.onCancel) o.onCancel(); }
    });
    el.addEventListener("change", function (e) {
      var s = e.target.closest("select"); if (!s) return;
      var y = +el.querySelector('[data-sel="y"]').value, m = +el.querySelector('[data-sel="m"]').value;
      view = { y: y, m: m }; focusDate = iso(y, m, Math.min(parts(focusDate).d, lastDay(y, m))); render(false);
    });
    grid.addEventListener("keydown", function (e) {
      var p = parts(focusDate), k = e.key, n = null;
      if (k === "ArrowLeft") n = addDays(focusDate, -1);
      else if (k === "ArrowRight") n = addDays(focusDate, 1);
      else if (k === "ArrowUp") n = addDays(focusDate, -7);
      else if (k === "ArrowDown") n = addDays(focusDate, 7);
      else if (k === "PageUp" || k === "PageDown") { var s = (k === "PageUp" ? -1 : 1) * (e.shiftKey ? 12 : 1); n = iso(p.y, p.m + s, Math.min(p.d, lastDay(p.y, p.m + s))); }
      else if (k === "Home") n = addDays(focusDate, -wday(focusDate));
      else if (k === "End") n = addDays(focusDate, 6 - wday(focusDate));
      else if (k === "Enter" || k === " ") { pick(focusDate); e.preventDefault(); return; }
      if (n) { go(n, true); e.preventDefault(); }
    });
    render(false);
    el.focusFirst = function () { var f = grid.querySelector('[tabindex="0"]'); if (f) f.focus(); };
    return el;
  }

  /* 得意先の検索（五十音表つき） */
  /* [コード, 名称, フリガナ（法人格を除いた読み）, 締日, 電話, 取引中] */
  var CUSTOMERS = [
    ["C001", "株式会社サンプル商事", "サンプルショウジ", "末日", "03-1234-5678", true],
    ["C002", "株式会社ブルースカイ", "ブルースカイ", "20日", "06-2345-6789", true],
    ["C003", "有限会社みどり商店", "ミドリショウテン", "末日", "045-345-6789", true],
    ["C004", "テスト工業株式会社", "テストコウギョウ", "15日", "052-456-7890", true],
    ["C005", "シンプル株式会社", "シンプル", "末日", "092-567-8901", true],
    ["C006", "株式会社オールド商会", "オールドショウカイ", "末日", "011-678-9012", false],
    ["C007", "株式会社青葉製作所", "アオバセイサクショ", "末日", "022-111-2233", true],
    ["C008", "株式会社岩田電機", "イワタデンキ", "20日", "048-222-3344", true],
    ["C009", "株式会社加藤商店", "カトウショウテン", "末日", "03-3333-4455", true],
    ["C010", "株式会社ガイア物産", "ガイアブッサン", "15日", "03-4444-5566", true],
    ["C011", "北村工業株式会社", "キタムラコウギョウ", "末日", "076-555-6677", true],
    ["C012", "株式会社佐々木建材", "ササキケンザイ", "20日", "019-666-7788", true],
    ["C013", "株式会社高橋製作所", "タカハシセイサクショ", "末日", "0263-77-8899", true],
    ["C014", "中央物流株式会社", "チュウオウブツリュウ", "末日", "03-8888-9900", true],
    ["C015", "株式会社中村商会", "ナカムラショウカイ", "15日", "06-9999-0011", true],
    ["C016", "株式会社橋本電設", "ハシモトデンセツ", "末日", "082-123-4567", true],
    ["C017", "株式会社松本精機", "マツモトセイキ", "20日", "0256-23-4567", true],
    ["C018", "株式会社山田工務店", "ヤマダコウムテン", "末日", "055-234-5678", true],
    ["C019", "株式会社吉田商店", "ヨシダショウテン", "末日", "027-345-6789", true],
    ["C020", "株式会社ライト商事", "ライトショウジ", "15日", "03-5678-1234", true],
    ["C021", "株式会社ワタナベ", "ワタナベ", "末日", "025-456-7890", true],
    ["C022", "ABCトレーディング株式会社", "エービーシートレーディング", "末日", "03-6789-0123", true]
  ];
  /* 五十音表: 列 = 行（あ〜わ）、段 = あいうえお。空欄は "" */
  var KANA_ROWS = [
    ["あ", ["あ", "い", "う", "え", "お"]], ["か", ["か", "き", "く", "け", "こ"]], ["さ", ["さ", "し", "す", "せ", "そ"]],
    ["た", ["た", "ち", "つ", "て", "と"]], ["な", ["な", "に", "ぬ", "ね", "の"]], ["は", ["は", "ひ", "ふ", "へ", "ほ"]],
    ["ま", ["ま", "み", "む", "め", "も"]], ["や", ["や", "", "ゆ", "", "よ"]], ["ら", ["ら", "り", "る", "れ", "ろ"]],
    ["わ", ["わ", "", "", "", "を"]]
  ];
  /* 読みの正規化: カタカナ・半角・濁点/半濁点 → ひらがなの清音 */
  function normalizeKana(v) {
    var hira = String(v || "").normalize("NFKC").replace(/[ァ-ヶ]/g, function (ch) { return String.fromCharCode(ch.charCodeAt(0) - 0x60); });
    return hira.normalize("NFD").replace(/[゙゚]/g, "").normalize("NFC")
      .replace(/[ぁぃぅぇぉ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 1); })
      .replace(/[ゃゅょ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 1); }).replace(/っ/g, "つ").replace(/ゔ/g, "う");
  }
  function initialOf(kana) { return normalizeKana(kana).charAt(0); }
  function rowOf(ch) {
    if (!ch) return "";
    for (var i = 0; i < KANA_ROWS.length; i++) if (KANA_ROWS[i][1].indexOf(ch) >= 0) return KANA_ROWS[i][0];
    return ch === "ん" ? "わ" : "他";
  }

  function createPicker(o) {
    var el = document.createElement("div");
    var uid = "pk" + Math.random().toString(36).slice(2, 8);
    el.className = "modal w-picker";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-labelledby", uid + "-t");
    /* 五十音表（12 列 × 6 段）。縦書きの五十音表と同じく右から あ行 → わ行 と並べる。
       左端 = 「他」、右端 = 「すべて」（読み始めの位置）。data-c は画面上の列番号（矢印キーの移動に使う） */
    var cols = KANA_ROWS.slice().reverse();   /* わ, ら, …, あ */
    var grid = '<button type="button" class="head" data-r="0" data-c="0" data-kind="row" data-val="他">他</button>';
    cols.forEach(function (r, i) { grid += '<button type="button" class="head" data-r="0" data-c="' + (i + 1) + '" data-kind="row" data-val="' + r[0] + '">' + r[0] + "行</button>"; });
    grid += '<button type="button" class="head all" data-r="0" data-c="11" data-kind="all">すべて</button>';
    for (var dan = 0; dan < 5; dan++) {
      grid += '<span class="blank"></span>';
      cols.forEach(function (r, i) {
        var ch = r[1][dan];
        grid += ch ? '<button type="button" class="char" data-r="' + (dan + 1) + '" data-c="' + (i + 1) + '" data-kind="char" data-val="' + ch + '">' + ch + "</button>" : '<span class="blank"></span>';
      });
      grid += '<span class="blank"></span>';
    }
    el.innerHTML =
      '<div class="modal-head"><h4 id="' + uid + '-t"><svg class="ic" aria-hidden="true"><use href="#ri-search-line"></use></svg>得意先を検索</h4><button type="button" class="icon-btn" data-close aria-label="閉じる"><svg class="ic" aria-hidden="true"><use href="#ri-close-line"></use></svg></button></div>' +
      '<div class="modal-body picker-body">' +
      '<div class="picker-search"><div class="search" style="max-width:none"><svg class="ic sm" aria-hidden="true"><use href="#ri-search-line"></use></svg><input class="input" type="search" data-q placeholder="コード・名称・フリガナ・電話番号" aria-label="得意先を検索" autocomplete="off"></div>' +
      '<label class="row" style="gap:4px;font-size:var(--fs-label);color:var(--color-text-muted)"><input type="checkbox" data-stopped>取引停止も表示</label>' +
      '<button type="button" class="btn sm ghost" data-kana-toggle aria-expanded="true">五十音表を閉じる</button></div>' +
      '<div class="kana-panel"><div class="kana-grid" role="group" aria-label="読みの頭文字で絞り込む">' + grid + "</div></div>" +
      '<div class="picker-results"><table class="picker-table bset-partner" role="listbox" aria-label="検索結果"><colgroup><col style="width:72px"><col><col style="width:200px"><col style="width:64px"><col style="width:104px"></colgroup><thead><tr><th>コード</th><th>得意先名</th><th>フリガナ</th><th>締日</th><th>状態</th></tr></thead><tbody></tbody></table></div>' +
      "</div>" +
      '<div class="modal-foot"><span class="status"></span><button type="button" class="btn" data-close>やめる</button><button type="button" class="btn primary" data-done>選ぶ</button></div>';
    var q = el.querySelector("[data-q]"), tbody = el.querySelector("tbody"), rows = [], sel = 0;
    var kana = { kind: "all", val: "" };   /* 読みの絞り込み: all / row（行）/ char（頭文字） */
    var focusPos = { r: 0, c: 0 };
    function hl(text, query) { if (!query) return text; var i = text.toUpperCase().indexOf(query.toUpperCase()); return i < 0 ? text : text.slice(0, i) + "<mark>" + text.slice(i, i + query.length) + "</mark>" + text.slice(i + query.length); }
    function kanaMatch(c) {
      var ch = initialOf(c[2]);
      if (kana.kind === "char") return ch === kana.val;
      if (kana.kind === "row") return rowOf(ch) === kana.val;
      return true;
    }
    function kanaLabel() { return kana.kind === "char" ? "「" + kana.val + "」で始まる" : kana.kind === "row" ? (kana.val === "他" ? "五十音以外" : kana.val + "行") : ""; }
    function render() {
      var s = q.value.trim(), sNorm = normalizeKana(s), showStopped = el.querySelector("[data-stopped]").checked;
      /* キーワードと取引停止で絞った母集団（五十音表の件数はこれで数える） */
      var base = CUSTOMERS.filter(function (c) {
        return (showStopped || c[5]) && (!s || c[0].indexOf(s.toUpperCase()) === 0 || c[1].indexOf(s) >= 0 || (sNorm && normalizeKana(c[2]).indexOf(sNorm) >= 0) || c[4].indexOf(s) >= 0);
      });
      rows = base.filter(kanaMatch);
      if (kana.kind !== "all") rows.sort(function (a, b) { return normalizeKana(a[2]) < normalizeKana(b[2]) ? -1 : 1; });
      sel = Math.max(0, Math.min(sel, rows.length - 1));
      /* 五十音表: 件数・押せるか・押されているか */
      var byChar = {}, byRow = {};
      base.forEach(function (c) { var ch = initialOf(c[2]); byChar[ch] = (byChar[ch] || 0) + 1; var r = rowOf(ch); byRow[r] = (byRow[r] || 0) + 1; });
      el.querySelectorAll(".kana-grid button").forEach(function (b) {
        var k = b.dataset.kind, v = b.dataset.val, n = k === "all" ? base.length : k === "row" ? (byRow[v] || 0) : (byChar[v] || 0);
        var on = k === kana.kind && (k === "all" || v === kana.val);
        b.setAttribute("aria-pressed", String(on));
        b.disabled = n === 0 && !on;
        b.title = (k === "all" ? "すべて" : k === "row" ? (v === "他" ? "五十音以外" : v + "行") : "「" + v + "」で始まる") + " " + n + " 件";
        b.classList.toggle("col-on", k === "row" && kana.kind === "char" && rowOf(kana.val) === v);
      });
      var mark1 = kana.kind === "char";
      tbody.innerHTML = rows.length ? rows.map(function (c, i) {
        var kanaCell = mark1 ? '<b class="initial">' + c[2].charAt(0) + "</b>" + c[2].slice(1) : hl(c[2], s);
        return '<tr role="option" data-i="' + i + '" aria-selected="' + (i === sel) + '"' + (c[5] ? "" : ' class="stopped"') + '><td style="font-family:var(--font-mono);font-size:var(--fs-label)">' + hl(c[0], s) + '</td><td title="' + c[1] + '">' + hl(c[1], s) + '</td><td class="kana-col" title="' + c[2] + '">' + kanaCell + "</td><td>" + c[3] + "</td><td>" + (c[5] ? '<span class="badge success">取引中</span>' : '<span class="badge neutral">取引停止</span>') + "</td></tr>";
      }).join("") : '<tr><td colspan="5" style="height:120px;text-align:center;color:var(--color-text-muted)">' + (kanaLabel() ? kanaLabel() + "得意先は" + (s ? "「" + s + "」を含むものに" : "") + "ありません。" : "「" + s + "」に一致する得意先はありません。") + "</td></tr>";
      var total = CUSTOMERS.filter(function (c) { return showStopped || c[5]; }).length;
      el.querySelector(".status").textContent = (kanaLabel() ? "読み: " + kanaLabel() + " ・ " : "") + total + " 件中 " + rows.length + " 件" + (rows[sel] ? " ・ " + rows[sel][1] + " を選択中" : "");
      el.querySelector("[data-done]").disabled = !rows.length;
      var act = tbody.querySelector('tr[aria-selected="true"]'); if (act) keepInView(act);
    }
    function done() { if (rows[sel] && o.onDone) o.onDone(rows[sel]); }
    function setKana(b) {
      var k = b.dataset.kind, v = b.dataset.val || "";
      /* 押されているものをもう一度押すと解除 */
      kana = (k === kana.kind && v === kana.val && k !== "all") ? { kind: "all", val: "" } : { kind: k, val: v };
      focusPos = { r: +b.dataset.r, c: +b.dataset.c };
      sel = 0; render();
    }
    /* 五十音表のキー操作: 矢印で移動（空欄・0 件は飛ばす）、Enter/Space で絞り込み、↓ を表の下端で押すと結果へ */
    function btnAt(r, c) { return el.querySelector('.kana-grid button[data-r="' + r + '"][data-c="' + c + '"]'); }
    function moveFocus(dr, dc) {
      var r = focusPos.r, c = focusPos.c;
      for (var i = 0; i < 12; i++) {
        r += dr; c += dc;
        if (r < 0 || r > 5 || c < 0 || c > 11) break;
        var b = btnAt(r, c);
        if (b && !b.disabled && b.offsetParent !== null) { focusPos = { r: r, c: c }; b.focus(); return true; }
      }
      return false;
    }
    el.querySelector(".kana-grid").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b && !b.disabled) setKana(b); });
    el.querySelector(".kana-grid").addEventListener("keydown", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      focusPos = { r: +b.dataset.r, c: +b.dataset.c };
      var m = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
      if (m) { if (!moveFocus(m[0], m[1]) && e.key === "ArrowDown") q.focus(); e.preventDefault(); }
    });
    el.querySelector("[data-kana-toggle]").addEventListener("click", function () {
      var panel = el.querySelector(".kana-panel"), c = panel.classList.toggle("collapsed");
      this.setAttribute("aria-expanded", String(!c));
      this.textContent = c ? "五十音表を開く" : "五十音表を閉じる";
    });
    q.addEventListener("input", function () { sel = 0; render(); });
    el.querySelector("[data-stopped]").addEventListener("change", render);
    q.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { sel = Math.min(sel + 1, rows.length - 1); render(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); render(); e.preventDefault(); }
      else if (e.key === "Enter") { done(); e.preventDefault(); }
    });
    tbody.addEventListener("click", function (e) { var tr = e.target.closest("tr[data-i]"); if (tr) { sel = +tr.dataset.i; render(); } });
    tbody.addEventListener("dblclick", function (e) { var tr = e.target.closest("tr[data-i]"); if (tr) { sel = +tr.dataset.i; done(); } });
    el.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return;
      if (t.hasAttribute("data-done")) done();
      else if (t.hasAttribute("data-close") && o.onCancel) o.onCancel();
    });
    render();
    el.focusFirst = function () { q.focus(); };
    return el;
  }

  /* 入力フォームの例 */
  function createForm(o) {
    var el = document.createElement("div");
    el.className = "modal";
    el.style.width = "var(--modal-w-form)";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-labelledby", "fm-t");
    el.innerHTML =
      '<div class="modal-head"><h4 id="fm-t"><svg class="ic" aria-hidden="true"><use href="#ri-wallet-3-fill"></use></svg>入金を登録</h4><button type="button" class="icon-btn" data-close aria-label="閉じる"><svg class="ic" aria-hidden="true"><use href="#ri-close-line"></use></svg></button></div>' +
      '<div class="modal-body"><div class="form-grid">' +
      '<div class="field"><label for="fm-cust">得意先<span class="req">必須</span></label><input class="input code" id="fm-cust" value="C003"><span class="hint">有限会社みどり商店 ・ 請求残高 ¥259,600</span></div>' +
      '<div class="field"><label for="fm-date">入金日<span class="req">必須</span></label><div class="date-field"><input class="input" id="fm-date" value="2026/11/30（月）"><button type="button" class="icon-btn" aria-label="入金日をカレンダーから選ぶ"><svg class="ic sm" aria-hidden="true"><use href="#ri-calendar-fill"></use></svg></button></div></div>' +
      '<div class="field"><label for="fm-amt">金額<span class="req">必須</span></label><input class="input num" id="fm-amt" value="259,600" inputmode="numeric"></div>' +
      '<div class="field"><label for="fm-kind">種別</label><select class="select" id="fm-kind"><option>振込</option><option>現金</option><option>手形</option></select></div>' +
      '</div></div>' +
      '<div class="modal-foot"><span class="status">保存すると、古い請求書から順に自動で充当します</span><button type="button" class="btn" data-close>やめる</button><button type="button" class="btn primary" data-done>登録</button></div>';
    el.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return;
      if (t.hasAttribute("data-done") && o.onDone) o.onDone();
      else if (t.hasAttribute("data-close") && o.onCancel) o.onCancel();
    });
    el.focusFirst = function () { el.querySelector("#fm-cust").focus(); };
    el.closeOnBackdrop = false;
    return el;
  }

  /* 重ねて開く（開閉・フォーカス・スクロール停止） */
  var openCount = 0;
  function openOverlay(build, opener) {
    var ov = document.createElement("div");
    ov.className = "overlay";
    var close = function () {
      ov.remove();
      document.removeEventListener("keydown", onKey, true);
      openCount--;
      if (!openCount) root.classList.remove("modal-open");
      if (opener) opener.focus();
    };
    var modal = build(close);
    modal.setAttribute("aria-modal", "true");
    ov.appendChild(modal);
    document.body.appendChild(ov);
    openCount++;
    root.classList.add("modal-open");
    function onKey(e) {
      if (e.key === "Escape") { e.stopPropagation(); close(); return; }
      if (e.key === "Tab") {
        var f = Array.prototype.slice.call(modal.querySelectorAll('button:not([disabled]),input,select,[tabindex="0"]')).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { f[f.length - 1].focus(); e.preventDefault(); }
        else if (!e.shiftKey && i === f.length - 1) { f[0].focus(); e.preventDefault(); }
      }
    }
    document.addEventListener("keydown", onKey, true);
    ov.addEventListener("mousedown", function (e) { if (e.target === ov && modal.closeOnBackdrop !== false) close(); });
    if (modal.focusFirst) modal.focusFirst();
  }
  /* ---------- 通知トースト ---------- */
  var TOAST = {
    success: { icon: "checkbox-circle-fill", dur: 5000, role: "status" },
    info: { icon: "information-fill", dur: 7000, role: "status" },
    warning: { icon: "alert-fill", dur: 10000, role: "alert" },
    error: { icon: "error-warning-fill", dur: 0, role: "alert" },              /* 0 = 閉じるまで残る */
    progress: { icon: "loader-4-line", dur: 0, role: "status" }
  };
  function buildToast(o, isStatic) {
    var t = document.createElement("div");
    function paint(o) {
      var d = TOAST[o.type], bar = "";
      if (o.type === "progress") bar = '<div class="t-bar"><i></i></div>';
      else if (d.dur) bar = '<div class="t-bar"><i' + (isStatic ? ' style="transform:scaleX(.6)"' : ' class="run"') + "></i></div>";
      t.className = "toast t-" + o.type;
      t.setAttribute("role", d.role);
      t.innerHTML = ic(d.icon, "t-ic") + '<div class="t-title">' + o.title + "</div>" +
        (o.msg ? '<div class="t-msg">' + o.msg + "</div>" : "") +
        (o.actions && o.actions.length ? '<div class="t-actions">' + o.actions.map(function (a, i) { return '<button type="button" class="btn' + (i === 0 ? "" : " ghost") + '" data-act="' + i + '">' + a.label + "</button>"; }).join("") + "</div>" : "") +
        (o.type !== "progress" ? '<button type="button" class="icon-btn t-close" aria-label="通知を閉じる"><svg class="ic sm" aria-hidden="true"><use href="#ri-close-line"></use></svg></button>' : "") + bar;
      t.style.setProperty("--t-dur", d.dur + "ms");
      t._o = o;
    }
    paint(o);
    t.update = function (o2) { paint(o2); if (t._arm) t._arm(); };
    return t;
  }
  var stack = document.createElement("div");
  stack.className = "toast-stack";
  document.body.appendChild(stack);
  var MAX_TOASTS = 3;
  function layoutStack() {
    var all = Array.prototype.slice.call(stack.querySelectorAll(".toast"));
    var more = stack.querySelector(".more");
    var hiddenN = Math.max(0, all.length - MAX_TOASTS);
    all.forEach(function (t, i) { t.hidden = i < hiddenN; });
    if (hiddenN && !more) { more = document.createElement("div"); more.className = "more"; stack.insertBefore(more, stack.firstChild); }
    if (more) { if (hiddenN) more.textContent = "ほか " + hiddenN + " 件の通知"; else more.remove(); }
  }
  function showToast(o) {
    var t = buildToast(o, false), timer = null, left = 0, started = 0;
    function dismiss() { clearTimeout(timer); t.remove(); layoutStack(); }
    t._arm = function () {
      clearTimeout(timer); timer = null;
      var d = TOAST[t._o.type].dur;
      if (!d) return;
      left = d; started = Date.now(); timer = setTimeout(dismiss, left);
    };
    /* マウスを載せている間は残り時間を止める */
    t.addEventListener("mouseenter", function () { if (timer) { clearTimeout(timer); timer = null; left -= Date.now() - started; } });
    t.addEventListener("mouseleave", function () { if (TOAST[t._o.type].dur && left > 0 && !timer) { started = Date.now(); timer = setTimeout(dismiss, left); } });
    t.addEventListener("click", function (e) {
      if (e.target.closest(".t-close")) { dismiss(); return; }
      var a = e.target.closest("[data-act]");
      if (a) { var act = t._o.actions[+a.dataset.act]; if (act && act.run) act.run(t); dismiss(); }
    });
    stack.appendChild(t);
    layoutStack();
    t._arm();
    return t;
  }
  function toast(msg) { return showToast({ type: "success", title: msg }); }

  var TOAST_SAMPLES = {
    success: { type: "success", title: "受注 O-0101 を保存しました", msg: "有限会社みどり商店 ・ 合計 ¥602,800", actions: [{ label: "売上を計上" }] },
    info: { type: "info", title: "11/30 締めを予約しました", msg: "処理が終わったら、ここと通知の一覧でお知らせします。" },
    warning: { type: "warning", title: "在庫が足りない明細があります", msg: "27インチモニターが 4 台不足したまま保存しました。入荷予定は 12/08 です。", actions: [{ label: "在庫を見る" }] },
    error: { type: "error", title: "保存できませんでした", msg: "ほかの人が先に変更しました（11:42 佐藤）。最新を読み込んでから保存し直してください。", actions: [{ label: "最新を読み込む" }, { label: "閉じる" }] },
    progress: { type: "progress", title: "CSV を作成しています", msg: "受注一覧 55 件。終わるまでほかの画面を操作できます。" }
  };
  var gallery = document.getElementById("toast-gallery");
  [["success", "成功"], ["info", "お知らせ"], ["warning", "注意"], ["error", "エラー"], ["progress", "処理中"]].forEach(function (k) {
    var f = document.createElement("figure"), d = TOAST[k[0]];
    f.innerHTML = "<figcaption><b>" + k[1] + "</b>" + (k[0] === "error" ? "閉じるまで残る" : k[0] === "progress" ? "終わるまで ・ 完了すると成功に変わる" : (d.dur / 1000) + " 秒で消える") + "</figcaption>";
    f.appendChild(buildToast(TOAST_SAMPLES[k[0]], true));
    gallery.appendChild(f);
  });
  document.querySelectorAll("[data-try]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.dataset.try;
      if (k !== "progress") { showToast(TOAST_SAMPLES[k]); return; }
      var t = showToast(TOAST_SAMPLES.progress);
      setTimeout(function () { t.update({ type: "success", title: "CSV を作成しました", msg: "受注一覧_20261201.csv（55 件）", actions: [{ label: "ダウンロード" }] }); }, 2500);
    });
  });
  function isoFromField(v) { var m = v.match(/(\d{4})\/(\d{2})\/(\d{2})/); return m ? m[1] + "-" + m[2] + "-" + m[3] : ""; }

  /* ================= 複数列のドロップダウン ================= */
  function createMultiCombo(box, o) {
    var uid = box.id + "-l";
    box.style.setProperty("--mc-w", o.width + "px");
    box.style.setProperty("--mc-cols", o.columns.map(function (c) { return c.w ? c.w + "px" : "minmax(0, 1fr)"; }).join(" "));
    box.innerHTML =
      '<input class="input" id="' + o.id + '" role="combobox" aria-expanded="false" aria-controls="' + uid + '" aria-autocomplete="list" autocomplete="off" placeholder="' + o.placeholder + '">' +
      '<button type="button" class="icon-btn" tabindex="-1" aria-label="候補をすべて表示"><svg class="ic sm" aria-hidden="true"><use href="#ri-arrow-down-s-line"></use></svg></button>' +
      '<div class="mc-panel" hidden><div class="mc-head">' + o.columns.map(function (c) { return '<span class="' + (c.num ? "num" : "") + '">' + c.label + "</span>"; }).join("") + "</div>" +
      '<div class="mc-list" id="' + uid + '" role="listbox" aria-label="' + o.label + 'の候補"></div>' +
      '<div class="mc-foot"><span class="count"></span><span><kbd>↑</kbd><kbd>↓</kbd> 選ぶ</span><span><kbd>Enter</kbd> 決定</span><span><kbd>Esc</kbd> 戻す</span><span class="sp"></span><button type="button" class="mc-f4" tabindex="-1"><kbd>F4</kbd> 検索</button></div></div>';
    var input = box.querySelector("input"), panel = box.querySelector(".mc-panel"), list = box.querySelector(".mc-list");
    var hint = document.getElementById(o.hintId), defaultHint = hint.textContent;
    var shown = [], act = 0, chosen = null, typed = false;
    /* F4 と、候補の下の「F4 検索」を押したときの動き（同じ） */
    function openF4() { close(); if (o.onF4) o.onF4(pick, input); else showToast({ type: "info", title: o.label + "の検索モーダルを開きます", msg: "見本では得意先だけ実際に開きます。" }); }
    function hl(t, q) { if (!q) return t; var i = t.toUpperCase().indexOf(q.toUpperCase()); return i < 0 ? t : t.slice(0, i) + "<mark>" + t.slice(i, i + q.length) + "</mark>" + t.slice(i + q.length); }
    function render() {
      var q = typed ? input.value.trim() : "";
      shown = o.rows.filter(function (r) { return o.match(r, q); });
      act = Math.max(0, Math.min(act, shown.length - 1));
      list.innerHTML = shown.length ? shown.map(function (r, i) {
        return '<div class="mc-row" role="option" id="' + uid + "-" + i + '" data-i="' + i + '" aria-selected="' + (i === act) + '">' +
          o.columns.map(function (c) { var v = c.get(r); var html = c.hl ? hl(String(v), q) : c.fmt ? c.fmt(r) : v; return '<span class="' + (c.cls || "") + (c.num ? " num" : "") + '" title="' + String(v).replace(/"/g, "") + '">' + html + "</span>"; }).join("") + "</div>";
      }).join("") : '<div class="mc-empty"><span>「' + q + '」に一致する' + o.label + 'はありません</span><span class="sample-tag">F4 で詳しく検索できます</span></div>';
      box.querySelector(".count").textContent = shown.length + " / " + o.rows.length + " 件";
      if (shown.length) { input.setAttribute("aria-activedescendant", uid + "-" + act); var a = list.querySelector('[aria-selected="true"]'); if (a) keepInView(a); }
      else input.removeAttribute("aria-activedescendant");
    }
    function open(all) { if (all) typed = false; panel.hidden = false; input.setAttribute("aria-expanded", "true"); render(); }
    function close() { panel.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); }
    function pick(r) {
      chosen = r; typed = false;
      input.value = o.display(r);
      hint.textContent = o.detail(r); hint.title = hint.textContent;
      close();
    }
    function restore() { input.value = chosen ? o.display(chosen) : ""; typed = false; close(); }
    input.addEventListener("focus", function () { input.select(); });
    input.addEventListener("click", function () { if (panel.hidden) open(false); });
    input.addEventListener("input", function () { typed = true; act = 0; open(false); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "F4") { e.preventDefault(); openF4(); return; }
      if (e.key === "ArrowDown" && e.altKey) { open(true); e.preventDefault(); return; }
      if (panel.hidden) { if (e.key === "ArrowDown") { open(false); e.preventDefault(); } return; }
      if (e.key === "ArrowDown") { act = Math.min(act + 1, shown.length - 1); render(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { act = Math.max(act - 1, 0); render(); e.preventDefault(); }
      else if (e.key === "PageDown") { act = Math.min(act + 8, shown.length - 1); render(); e.preventDefault(); }
      else if (e.key === "PageUp") { act = Math.max(act - 8, 0); render(); e.preventDefault(); }
      else if (e.key === "Enter" || e.key === "Tab") { if (shown[act]) { pick(shown[act]); if (e.key === "Enter") e.preventDefault(); } else restore(); }
      else if (e.key === "Escape") { e.stopPropagation(); restore(); }
    });
    box.querySelector(".mc-f4").addEventListener("mousedown", function (e) { e.preventDefault(); openF4(); });
    box.querySelector(".icon-btn").addEventListener("mousedown", function (e) { e.preventDefault(); input.focus(); if (panel.hidden) open(true); else close(); });
    list.addEventListener("mousedown", function (e) { var row = e.target.closest(".mc-row"); if (row) { e.preventDefault(); pick(shown[+row.dataset.i]); } });
    input.addEventListener("blur", function () { setTimeout(function () { if (!panel.hidden && document.activeElement !== input) restore(); }, 100); });
    document.addEventListener("mousedown", function (e) { if (!panel.hidden && !box.contains(e.target)) restore(); });
    /* 見本として最初から開いておく（ページを開いただけで形が分かるように） */
    if (o.autoOpen) open(true);
    return { pick: pick };
  }
  var custActive = CUSTOMERS.filter(function (c) { return c[5]; });
  var STAFF = ["佐藤", "鈴木", "高橋", "田中"];
  createMultiCombo(document.getElementById("mc-cust-box"), {
    id: "mc-cust", label: "得意先", placeholder: "コード・名称・フリガナ", hintId: "mc-cust-h", width: 640, rows: custActive, autoOpen: true,
    columns: [
      { label: "コード", w: 64, get: function (r) { return r[0]; }, hl: true, cls: "code" },
      { label: "得意先名", get: function (r) { return r[1]; }, hl: true },
      { label: "フリガナ", w: 180, get: function (r) { return r[2]; }, hl: true, cls: "sub" },
      { label: "締日", w: 56, get: function (r) { return r[3]; } },
      { label: "電話", w: 124, get: function (r) { return r[4]; }, hl: true, cls: "sub" }
    ],
    match: function (r, q) { if (!q) return true; var n = normalizeKana(q); return r[0].indexOf(q.toUpperCase()) === 0 || r[1].indexOf(q) >= 0 || (n && normalizeKana(r[2]).indexOf(n) >= 0) || r[4].indexOf(q) >= 0; },
    display: function (r) { return r[0] + " " + r[1]; },
    detail: function (r) { return r[2] + " ・ 締日 " + r[3] + " ・ 担当 " + STAFF[(+r[0].slice(1)) % STAFF.length]; },
    onF4: function (pick, opener) { openOverlay(function (close) { return createPicker({ onCancel: close, onDone: function (c) { close(); pick(c); } }); }, opener); }
  });
  createMultiCombo(document.getElementById("mc-prod-box"), {
    id: "mc-prod", label: "商品", placeholder: "コード・商品名", hintId: "mc-prod-h", width: 520, rows: products.slice().sort(function (a, b) { return a.code < b.code ? -1 : 1; }),
    columns: [
      { label: "コード", w: 64, get: function (r) { return r.code; }, hl: true, cls: "code" },
      { label: "商品名", get: function (r) { return r.name; }, hl: true },
      { label: "単位", w: 48, get: function (r) { return r.unit; } },
      { label: "売上単価", w: 96, num: true, get: function (r) { return yen(r.price); } },
      { label: "引当可能", w: 84, num: true, get: function (r) { return r.avail === null ? "—" : r.avail; }, fmt: function (r) { return r.avail === null ? '<span class="sample-tag">在庫管理なし</span>' : r.avail <= 5 ? '<span class="warn">' + r.avail + "</span>" : r.avail; } }
    ],
    match: function (r, q) { if (!q) return true; return r.code.indexOf(q.toUpperCase()) === 0 || r.name.toUpperCase().indexOf(q.toUpperCase()) >= 0; },
    display: function (r) { return r.code + " " + r.name; },
    detail: function (r) { return yen(r.price) + " / " + r.unit + " ・ " + (r.avail === null ? "在庫管理なし" : "引当可能 " + r.avail); }
  });

  /* ---------- 入力部品の追加分 ---------- */
  (function () {
    var sw = document.getElementById("x-stock"), st = document.getElementById("x-stock-s");
    sw.addEventListener("change", function () { st.textContent = sw.checked ? "する" : "しない"; });
    var ta = document.getElementById("x-note"), tc = document.getElementById("x-note-c");
    function cnt() { tc.textContent = ta.value.length + " / " + ta.maxLength; }
    ta.addEventListener("input", cnt); cnt();
    /* 検索欄の ×（このページの検索欄すべて） */
    document.querySelectorAll(".search").forEach(function (box) {
      var inp = box.querySelector("input"); if (!inp) return;
      var clr = box.querySelector(".clear");
      if (!clr) {
        clr = document.createElement("button");
        clr.type = "button"; clr.className = "icon-btn clear"; clr.setAttribute("aria-label", "検索語を消す"); clr.dataset.tip = "検索語を消す（Esc）";
        clr.innerHTML = ic("close-line", "sm");
        box.appendChild(clr);
      }
      function sync() { box.classList.toggle("has-value", !!inp.value); }
      inp.addEventListener("input", sync);
      inp.addEventListener("keydown", function (e) { if (e.key === "Escape" && inp.value) { inp.value = ""; sync(); inp.dispatchEvent(new Event("input", { bubbles: true })); e.stopPropagation(); } });
      clr.addEventListener("click", function () { inp.value = ""; sync(); inp.dispatchEvent(new Event("input", { bubbles: true })); inp.focus(); });
      sync();
    });
  })();

  /* ---------- ツールチップ ---------- */
  (function () {
    var tip = document.createElement("div");
    tip.className = "tip"; tip.setAttribute("role", "tooltip"); tip.id = "tip";
    document.body.appendChild(tip);
    var timer = null, cur = null;
    function target(el) {
      while (el && el !== document) {
        if (el.nodeType === 1) {
          if (el.hasAttribute("title") && el.getAttribute("title")) { el.dataset.tip = el.getAttribute("title"); el.removeAttribute("title"); }
          if (el.dataset && el.dataset.tip) return el;
        }
        el = el.parentNode;
      }
      return null;
    }
    function show(el) {
      cur = el;
      tip.textContent = el.dataset.tip;
      tip.className = "tip";
      var r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      var x = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 8));
      var below = r.top - h - 8 < 8;
      tip.style.left = x + "px";
      tip.style.top = (below ? r.bottom + 8 : r.top - h - 8) + "px";
      tip.style.setProperty("--tip-x", Math.max(10, Math.min(r.left + r.width / 2 - x, w - 10)) + "px");
      tip.classList.add(below ? "bottom" : "top", "show");
      el.setAttribute("aria-describedby", "tip");
    }
    function hide() { clearTimeout(timer); timer = null; tip.classList.remove("show"); if (cur) cur.removeAttribute("aria-describedby"); cur = null; }
    document.addEventListener("mouseover", function (e) {
      var el = target(e.target);
      if (el === cur) return;
      hide();
      if (el) timer = setTimeout(function () { show(el); }, 400);
    });
    document.addEventListener("mouseout", function (e) { if (cur && !cur.contains(e.relatedTarget)) hide(); else if (!cur) { clearTimeout(timer); } });
    document.addEventListener("focusin", function (e) { var el = target(e.target); hide(); if (el && e.target.matches(":focus-visible")) show(el); });
    document.addEventListener("focusout", hide);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur) hide(); }, true);
    window.addEventListener("scroll", hide, true);
    document.addEventListener("mousedown", hide);
  })();

  /* ---------- 読み込み中 ---------- */
  (function () {
    var tb = document.querySelector("#load-grid tbody"), btn = document.getElementById("load-toggle"), loading = true;
    var ROWS = [["O-0101", "有限会社みどり商店", "¥11,550"], ["O-0100", "シンプル株式会社", "¥431,200"], ["O-0099", "株式会社ブルースカイ", "¥533,500"], ["O-0098", "有限会社みどり商店", "¥214,500"], ["O-0097", "テスト工業株式会社", "¥77,000"]];
    var W = [["70%", "55%", "60%"], ["60%", "75%", "70%"], ["75%", "45%", "55%"], ["65%", "65%", "65%"], ["70%", "50%", "75%"]];
    function paint() {
      tb.innerHTML = ROWS.map(function (r, i) {
        return loading
          ? '<tr aria-hidden="true"><td><span class="sk" style="width:' + W[i][0] + '"></span></td><td><span class="sk" style="width:' + W[i][1] + '"></span></td><td><span class="sk" style="width:' + W[i][2] + ';margin-left:auto"></span></td></tr>'
          : '<tr><td class="mono">' + r[0] + "</td><td>" + r[1] + '</td><td class="num">' + r[2] + "</td></tr>";
      }).join("");
      btn.textContent = loading ? "結果を表示" : "読み込み中を表示";
    }
    btn.style.width = "9em";
    btn.addEventListener("click", function () { loading = !loading; paint(); });
    paint();
    var save = document.getElementById("load-save");
    save.addEventListener("click", function () {
      if (save.classList.contains("loading")) return;
      save.style.width = save.offsetWidth + "px";     /* 幅を保つ */
      save.classList.add("loading");
      save.setAttribute("aria-busy", "true");
      save.querySelector("use").setAttribute("href", "#ri-loader-4-line");
      save.querySelector("span").textContent = "保存中";
      setTimeout(function () {
        save.classList.remove("loading"); save.removeAttribute("aria-busy");
        save.querySelector("use").setAttribute("href", "#ri-checkbox-circle-fill");
        save.querySelector("span").textContent = "保存";
        showToast({ type: "success", title: "保存しました", msg: "見本のため実際には保存されません。" });
      }, 1500);
    });
  })();

  /* ---------- 複数選択のドロップダウン ---------- */
  function createMsel(box, o) {
    var btn = box.querySelector("button"), panel = null;
    function sel() { return o.items.filter(function (it) { return it.on; }).length; }
    function render() {
      panel.innerHTML =
        '<div class="msel-head">' + o.title + '<span class="count">' + sel() + " / " + o.items.length + " " + o.unit + "</span></div>" +
        '<div class="msel-list" role="group" aria-label="' + o.title + '">' + o.items.map(function (it, i) {
          return '<label class="msel-opt' + (it.locked ? " locked" : "") + '"><input type="checkbox" data-i="' + i + '"' + (it.on ? " checked" : "") + (it.locked ? " disabled" : "") + ">" + it.label + (it.locked ? '<span class="lock">固定</span>' : "") + "</label>";
        }).join("") + "</div>" +
        '<div class="msel-foot"><button type="button" class="btn sm ghost" data-reset>' + (o.resetLabel || "既定に戻す") + '</button><span class="sp"></span><button type="button" class="btn sm" data-close>閉じる</button></div>';
    }
    function open() {
      panel = document.createElement("div");
      panel.className = "msel-panel" + (o.alignLeft ? " left" : "");
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-label", o.title);
      box.appendChild(panel);
      render();
      btn.setAttribute("aria-expanded", "true");
      var f = panel.querySelector("input:not(:disabled)"); if (f) f.focus();
      panel.addEventListener("change", function (e) {
        var cb = e.target.closest("input[data-i]"); if (!cb) return;
        o.items[+cb.dataset.i].on = cb.checked;
        panel.querySelector(".count").textContent = sel() + " / " + o.items.length + " " + o.unit;
        o.onChange(o.items);
      });
      panel.addEventListener("click", function (e) {
        if (e.target.closest("[data-close]")) { close(); btn.focus(); }
        else if (e.target.closest("[data-reset]")) { o.items.forEach(function (it, i) { it.on = o.defaults[i]; }); render(); o.onChange(o.items); }
      });
      panel.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); close(); btn.focus(); } });
    }
    function close() { if (panel) { panel.remove(); panel = null; btn.setAttribute("aria-expanded", "false"); } }
    btn.addEventListener("click", function () { if (panel) close(); else open(); });
    document.addEventListener("mousedown", function (e) { if (panel && !box.contains(e.target)) close(); });
    o.defaults = o.items.map(function (it) { return it.on; });
    o.onChange(o.items);
  }
  (function () {
    var grid = document.getElementById("order-grid");
    createMsel(document.getElementById("col-msel"), {
      title: "表示する列", unit: "列",
      items: [{ label: "番号", on: true, locked: true }, { label: "受注日", on: true, c: 3 }, { label: "納期", on: true, c: 4 }, { label: "得意先", on: true, c: 5 }, { label: "件名", on: true, c: 6 }, { label: "金額（税込）", on: true, c: 7 }, { label: "状態", on: true, c: 8 }],
      onChange: function (items) { items.forEach(function (it) { if (it.c) grid.classList.toggle("hide-c" + it.c, !it.on); }); }
    });
    var STAFFS = ["佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺"];
    var sum = document.getElementById("staff-sum");
    createMsel(document.getElementById("staff-msel"), {
      title: "担当者", unit: "人", alignLeft: true, resetLabel: "すべて外す",
      items: STAFFS.map(function (n, i) { return { label: n, on: i < 2 }; }),
      onChange: function (items) {
        var on = items.filter(function (it) { return it.on; }).map(function (it) { return it.label; });
        sum.textContent = !on.length ? "すべての担当者" : on.length <= 3 ? on.join("・") : on.slice(0, 2).join("・") + " ほか " + (on.length - 2) + " 人";
      }
    });
    /* 「すべて外す」は担当者では全部外す */
  })();

  /* ---------- ファイルの添付 ---------- */
  (function () {
    function kind(name) { return /\.pdf$/i.test(name) ? ["file-pdf-2-fill", "t-pdf"] : /\.(xlsx?|csv)$/i.test(name) ? ["file-excel-2-fill", "t-xls"] : /\.(png|jpe?g|gif|webp)$/i.test(name) ? ["image-fill", "t-img"] : ["file-3-fill", "t-file"]; }
    function size(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }
    function ok(f) { return /\.(pdf|xlsx?|csv|png|jpe?g|gif|webp)$/i.test(f.name) && f.size <= 10 * 1048576; }
    function addBig(files) {
      var ul = document.getElementById("files-big");
      Array.prototype.forEach.call(files, function (f) {
        var k = kind(f.name), li = document.createElement("li"), good = ok(f);
        if (!good) li.className = "err";
        li.innerHTML = ic(k[0], k[1]) + '<span class="fname"><span></span>' + (good ? '<span class="bar"><i style="width:0%"></i></span>' : "<small>" + (f.size > 10 * 1048576 ? "10MB を超えています。小さくしてから添付してください" : "この形式は添付できません。PDF・画像・Excel にしてください") + "</small>") + '</span><span class="size">' + (good ? "0%" : size(f.size)) + '</span><button type="button" class="icon-btn" aria-label="外す">' + ic("close-line", "sm") + "</button>";
        li.querySelector(".fname span").textContent = f.name;
        ul.insertBefore(li, ul.firstChild);
        if (good) {
          var p = 0, t = setInterval(function () {
            p = Math.min(100, p + 20);
            var bar = li.querySelector(".bar i"); if (bar) bar.style.width = p + "%";
            li.querySelector(".size").textContent = p < 100 ? p + "%" : size(f.size);
            if (p >= 100) { clearInterval(t); li.querySelector(".bar").outerHTML = "<small>アップロード済み（見本）</small>"; }
          }, 250);
        }
      });
    }
    document.getElementById("files-big").addEventListener("click", function (e) { var b = e.target.closest(".icon-btn"); if (b) b.closest("li").remove(); });
    function wire(zoneId, inputId, onFiles) {
      var z = document.getElementById(zoneId), inp = document.getElementById(inputId);
      z.addEventListener("dragover", function (e) { e.preventDefault(); z.classList.add("over"); });
      z.addEventListener("dragleave", function (e) { if (!z.contains(e.relatedTarget)) z.classList.remove("over"); });
      z.addEventListener("drop", function (e) { e.preventDefault(); z.classList.remove("over"); if (e.dataTransfer.files.length) onFiles(e.dataTransfer.files); });
      inp.addEventListener("change", function () { if (inp.files.length) onFiles(inp.files); inp.value = ""; });
      z.tabIndex = 0;
      z.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inp.click(); } });
    }
    wire("drop-big", "file-big", addBig);
    wire("drop-field", "file-field", function (files) {
      document.getElementById("drop-field-name").textContent = files[0].name;
      document.getElementById("drop-field-more").textContent = files.length > 1 ? "ほか " + (files.length - 1) + " 件" : size(files[0].size);
    });
    var cnt = 2;
    wire("drop-icon", "file-icon", function (files) { cnt += files.length; document.getElementById("drop-icon-cnt").textContent = cnt; showToast({ type: "success", title: files.length + " 件のファイルを添付しました", msg: "見本のため送信はされません。" }); });
    /* ページの外にファイルを落としたときに、ブラウザがファイルを開いてしまうのを防ぐ */
    window.addEventListener("dragover", function (e) { e.preventDefault(); });
    window.addEventListener("drop", function (e) { e.preventDefault(); });
  })();

  /* ---------- マイナスの記号（会社の設定） ---------- */
  var NEG = "-";
  function negText(v) { return (NEG === "-" ? "−" : NEG) + v; }
  function paintNeg() {
    document.querySelectorAll("[data-neg]").forEach(function (el) { el.textContent = negText(el.dataset.neg); });
    document.querySelectorAll("[data-negp]").forEach(function (el) { el.textContent = negText(el.dataset.negp); el.style.color = "var(--status-danger)"; });
  }
  document.querySelectorAll("[data-negsign]").forEach(function (b) {
    b.addEventListener("click", function () {
      NEG = b.dataset.negsign;
      document.querySelectorAll("[data-negsign]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      paintNeg();
    });
  });
  paintNeg();

  /* ---------- グラフ ---------- */
  (function () {
    var MONTHS = ["12月", "1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月"];
    var SALES = [1650, 1420, 1980, 2140, 1760, 1890, 2450, 2700, 2380, 2520, 2135, 2312];   /* 千円 */
    var COST = [1180, 1020, 1410, 1560, 1300, 1350, 1770, 1960, 1700, 1820, 1540, 1653];
    var TARGET = 2500, YMAX = 3000;
    var NS = "http://www.w3.org/2000/svg";
    function el(tag, attrs, parent) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
    function man(v) { return (v / 10).toLocaleString("ja-JP", { maximumFractionDigits: 1 }) + "万"; }
    function yen(k) { return "¥" + (k * 1000).toLocaleString("ja-JP"); }
    function topRounded(x, y, w, h, r) { r = Math.min(r, w / 2, h); return "M" + x + "," + (y + h) + "V" + (y + r) + "Q" + x + "," + y + " " + (x + r) + "," + y + "H" + (x + w - r) + "Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) + "V" + (y + h) + "Z"; }
    function tipAt(box, html, x, y) {
      var t = box.querySelector(".chart-tip");
      if (!t) { t = document.createElement("div"); t.className = "chart-tip"; box.appendChild(t); }
      t.innerHTML = html; t.hidden = false;
      var w = t.offsetWidth, bw = box.clientWidth;
      t.style.left = Math.max(0, Math.min(x + 12, bw - w)) + "px";
      t.style.top = Math.max(0, y - t.offsetHeight - 8) + "px";
    }
    function hideTip(box) { var t = box.querySelector(".chart-tip"); if (t) t.hidden = true; }

    function drawBars() {
      var box = document.getElementById("bar-chart");
      box.innerHTML = "";
      var W = box.clientWidth, H = 240, L = 44, R = 8, T = 16, B = 26, iw = W - L - R, ih = H - T - B;
      var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "売上・仕入の推移（直近 12 か月）。11 月の売上 " + yen(SALES[11]) + "、仕入 " + yen(COST[11]) }, box);
      var y = function (v) { return T + ih - v / YMAX * ih; };
      var g = el("g", { class: "grid" }, svg), ax = el("g", { class: "axis" }, svg);
      [0, 1000, 2000, 3000].forEach(function (v) {
        if (v) el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v) }, g);
        var t = el("text", { x: L - 6, y: y(v) + 4, "text-anchor": "end" }, ax); t.textContent = v ? man(v) : "0";
      });
      el("line", { class: "base", x1: L, x2: W - R, y1: y(0), y2: y(0) }, svg);
      var band = iw / 12, bw = Math.max(4, Math.min(14, (band - 10) / 2));
      MONTHS.forEach(function (m, i) {
        var cx = L + band * i + band / 2;
        var hit = el("rect", { class: "hit", x: L + band * i, y: T, width: band, height: ih, "data-i": i }, svg);
        el("path", { d: topRounded(cx - bw - 1, y(SALES[i]), bw, y(0) - y(SALES[i]), 4), fill: "var(--series-1)" }, svg);
        el("path", { d: topRounded(cx + 1, y(COST[i]), bw, y(0) - y(COST[i]), 4), fill: "var(--series-2)" }, svg);
        var t = el("text", { x: cx, y: H - 8, "text-anchor": "middle", class: i === 11 ? "cur" : "" }, ax); t.textContent = m;
        hit.addEventListener("mousemove", function (e) {
          var r = box.getBoundingClientRect();
          tipAt(box, "<b>" + (i === 0 ? "2025年" : "2026年") + m + "</b><div><i style='background:var(--series-1)'></i><span>売上</span><span>" + yen(SALES[i]) + "</span></div><div><i style='background:var(--series-2)'></i><span>仕入</span><span>" + yen(COST[i]) + "</span></div><div><i></i><span>粗利</span><span>" + yen(SALES[i] - COST[i]) + "</span></div>", e.clientX - r.left, e.clientY - r.top);
        });
        hit.addEventListener("mouseleave", function () { hideTip(box); });
      });
      /* 月次目標（1 本の目盛りの上の基準線） */
      el("line", { x1: L, x2: W - R, y1: y(TARGET), y2: y(TARGET), stroke: "var(--target)", "stroke-width": 1.5, "stroke-dasharray": "5 4" }, svg);
      /* 当月だけ値を出す */
      /* 値は当月だけ。目標線と重なるときは線の上に出す */
      var cx = L + band * 11 + band / 2, ly = y(Math.max(SALES[11], COST[11])) - 6;
      if (Math.abs(ly - y(TARGET)) < 14) ly = y(TARGET) - 6;
      var lab = el("text", { class: "lbl", x: cx, y: ly, "text-anchor": "middle", "paint-order": "stroke", stroke: "var(--color-surface)", "stroke-width": 3 }, svg); lab.textContent = man(SALES[11]);
    }
    function drawLine() {
      var box = document.getElementById("line-chart");
      box.innerHTML = "";
      var rate = SALES.map(function (v, i) { return (v - COST[i]) / v * 100; });
      var W = box.clientWidth, H = 240, L = 36, R = 36, T = 16, B = 26, iw = W - L - R, ih = H - T - B;
      var svg = el("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": "粗利率の推移。11 月 " + rate[11].toFixed(1) + "%" }, box);
      var y = function (v) { return T + ih - v / 40 * ih; };
      var x = function (i) { return L + iw * i / 11; };
      var g = el("g", { class: "grid" }, svg), ax = el("g", { class: "axis" }, svg);
      [0, 10, 20, 30, 40].forEach(function (v) {
        if (v) el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v) }, g);
        var t = el("text", { x: L - 6, y: y(v) + 4, "text-anchor": "end" }, ax); t.textContent = v + "%";
      });
      el("line", { class: "base", x1: L, x2: W - R, y1: y(0), y2: y(0) }, svg);
      MONTHS.forEach(function (m, i) { if (i % 2 === 1 || i === 11) { var t = el("text", { x: x(i), y: H - 8, "text-anchor": "middle", class: i === 11 ? "cur" : "" }, ax); t.textContent = m; } });
      el("path", { d: rate.map(function (v, i) { return (i ? "L" : "M") + x(i) + "," + y(v); }).join(""), fill: "none", stroke: "var(--series-1)", "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      el("circle", { cx: x(11), cy: y(rate[11]), r: 4, fill: "var(--series-1)", stroke: "var(--color-surface)", "stroke-width": 2 }, svg);
      var lab = el("text", { class: "lbl", x: x(11) + 8, y: y(rate[11]) + 4 }, svg); lab.textContent = rate[11].toFixed(1) + "%";
      var cross = el("line", { x1: 0, x2: 0, y1: T, y2: y(0), stroke: "var(--color-border-strong)", "stroke-width": 1, visibility: "hidden" }, svg);
      var dot = el("circle", { r: 5, fill: "var(--series-1)", stroke: "var(--color-surface)", "stroke-width": 2, visibility: "hidden" }, svg);
      var hit = el("rect", { class: "hit", x: L, y: T, width: iw, height: ih }, svg);
      hit.addEventListener("mousemove", function (e) {
        var r = box.getBoundingClientRect(), px = e.clientX - r.left;
        var i = Math.max(0, Math.min(11, Math.round((px - L) / iw * 11)));
        cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.setAttribute("visibility", "visible");
        dot.setAttribute("cx", x(i)); dot.setAttribute("cy", y(rate[i])); dot.setAttribute("visibility", "visible");
        tipAt(box, "<b>" + (i === 0 ? "2025年" : "2026年") + MONTHS[i] + "</b><div><i style='background:var(--series-1)'></i><span>粗利率</span><span>" + rate[i].toFixed(1) + "%</span></div>", x(i), y(rate[i]));
      });
      hit.addEventListener("mouseleave", function () { cross.setAttribute("visibility", "hidden"); dot.setAttribute("visibility", "hidden"); hideTip(box); });
    }
    function table() {
      var t = document.getElementById("bar-table");
      t.innerHTML = "<table><thead><tr><th>月</th><th>売上</th><th>仕入</th><th>粗利</th><th>粗利率</th></tr></thead><tbody>" +
        MONTHS.map(function (m, i) { return "<tr><td>" + m + "</td><td>" + yen(SALES[i]) + "</td><td>" + yen(COST[i]) + "</td><td>" + yen(SALES[i] - COST[i]) + "</td><td>" + ((SALES[i] - COST[i]) / SALES[i] * 100).toFixed(1) + "%</td></tr>"; }).join("") + "</tbody></table>";
    }
    document.getElementById("bar-table-btn").addEventListener("click", function () {
      var c = document.getElementById("bar-chart"), t = document.getElementById("bar-table"), showTable = t.hidden;
      t.hidden = !showTable; c.hidden = showTable;
      this.textContent = showTable ? "グラフで見る" : "表で見る";
    });
    var RANK = [["株式会社ブルースカイ", 3419900], ["シンプル株式会社", 3295600], ["株式会社サンプル商事", 2922700], ["テスト工業株式会社", 2850650], ["有限会社みどり商店", 2718650]];
    var total = 15207500, max = RANK[0][1];
    document.getElementById("rank").innerHTML = RANK.map(function (r, i) {
      return '<li><span class="no">' + (i + 1) + '</span><span class="nm" title="' + r[0] + '">' + r[0] + '</span><span class="bar"><i style="width:' + (r[1] / max * 100).toFixed(1) + '%"></i></span><span class="v">¥' + r[1].toLocaleString("ja-JP") + '</span><span class="p">' + (r[1] / total * 100).toFixed(1) + "%</span></li>";
    }).join("");
    function drawAll() { drawBars(); drawLine(); }
    table(); drawAll();
    var rt = null; window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(drawAll, 120); });
  })();

  /* ---------- ヘッダーから開くもの ---------- */
  var NOTIFS = [
    { type: "success", icon: "checkbox-circle-fill", color: "var(--status-success)", title: "11/30 締めが終わりました", msg: "得意先 5 社・請求書 5 件を作成しました", time: "18:02", unread: true },
    { type: "error", icon: "error-warning-fill", color: "var(--status-danger)", title: "支払期限を過ぎた請求があります", msg: "INV-0003 株式会社サンプル商事 ¥322,850", time: "09:00", unread: true },
    { type: "warning", icon: "alert-fill", color: "var(--status-warning)", title: "在庫がマイナスの商品が 5 件あります", msg: "P001 ノートPC スタンダードモデル ほか", time: "09:00", unread: true },
    { type: "info", icon: "information-fill", color: "var(--status-info)", title: "佐藤さんが受注 O-0098 を変更しました", msg: "納期 12/10 → 12/12", time: "昨日", unread: false },
    { type: "success", icon: "checkbox-circle-fill", color: "var(--status-success)", title: "CSV を作成しました", msg: "受注一覧_20261130.csv（55 件）", time: "11/30", unread: false },
    { type: "info", icon: "information-fill", color: "var(--status-info)", title: "システムの更新のお知らせ", msg: "12/5 22:00〜22:30 は利用できません", time: "11/28", unread: false }
  ];
  function buildNotif(isStatic) {
    var p = document.createElement("div");
    p.className = "pop notif" + (isStatic ? " static" : "");
    p.setAttribute("role", "dialog"); p.setAttribute("aria-label", "通知");
    var unread = NOTIFS.filter(function (n) { return n.unread; }).length;
    p.innerHTML = '<div class="pop-head">通知<span class="sp"></span><button type="button" class="btn sm ghost" data-allread>すべて既読にする</button></div>' +
      '<div class="tabs" role="tablist"><button type="button" role="tab" aria-selected="true">すべて<span class="count">' + NOTIFS.length + '</span></button><button type="button" role="tab" aria-selected="false">未読<span class="count">' + unread + "</span></button></div>" +
      '<ul class="notif-list">' + NOTIFS.map(function (n) {
        return '<li class="' + (n.unread ? "unread" : "") + '"><span class="dot"></span>' + ic(n.icon) .replace('class="ic"', 'class="ic" style="color:' + n.color + '"') + '<span class="ttl">' + n.title + "</span><time>" + n.time + '</time><span class="msg">' + n.msg + "</span></li>";
      }).join("") + "</ul>" +
      '<div class="pop-foot"><a href="#c-hdr">通知の一覧へ</a></div>';
    p.addEventListener("click", function (e) {
      if (e.target.closest("[data-allread]")) { p.querySelectorAll(".notif-list li").forEach(function (li) { li.classList.remove("unread"); }); var c = p.querySelectorAll(".tabs .count")[1]; if (c) c.textContent = "0"; }
      var li = e.target.closest(".notif-list li"); if (li) li.classList.remove("unread");
    });
    return p;
  }
  function userMenuItems() {
    return [
      { icon: "settings-3-fill", label: "個人設定" },
      { icon: "key-2-fill", label: "パスワード変更" },
      { icon: "keyboard-box-fill", label: "キーボード操作の一覧", key: "?" },
      { icon: "question-fill", label: "ヘルプ" },
      "-",
      { icon: "logout-box-r-line", label: "ログアウト" }
    ];
  }
  var USER_HEAD = '<div class="umenu-head"><span class="avatar">管</span><b>管理者</b><small>admin ・ 権限: 管理者</small></div>';
  function recMenuItems() {
    return [
      { icon: "mail-send-fill", label: "お問い合わせを送る（記録を添付）" },
      { icon: "close-line", label: "記録を止める" },
      "-",
      { icon: "information-fill", label: "操作記録について" }
    ];
  }
  var GS = [
    ["伝票", [["clipboard-fill", "O-0101", "受注 ・ 有限会社<mark>みどり</mark>商店", "¥11,550"], ["bill-fill", "INV-0005", "請求 ・ C003 有限会社<mark>みどり</mark>商店", "¥1,100"], ["hand-coin-fill", "S-0035", "売上 ・ 有限会社<mark>みどり</mark>商店", "−¥7,000"]]],
    ["得意先・仕入先", [["database-2-fill", "C003", "有限会社<mark>みどり</mark>商店", "締日 末日"]]],
    ["商品", []]
  ];
  function buildSearch(isStatic) {
    var p = document.createElement("div");
    p.className = "pop gs-pop" + (isStatic ? " static" : "");
    p.setAttribute("role", "listbox"); p.setAttribute("aria-label", "全体検索の結果");
    var n = 0;
    p.innerHTML = GS.map(function (g) {
      return '<div class="gs-group">' + g[0] + "</div>" + (g[1].length ? g[1].map(function (r) {
        return '<div class="gs-item" role="option" aria-selected="' + (n++ === 0) + '">' + ic(r[0], "sm") + "<code>" + r[1] + '</code><span class="nm">' + r[2] + '</span><span class="meta">' + r[3] + "</span></div>";
      }).join("") : '<div class="gs-item" style="cursor:default;box-shadow:none;background:none"><span></span><span class="meta" style="grid-column:2 / -1">「みどり」に一致する商品はありません</span></div>');
    }).join("") + '<div class="pop-keys"><span><kbd>↑</kbd><kbd>↓</kbd> 選ぶ</span><span><kbd>Enter</kbd> 開く</span><span><kbd>Esc</kbd> 閉じる</span></div>';
    return p;
  }
  (function () {
    var demo = document.getElementById("hdr-demo");
    function fig(cap, node) { var f = document.createElement("figure"); f.innerHTML = "<figcaption>" + cap + "</figcaption>"; f.appendChild(node); demo.appendChild(f); }
    var um = buildCtx("", userMenuItems(), true); um.insertAdjacentHTML("afterbegin", USER_HEAD);
    fig("<b>ユーザーメニュー</b>名前の部分を押す", um);
    fig("<b>通知</b>ベルを押す", buildNotif(true));
    fig("<b>全体検索</b>「みどり」と入力したとき", buildSearch(true));
    var rm = buildCtx("", recMenuItems(), true);
    fig("<b>操作記録</b>「● 記録中」を押す", rm);

    /* アプリの骨組みのヘッダーで実際に開く */
    var openPop = null;
    function closePop() { if (openPop) { openPop.el.remove(); openPop.btn.setAttribute("aria-expanded", "false"); openPop = null; } }
    function place(node, btn, alignRight) {
      document.body.appendChild(node);
      var r = btn.getBoundingClientRect(), w = node.offsetWidth;
      node.style.top = (r.bottom + 6) + "px";
      node.style.left = Math.max(8, Math.min(alignRight ? r.right - w : r.left, innerWidth - w - 8)) + "px";
    }
    function toggle(btn, make, alignRight) {
      var was = openPop && openPop.btn === btn;
      closePop(); closeCtx();
      if (was) return;
      var node = make();
      place(node, btn, alignRight);
      btn.setAttribute("aria-expanded", "true");
      openPop = { el: node, btn: btn };
    }
    var bell = document.getElementById("hdr-bell"), user = document.getElementById("hdr-user"), rec = document.getElementById("hdr-rec"), gs = document.getElementById("gsearch");
    bell.addEventListener("click", function (e) { e.stopPropagation(); toggle(bell, function () { return buildNotif(false); }, true); });
    user.addEventListener("click", function (e) {
      e.stopPropagation(); closePop();
      var r = user.getBoundingClientRect();
      openCtx("", userMenuItems(), r.right - 264, r.bottom + 6, user);
      if (ctxOpen) { ctxOpen.insertAdjacentHTML("afterbegin", USER_HEAD); placeMenu(ctxOpen, r.right - 264, r.bottom + 6); }
    });
    rec.addEventListener("click", function (e) { e.stopPropagation(); closePop(); var r = rec.getBoundingClientRect(); openCtx("", recMenuItems(), r.right - 264, r.bottom + 6, rec); });
    gs.addEventListener("focus", function () { if (!openPop || openPop.btn !== gs) toggle(gs, function () { return buildSearch(false); }, false); });
    gs.addEventListener("keydown", function (e) { if (e.key === "Escape") { closePop(); gs.blur(); } });
    document.addEventListener("keydown", function (e) { if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); gs.scrollIntoView({ block: "center" }); gs.focus(); } if (e.key === "Escape") closePop(); });
    document.addEventListener("mousedown", function (e) { if (openPop && !openPop.el.contains(e.target) && e.target !== openPop.btn && !openPop.btn.contains(e.target)) closePop(); });
    window.addEventListener("scroll", function () { if (openPop) closePop(); }, true);
  })();

  /* ---------- 離脱確認・競合 ---------- */
  function createLeave(o) {
    var el = document.createElement("div");
    el.className = "modal"; el.style.width = "480px";
    el.setAttribute("role", "alertdialog"); el.setAttribute("aria-labelledby", "lv-t");
    el.innerHTML = '<div class="modal-head"><h4 id="lv-t">' + ic("alert-fill", "warn") + "<span>保存していない変更があります</span></h4>" + '<button type="button" class="icon-btn" data-act="back" aria-label="閉じる">' + ic("close-line") + "</button></div>" +
      '<div class="modal-body"><p style="margin:0">受注 <b style="font-family:var(--font-mono)">O-0101</b> の次の変更は、まだ保存されていません。</p><ul class="chg"><li>明細 2 行目の数量 <b>8 → 10</b></li><li>納期 <b>12/10 → 12/12</b></li><li>備考</li></ul><p style="margin:8px 0 0;font-size:var(--fs-label);color:var(--color-text-muted)">保存せずに移動すると、これらの変更は消えます。</p></div>' +
      '<div class="modal-foot"><span class="status"></span><button type="button" class="btn" data-act="back">このページに戻る</button><button type="button" class="btn danger-ghost" data-act="discard">保存せずに移動</button><button type="button" class="btn primary" data-act="save">保存して移動</button></div>';
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-act]"); if (b && o.onAct) o.onAct(b.dataset.act); });
    el.focusFirst = function () { el.querySelector('[data-act="save"]').focus(); };
    return el;
  }
  function createConflict(o) {
    var el = document.createElement("div");
    el.className = "modal"; el.style.width = "720px";
    el.setAttribute("role", "alertdialog"); el.setAttribute("aria-labelledby", "cf2-t");
    el.innerHTML = '<div class="modal-head"><h4 id="cf2-t">' + ic("git-merge-fill", "err") + "<span>ほかの人が先にこの受注を変更しました</span></h4>" + '<button type="button" class="icon-btn" data-act="close" aria-label="閉じる">' + ic("close-line") + "</button></div>" +
      '<div class="modal-body"><div class="conflict-meta"><span>最新: <b>佐藤</b> さんが <b>11:42</b> に保存</span><span>あなた: <b>11:30</b> に開いて編集</span><span>受注 <b style="font-family:var(--font-mono)">O-0101</b></span></div>' +
      '<table class="diff"><colgroup><col style="width:24%"><col><col><col style="width:110px"></colgroup><thead><tr><th>項目</th><th>あなたの変更</th><th>最新（佐藤さん）</th><th></th></tr></thead><tbody>' +
      '<tr class="both"><td>納期</td><td>2026/12/12（土）</td><td>2026/12/14（月）</td><td><span class="badge danger tag">競合</span></td></tr>' +
      '<tr class="both"><td>明細 2 の数量</td><td>10 台</td><td>12 台</td><td><span class="badge danger tag">競合</span></td></tr>' +
      '<tr><td>件名</td><td class="nil">（変更なし）</td><td>スモークテスト更新（追加分）</td><td><span class="badge info tag">最新のみ</span></td></tr>' +
      '<tr><td>備考</td><td>12/10 午前着で手配</td><td class="nil">（変更なし）</td><td><span class="badge neutral tag">あなたのみ</span></td></tr>' +
      "</tbody></table></div>" +
      '<div class="modal-foot"><span class="status">上書き保存はできません</span><button type="button" class="btn" data-act="close">閉じる</button><button type="button" class="btn" data-act="copy">' + ic("file-copy-fill", "sm") + '自分の変更をコピー</button><button type="button" class="btn primary" data-act="reload">' + ic("refresh-line", "sm") + "最新を読み込んで入れ直す</button></div>";
    el.addEventListener("click", function (e) { var b = e.target.closest("[data-act]"); if (b && o.onAct) o.onAct(b.dataset.act); });
    el.focusFirst = function () { el.querySelector('[data-act="reload"]').focus(); };
    return el;
  }
  document.getElementById("stage-leave").appendChild(createLeave({}));
  document.getElementById("stage-conflict").appendChild(createConflict({}));
  document.getElementById("open-leave").addEventListener("click", function () {
    var btn = this;
    openOverlay(function (close) {
      var m = createLeave({ onAct: function (a) { close(); if (a === "save") showToast({ type: "success", title: "受注 O-0101 を保存しました", msg: "見本のため画面は移動しません。" }); else if (a === "discard") showToast({ type: "info", title: "変更を保存せずに移動しました", msg: "見本のため画面は移動しません。" }); } });
      m.closeOnBackdrop = false;
      return m;
    }, btn);
  });
  document.getElementById("open-conflict").addEventListener("click", function () {
    var btn = this;
    openOverlay(function (close) {
      var m = createConflict({ onAct: function (a) { if (a === "copy") { showToast({ type: "success", title: "自分の変更をコピーしました", msg: "納期・明細 2 の数量・備考" }); return; } close(); if (a === "reload") showToast({ type: "info", title: "最新の内容を読み込みました", msg: "あなたの変更は画面の右に並べて表示します（見本）。" }); } });
      m.closeOnBackdrop = false;
      return m;
    }, btn);
  });

  /* ---------- 帳票 ---------- */
  (function () {
    var paper = document.getElementById("paper"), zoom = 100, page = 1, pages = 3;
    document.querySelectorAll("[data-paper]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-paper]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        paper.classList.toggle("land", b.dataset.paper === "land");
        pages = b.dataset.paper === "land" ? 2 : 3; page = Math.min(page, pages); pg();
      });
    });
    function pg() {
      document.getElementById("rp-no").textContent = page + " / " + pages;
      document.getElementById("paper-page").textContent = page + " / " + pages + " ページ";
      document.getElementById("rp-prev").disabled = page <= 1;
      document.getElementById("rp-next").disabled = page >= pages;
    }
    document.getElementById("rp-prev").addEventListener("click", function () { page--; pg(); });
    document.getElementById("rp-next").addEventListener("click", function () { page++; pg(); });
    function z() { paper.style.zoom = zoom / 100; document.getElementById("rz-val").textContent = zoom + "%"; document.getElementById("rz-out").disabled = zoom <= 50; document.getElementById("rz-in").disabled = zoom >= 150; }
    document.getElementById("rz-out").addEventListener("click", function () { zoom -= 25; z(); });
    document.getElementById("rz-in").addEventListener("click", function () { zoom += 25; z(); });
    var zr = document.getElementById("r-zero");
    zr.addEventListener("change", function () { zr.nextElementSibling.textContent = zr.checked ? "出す" : "出さない"; });
    document.getElementById("rmenu").addEventListener("click", function (e) {
      var f = e.target.closest(".fav"); if (!f) return;
      e.preventDefault(); e.stopPropagation();
      var on = !f.classList.contains("on");
      f.classList.toggle("on", on); f.setAttribute("aria-pressed", String(on));
      f.querySelector("use").setAttribute("href", on ? "#ri-star-fill" : "#ri-star-line");
    });
    var q = document.getElementById("rmenu-q");
    q.addEventListener("input", function () {
      var v = q.value.trim();
      document.querySelectorAll("#rmenu li").forEach(function (li) { li.hidden = !!v && li.textContent.indexOf(v) < 0; });
    });
    pg(); z();
  })();

  /* ---------- ログイン・パスワード変更 ---------- */
  (function () {
    document.querySelectorAll("[data-eye]").forEach(function (b) {
      b.addEventListener("click", function () {
        var inp = document.getElementById(b.dataset.eye), show = inp.type === "password";
        inp.type = show ? "text" : "password";
        b.setAttribute("aria-pressed", String(show));
        b.setAttribute("aria-label", show ? "パスワードを隠す" : "パスワードを表示");
        b.querySelector("use").setAttribute("href", show ? "#ri-eye-off-line" : "#ri-eye-line");
      });
    });
    var err = document.getElementById("login-err"), eb = document.getElementById("login-err-btn");
    eb.addEventListener("click", function () { var on = !err.classList.contains("show"); err.classList.toggle("show", on); eb.textContent = on ? "エラーを消す" : "エラーを表示"; });
    document.getElementById("login-form").addEventListener("submit", function (e) { e.preventDefault(); err.classList.add("show"); eb.textContent = "エラーを消す"; });
    var nw = document.getElementById("pw-new"), nw2 = document.getElementById("pw-new2"), sub = document.getElementById("pw-submit");
    function check() {
      var v = nw.value, r = { len: v.length >= 8, num: !!v && !/^\d+$/.test(v), id: !!v && v.toLowerCase().indexOf("admin") < 0 && v.indexOf("管理者") < 0, match: !!v && v === nw2.value };
      var all = true;
      document.querySelectorAll("#pw-rules li").forEach(function (li) {
        var ok = r[li.dataset.rule]; if (!ok) all = false;
        li.classList.toggle("ok", ok);
        li.querySelector("use").setAttribute("href", ok ? "#ri-checkbox-circle-fill" : "#ri-checkbox-blank-circle-line");
      });
      sub.disabled = !all;
    }
    nw.addEventListener("input", check); nw2.addEventListener("input", check);
    document.getElementById("pw-form").addEventListener("submit", function (e) { e.preventDefault(); showToast({ type: "success", title: "パスワードを変更しました", msg: "見本のため実際には変更されません。" }); });
  })();

  /* 仕様書の中に置く見本（その場で操作できる） */
  document.getElementById("stage-cal").appendChild(createCalendar({ mode: "single", title: "納期を選ぶ", value: "2026-12-10", min: "2026-11-30" }));
  document.getElementById("stage-cal").appendChild(createCalendar({ mode: "range", title: "売上日の期間を選ぶ", from: "2026-11-01", to: "2026-11-30" }));
  document.getElementById("stage-picker").appendChild(createPicker({}));

  /* 実際に開く */
  var dfSingle = document.getElementById("df-single");
  document.getElementById("df-single-btn").addEventListener("click", function () {
    var btn = this;
    openOverlay(function (close) {
      return createCalendar({ mode: "single", title: "納期を選ぶ", value: isoFromField(dfSingle.value), min: "2026-11-30", onCancel: close, onDone: function (d) { if (d) dfSingle.value = fmtDate(d); close(); } });
    }, btn);
  });
  document.getElementById("df-range-btn").addEventListener("click", function () {
    var btn = this, f = document.getElementById("df-from"), t = document.getElementById("df-to");
    openOverlay(function (close) {
      return createCalendar({ mode: "range", title: "売上日の期間を選ぶ", from: isoFromField(f.value), to: isoFromField(t.value), onCancel: close, onDone: function (r) { if (r.from) f.value = fmtDate(r.from); t.value = r.to ? fmtDate(r.to) : ""; close(); } });
    }, btn);
  });
  document.getElementById("open-picker").addEventListener("click", function () {
    var btn = this;
    openOverlay(function (close) { return createPicker({ onCancel: close, onDone: function (c) { close(); toast(c[0] + " " + c[1] + " を選びました"); } }); }, btn);
  });
  document.getElementById("open-form-modal").addEventListener("click", function () {
    var btn = this;
    openOverlay(function (close) { return createForm({ onCancel: close, onDone: function () { close(); toast("入金を登録しました（見本のため保存はされません）"); } }); }, btn);
  });
})();
