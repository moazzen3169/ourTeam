/* App — vanilla JS mirror of the React menu app (tabs, rails, sheet, cart) */
(function () {
  const { categories, dishes, finalPrice, restaurant } = window.MenuData;
  const T = window.I18n;
  const $ = (s) => document.querySelector(s);
  const app = $("#app");

  const state = {
    tab: "menu",
    category: "all",
    query: "",
    loading: true,
    cart: JSON.parse(localStorage.getItem("menu.cart") || "[]"),
    sheet: { dishId: null, quantity: 1, options: [], note: "" },
  };

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const dishById = (id) => dishes.find((d) => d.id === id);
  const saveCart = () => localStorage.setItem("menu.cart", JSON.stringify(state.cart));
  const cartCount = () => state.cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = () => state.cart.reduce((s, i) => s + i.quantity * i.unitPrice, 0);

  const icon = (name, cls) => `<i data-lucide="${name}" class="${cls || "size-4"}"></i>`;

  const TONES = {
    neutral: "bg-muted text-muted-foreground",
    primary: "bg-primary-soft text-primary",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning-foreground",
    danger: "bg-muted text-destructive",
  };
  const badge = (text, tone) =>
    `<span class="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold leading-5 ${TONES[tone || "neutral"]}">${text}</span>`;

  /* ---------- Top bar ---------- */
  function topBar() {
    const current = T.LANGS.find((l) => l.code === T.lang);
    return `
      <header class="sticky top-0 z-30 bg-[#ffffff] backdrop-blur-sm hairline border-x-0 border-t-0">
        <div class="flex items-center gap-3 px-4 pt-4">
          <div class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-secondary-foreground" aria-hidden="true">
            ${icon("utensils-crossed", "size-5")}
          </div>
          <div class="min-w-0 flex-1">
            <h1 class="truncate text-base font-bold leading-tight">${esc(T.loc(restaurant.name))}</h1>
            <p class="mt-0.5 text-xs text-muted-foreground">${T.tr("table")} ${T.num(restaurant.table)}</p>
          </div>
          <div class="relative">
            <button type="button" data-action="lang-toggle" aria-label="${T.tr("language")}"
              class="inline-flex h-11 min-w-11 items-center gap-1 rounded-xl px-3 text-sm font-semibold hairline transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              ${current.short}${icon("chevron-down", "size-4 text-muted-foreground")}
            </button>
            <ul id="lang-menu" class="absolute end-0 top-12 z-40 hidden min-w-40 overflow-hidden rounded-xl bg-card p-1 shadow-raised hairline">
              ${T.LANGS.map(
                (l) => `<li><button type="button" data-action="set-lang" data-lang="${l.code}"
                  class="flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-muted">
                  ${l.label}${l.code === T.lang ? icon("check", "size-4 text-primary") : ""}</button></li>`,
              ).join("")}
            </ul>
          </div>
        </div>
        <div class="px-4 pb-3 pt-3">
          <div class="relative bg-[#F3F4F7] rounded-4xl">
            <span class="pointer-events-none absolute top-1/2 size-4 -translate-y-1/2 text-muted-foreground start-3.5">${icon("search", "size-4")}</span>
            <input id="search" type="search" value="${esc(state.query)}" aria-label="${T.tr("searchPlaceholder")}" placeholder="${T.tr("searchPlaceholder")}"
              class="h-12 w-full rounded-full bg-muted ps-10 pe-4 text-sm text-foreground placeholder:text-muted-foreground hairline border-transparent transition-colors focus:bg-card focus:border-ring focus-visible:outline-none" />
          </div>
        </div>
      </header>`;
  }

  /* ---------- Category tabs ---------- */
  function categoryTabs() {
    const items = [{ id: "all", label: T.tr("allItems") }].concat(
      categories.map((c) => ({ id: c.id, label: T.loc(c.name) })),
    );
    return `
      <nav aria-label="${T.tr("menu")}" class="sticky top-[132px] z-20 bg-[#ffffffba] backdrop-blur-sm hairline border-x-0 border-t-0">
        <div class="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3">
          ${items
            .map((i) => {
              const active = i.id === state.category;
              return `<button type="button" data-action="category" data-id="${i.id}" ${active ? 'aria-current="true"' : ""}
                class="h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active ? "bg-secondary text-secondary-foreground" : "bg-card text-muted-foreground hairline hover:text-foreground"
                }">${esc(i.label)}</button>`;
            })
            .join("")}
        </div>
      </nav>`;
  }

  /* ---------- Cards & rails ---------- */
  function dishCard(d) {
    const discounted = Boolean(d.discountPercent);
    return `
      <article class="rounded-2xl bg-card p-3 shadow-card hairline ${d.available ? "" : "opacity-70"}">
        <div class="flex gap-3">
          <button type="button" data-action="open-dish" data-id="${d.id}" aria-label="${esc(T.loc(d.name))}"
            class="relative size-24 shrink-0 overflow-hidden rounded-xl bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <img src="${d.image}" alt="${esc(T.loc(d.name))}" loading="lazy" class="size-full object-cover transition-transform duration-200 hover:scale-[1.03]" />
          </button>
          <div class="min-w-0 flex-1">
            <div class="flex items-start gap-2">
              <button type="button" data-action="open-dish" data-id="${d.id}" class="min-w-0 flex-1 rounded-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <h3 class="truncate text-[15px] font-bold leading-6">${esc(T.loc(d.name))}</h3>
              </button>
              ${d.chefPick ? badge(T.tr("chef"), "primary") : ""}
              ${discounted ? badge(`${T.num(d.discountPercent)}% ${T.tr("off")}`, "danger") : ""}
            </div>
            <p class="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">${esc(T.loc(d.description))}</p>
            <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
              <span class="inline-flex items-center gap-1">${icon("clock", "size-3.5")}${T.num(d.prepMinutes)} ${T.tr("min")}</span>
              <span class="inline-flex items-center gap-1">${icon("star", "size-3.5")}${T.num(d.popularity)}%</span>
              ${d.popularity >= 85 ? `<span class="inline-flex items-center gap-1 text-primary">${icon("flame", "size-3.5")}${T.tr("popular")}</span>` : ""}
              ${d.available ? badge(T.tr("available"), "success") : badge(T.tr("soldOut"), "warning")}
            </div>
            <div class="mt-3 flex items-center justify-between gap-2">
              <div class="min-w-0">
                ${discounted ? `<div class="text-[11px] text-muted-foreground line-through">${T.price(d.price)}</div>` : ""}
                <div class="truncate text-sm font-bold">${T.price(finalPrice(d))}</div>
              </div>
              <button type="button" data-action="open-dish" data-id="${d.id}" ${d.available ? "" : "disabled"}
                class="inline-flex h-11 min-w-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                ${icon("plus", "size-4")}${T.tr("add")}
              </button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function rail(id, title, list, tone, tagText, metaHtml) {
    if (!list.length) return "";
    return `
      <section class="pt-5" aria-labelledby="${id}-heading">
        <div class="flex items-center justify-between px-4">
          <h2 id="${id}-heading" class="text-[17px] font-bold">${title}</h2>
          <span class="text-muted-foreground rtl:rotate-180">${icon("arrow-right", "size-4")}</span>
        </div>
        <div class="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
          ${list
            .map(
              (d) => `<button type="button" data-action="open-dish" data-id="${d.id}"
              class="w-[248px] shrink-0 snap-start overflow-hidden rounded-2xl bg-card text-start shadow-card hairline transition-transform duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <div class="relative aspect-[16/10] bg-muted">
                <img src="${d.image}" alt="${esc(T.loc(d.name))}" loading="lazy" class="size-full object-cover" />
                <span class="absolute top-3 start-3">${badge(typeof tagText === "function" ? tagText(d) : tagText, tone)}</span>
              </div>
              <div class="p-3">
                <h3 class="truncate text-sm font-bold">${esc(T.loc(d.name))}</h3>
                <p class="mt-1 line-clamp-1 text-xs text-muted-foreground">${esc(T.loc(d.description))}</p>
                <div class="mt-2.5 flex items-center justify-between">
                  <span class="text-sm font-bold">${T.price(finalPrice(d))}</span>
                  ${metaHtml(d)}
                </div>
              </div>
            </button>`,
            )
            .join("")}
        </div>
      </section>`;
  }

  /* ---------- Tabs content ---------- */
  const skeleton = () => `
    <div class="px-4 pt-6" aria-hidden="true">
      <div class="h-5 w-32 animate-pulse rounded-md bg-muted"></div>
      <div class="mt-3 flex gap-3 overflow-hidden">
        <div class="h-44 w-[248px] shrink-0 animate-pulse rounded-2xl bg-muted"></div>
        <div class="h-44 w-[248px] shrink-0 animate-pulse rounded-2xl bg-muted"></div>
      </div>
      <div class="mt-8 space-y-3">
        ${[0, 1, 2, 3].map(() => `<div class="h-32 w-full animate-pulse rounded-2xl bg-muted"></div>`).join("")}
      </div>
    </div>`;

  function filteredDishes() {
    const q = state.query.trim().toLowerCase();
    return dishes.filter((d) => {
      const inCategory = state.category === "all" || d.category === state.category;
      const inQuery =
        !q ||
        Object.values(d.name).some((n) => n.toLowerCase().includes(q)) ||
        Object.values(d.description).some((n) => n.toLowerCase().includes(q));
      return inCategory && inQuery;
    });
  }

  function menuTab() {
    if (state.loading) return topBar() + categoryTabs() + skeleton();
    const list = filteredDishes();
    const showRails = !state.query && state.category === "all";
    return (
      topBar() +
      categoryTabs() +
      (showRails
        ? rail(
            "chef",
            T.tr("chefPicks"),
            dishes.filter((d) => d.chefPick),
            "primary",
            T.tr("chef"),
            (d) => `<span class="inline-flex items-center gap-1 text-[11px] text-muted-foreground">${icon("clock", "size-3.5")}${T.num(d.prepMinutes)} ${T.tr("min")}</span>`,
          ) +
          rail(
            "offer",
            T.tr("offers"),
            dishes.filter((d) => d.discountPercent),
            "danger",
            (d) => `${T.num(d.discountPercent)}% ${T.tr("off")}`,
            (d) => `<span class="text-[11px] text-muted-foreground line-through">${T.price(d.price)}</span>`,
          )
        : "") +
      `<section class="px-4 pt-6" aria-labelledby="menu-heading">
        <h2 id="menu-heading" class="text-[17px] font-bold">${T.tr("menu")}</h2>
        <div class="mt-3 space-y-3">${list.map(dishCard).join("")}</div>
        ${
          list.length
            ? ""
            : `<div class="mt-6 rounded-2xl bg-card p-8 text-center shadow-card hairline">
                <p class="text-sm font-bold">${T.tr("noResults")}</p>
                <p class="mt-1 text-xs text-muted-foreground">${T.tr("noResultsHint")}</p>
              </div>`
        }
      </section>`
    );
  }

  const simplePage = (title, body) => `
    <section class="px-4 pt-8">
      <h1 class="text-2xl font-bold">${title}</h1>
      <div class="mt-4 space-y-4">${body}</div>
    </section>`;

  function cartTab() {
    const count = cartCount();
    return simplePage(
      T.tr("cart"),
      `<div class="rounded-2xl bg-card p-6 shadow-card hairline">
        ${
          count
            ? `<p class="text-sm text-muted-foreground">${T.num(count)} ${T.tr("items")}</p>
               <p class="mt-1 text-xl font-bold">${T.price(cartTotal())}</p>
               <button type="button" data-action="open-cart"
                 class="mt-5 inline-flex h-13 min-h-12 w-full items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground transition-transform duration-150 active:scale-[0.99]">${T.tr("viewCart")}</button>`
            : `<div class="text-center"><p class="text-sm font-bold">${T.tr("emptyCart")}</p>
               <p class="mt-1 text-xs text-muted-foreground">${T.tr("emptyCartHint")}</p></div>`
        }
      </div>`,
    );
  }

  function profileTab() {
    return simplePage(
      T.tr("profile"),
      `<div class="rounded-2xl bg-card p-5 shadow-card hairline">
        <p class="text-sm font-bold">${esc(T.loc(restaurant.name))}</p>
        <p class="mt-1 text-xs text-muted-foreground">${T.tr("profileHint")}</p>
      </div>
      <div class="rounded-2xl bg-card p-2 shadow-card hairline">
        <p class="flex items-center gap-2 px-3 py-2 text-xs font-bold text-muted-foreground">${icon("languages", "size-4")}${T.tr("language")}</p>
        <ul>
          ${T.LANGS.map((l) => {
            const active = l.code === T.lang;
            return `<li><button type="button" data-action="set-lang" data-lang="${l.code}"
              class="flex min-h-12 w-full items-center justify-between rounded-xl px-3 text-sm font-semibold transition-colors ${active ? "bg-primary-soft text-primary" : "hover:bg-muted"}">
              ${l.label}${active ? icon("check", "size-4") : ""}</button></li>`;
          }).join("")}
        </ul>
      </div>`,
    );
  }

  function bottomNav() {
    const items = [
      { id: "menu", label: T.tr("menu"), icon: "layout-grid" },
      { id: "orders", label: T.tr("orders"), icon: "clipboard-list" },
      { id: "cart", label: T.tr("cart"), icon: "shopping-bag" },
      { id: "profile", label: T.tr("profile"), icon: "user" },
    ];
    const count = cartCount();
    return `
      <nav aria-label="${T.tr("menu")}" class="fixed inset-x-0 bottom-0 z-40 mx-auto max-w-[430px] bg-card backdrop-blur-sm hairline border-x-0 border-b-0">
        <ul class="flex items-stretch">
          ${items
            .map(
              (i) => `<li class="flex-1"><button type="button" data-action="tab" data-id="${i.id}" ${state.tab === i.id ? 'aria-current="page"' : ""}
              class="relative flex min-h-16 w-full flex-col items-center justify-center gap-1 pb-1 pt-2 text-[11px] font-semibold transition-colors duration-150 ${
                state.tab === i.id ? "text-primary" : "text-muted-foreground"
              }">
              <span class="relative" aria-hidden="true">${icon(i.icon, "size-5")}
                ${i.id === "cart" && count ? `<span class="absolute -top-1.5 -end-2 rounded-full bg-primary px-1.5 text-[10px] leading-4 text-primary-foreground">${T.num(count)}</span>` : ""}
              </span>${i.label}</button></li>`,
            )
            .join("")}
        </ul>
      </nav>`;
  }

  function cartButton() {
    const count = cartCount();
    if (!count || state.tab === "cart") return "";
    return `
      <button type="button" data-action="open-cart"
        class="fixed bottom-20 z-40 inline-flex h-14 items-center gap-3 rounded-full bg-secondary px-5 text-sm font-bold text-secondary-foreground shadow-raised transition-transform duration-150 active:scale-[0.98] start-1/2 -translate-x-1/2 rtl:translate-x-1/2">
        ${icon("shopping-bag", "size-5")}
        <span>${T.num(count)} ${T.tr("items")}</span>
        <span class="opacity-60">•</span>
        <span>${T.price(cartTotal())}</span>
      </button>`;
  }

  /* ---------- Dish sheet ---------- */
  function openSheet(id) {
    state.sheet = { dishId: id, quantity: 1, options: [], note: "" };
    renderSheet();
    showSheet("#sheet", "#sheet-overlay");
  }

  function sheetUnitPrice(d) {
    const extras = d.options
      .filter((o) => state.sheet.options.includes(o.id))
      .reduce((s, o) => s + o.extra, 0);
    return finalPrice(d) + extras;
  }

  function metric(ic, label, value) {
    return `<div class="rounded-xl bg-muted p-3 text-center">
      <dt class="flex items-center justify-center gap-1 text-[11px] text-muted-foreground">${icon(ic, "size-4")}${label}</dt>
      <dd class="mt-1 text-sm font-bold">${value}</dd>
    </div>`;
  }

  function renderSheet() {
    const d = dishById(state.sheet.dishId);
    if (!d) return;
    const unit = sheetUnitPrice(d);
    $("#sheet").innerHTML = `
      <div class="mx-auto mt-3 h-1.5 w-12 rounded-full bg-border"></div>
      <div class="max-h-[calc(92vh-120px)] overflow-y-auto pb-6">
        <div class="relative mt-3 aspect-[16/11] w-full bg-muted">
          <img src="${d.image}" alt="${esc(T.loc(d.name))}" class="size-full object-cover" />
          <button type="button" data-action="close-sheet" aria-label="${T.tr("close")}"
            class="absolute top-3 end-3 inline-flex size-10 items-center justify-center rounded-full bg-card shadow-raised">${icon("x", "size-4")}</button>
        </div>
        <div class="px-5 pt-4">
          <div class="flex flex-wrap items-center gap-2">
            ${d.chefPick ? badge(T.tr("chef"), "primary") : ""}
            ${d.discountPercent ? badge(`${T.num(d.discountPercent)}% ${T.tr("off")}`, "danger") : ""}
            ${d.available ? badge(T.tr("available"), "success") : badge(T.tr("soldOut"), "warning")}
          </div>
          <h2 class="mt-3 text-xl font-bold leading-8">${esc(T.loc(d.name))}</h2>
          <p class="mt-2 text-sm leading-6 text-muted-foreground">${esc(T.loc(d.description))}</p>
          <dl class="mt-5 grid grid-cols-3 gap-2">
            ${metric("clock", T.tr("prepTime"), `${T.num(d.prepMinutes)} ${T.tr("min")}`)}
            ${metric("flame", T.tr("calories"), T.num(d.calories))}
            ${metric("star", T.tr("popular"), `${T.num(d.popularity)}%`)}
          </dl>
          <section class="mt-6"><h3 class="text-sm font-bold">${T.tr("ingredients")}</h3>
            <p class="mt-2 text-sm leading-6 text-muted-foreground">${esc(T.loc(d.ingredients))}</p></section>
          <section class="mt-6"><h3 class="text-sm font-bold">${T.tr("allergens")}</h3>
            <div class="mt-2 flex flex-wrap gap-2">${d.allergens.length ? d.allergens.map((a) => badge(esc(T.loc(a)), "warning")).join("") : badge("—", "success")}</div></section>
          ${
            d.options.length
              ? `<section class="mt-6"><h3 class="text-sm font-bold">${T.tr("customize")}</h3>
                  <div class="mt-2 space-y-2">${d.options
                    .map((o) => {
                      const active = state.sheet.options.includes(o.id);
                      return `<button type="button" data-action="toggle-option" data-id="${o.id}" aria-pressed="${active}"
                        class="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-4 text-sm transition-colors hairline ${active ? "border-primary bg-primary-soft" : "bg-card hover:bg-muted"}">
                        <span class="flex items-center gap-2 font-semibold">
                          <span class="inline-flex size-5 items-center justify-center rounded-md hairline ${active ? "border-primary bg-primary text-primary-foreground" : ""}">${active ? icon("check", "size-3.5") : ""}</span>
                          ${esc(T.loc(o.label))}
                        </span>
                        <span class="text-xs text-muted-foreground">${o.extra ? `+ ${T.price(o.extra)}` : "—"}</span>
                      </button>`;
                    })
                    .join("")}</div></section>`
              : ""
          }
          <section class="mt-6"><h3 class="text-sm font-bold">${T.tr("notes")}</h3>
            <textarea id="sheet-note" rows="3" placeholder="${T.tr("notesPlaceholder")}"
              class="mt-2 w-full resize-none rounded-xl bg-muted p-3 text-sm hairline border-transparent transition-colors focus:border-ring focus:bg-card focus-visible:outline-none">${esc(state.sheet.note)}</textarea></section>
        </div>
      </div>
      <div class="bg-card px-5 pb-5 pt-4 hairline border-x-0 border-b-0">
        <div class="flex items-center gap-3">
          <div class="flex h-13 items-center gap-1 rounded-xl bg-muted p-1">
            <button type="button" data-action="qty" data-step="-1" aria-label="${T.tr("quantity")}" ${state.sheet.quantity <= 1 ? "disabled" : ""}
              class="inline-flex size-11 items-center justify-center rounded-lg bg-card shadow-card disabled:opacity-40">${icon("minus", "size-4")}</button>
            <span class="w-9 text-center text-sm font-bold" aria-live="polite">${T.num(state.sheet.quantity)}</span>
            <button type="button" data-action="qty" data-step="1" aria-label="${T.tr("quantity")}"
              class="inline-flex size-11 items-center justify-center rounded-lg bg-card shadow-card">${icon("plus", "size-4")}</button>
          </div>
          <button type="button" data-action="add-to-cart" ${d.available ? "" : "disabled"}
            class="inline-flex h-13 min-h-12 flex-1 flex-col items-center justify-center rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition-transform duration-150 active:scale-[0.99] disabled:bg-muted disabled:text-muted-foreground">
            <span>${T.tr("addToCart")}</span>
            <span class="text-[11px] font-semibold opacity-90">${T.price(unit * state.sheet.quantity)}</span>
          </button>
        </div>
      </div>`;
    window.lucide.createIcons();
  }

  /* ---------- Cart sheet ---------- */
  function renderCartSheet() {
    const rows = state.cart
      .map((item, index) => {
        const d = dishById(item.dishId);
        if (!d) return "";
        const opts = d.options.filter((o) => item.options.includes(o.id)).map((o) => T.loc(o.label));
        return `<li class="flex gap-3 rounded-2xl bg-card p-3 shadow-card hairline">
          <img src="${d.image}" alt="${esc(T.loc(d.name))}" class="size-16 shrink-0 rounded-xl object-cover" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-bold">${esc(T.loc(d.name))}</p>
            ${opts.length ? `<p class="mt-0.5 truncate text-[11px] text-muted-foreground">${esc(opts.join(" • "))}</p>` : ""}
            ${item.note ? `<p class="mt-0.5 truncate text-[11px] text-muted-foreground">${esc(item.note)}</p>` : ""}
            <div class="mt-2 flex items-center justify-between gap-2">
              <span class="text-sm font-bold">${T.price(item.unitPrice * item.quantity)}</span>
              <div class="flex items-center gap-1 rounded-xl bg-muted p-1">
                <button type="button" data-action="cart-qty" data-index="${index}" data-step="-1" aria-label="${T.tr("quantity")}"
                  class="inline-flex size-9 items-center justify-center rounded-lg bg-card shadow-card">${icon(item.quantity > 1 ? "minus" : "trash-2", "size-4")}</button>
                <span class="w-7 text-center text-sm font-bold">${T.num(item.quantity)}</span>
                <button type="button" data-action="cart-qty" data-index="${index}" data-step="1" aria-label="${T.tr("quantity")}"
                  class="inline-flex size-9 items-center justify-center rounded-lg bg-card shadow-card">${icon("plus", "size-4")}</button>
              </div>
            </div>
          </div>
        </li>`;
      })
      .join("");

    $("#cart-sheet").innerHTML = `
      <div class="mx-auto mt-3 h-1.5 w-12 rounded-full bg-border"></div>
      <div class="flex items-center justify-between px-5 pt-4">
        <h2 class="text-lg font-bold">${T.tr("cart")}</h2>
        <button type="button" data-action="close-cart" aria-label="${T.tr("close")}"
          class="inline-flex size-10 items-center justify-center rounded-full bg-muted">${icon("x", "size-4")}</button>
      </div>
      <div class="max-h-[52vh] overflow-y-auto px-5 py-4">
        ${
          state.cart.length
            ? `<ul class="space-y-3">${rows}</ul>`
            : `<div class="rounded-2xl bg-card p-8 text-center shadow-card hairline">
                <p class="text-sm font-bold">${T.tr("emptyCart")}</p>
                <p class="mt-1 text-xs text-muted-foreground">${T.tr("emptyCartHint")}</p></div>`
        }
      </div>
      <div class="bg-card px-5 pb-5 pt-4 hairline border-x-0 border-b-0">
        <div class="flex items-center justify-between text-sm">
          <span class="text-muted-foreground">${T.tr("total")}</span>
          <span class="text-lg font-bold">${T.price(cartTotal())}</span>
        </div>
        <button type="button" data-action="place-order" ${state.cart.length ? "" : "disabled"}
          class="mt-4 inline-flex h-13 min-h-12 w-full items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground transition-transform duration-150 active:scale-[0.99] disabled:bg-muted disabled:text-muted-foreground">
          ${T.tr("placeOrder")}
        </button>
      </div>`;
    window.lucide.createIcons();
  }

  /* ---------- Sheet animation helpers ---------- */
  function showSheet(sheetSel, overlaySel) {
    const sheet = $(sheetSel);
    const overlay = $(overlaySel);
    overlay.classList.remove("hidden");
    sheet.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      overlay.classList.remove("opacity-0");
      sheet.classList.remove("translate-y-full");
    });
  }

  function hideSheet(sheetSel, overlaySel) {
    const sheet = $(sheetSel);
    const overlay = $(overlaySel);
    overlay.classList.add("opacity-0");
    sheet.classList.add("translate-y-full");
    document.body.style.overflow = "";
    setTimeout(() => {
      overlay.classList.add("hidden");
      sheet.classList.add("hidden");
    }, 280);
  }

  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  /* ---------- Render ---------- */
  function render() {
    const body =
      state.tab === "menu"
        ? menuTab()
        : state.tab === "orders"
          ? simplePage(
              T.tr("orders"),
              `<div class="rounded-2xl bg-card p-8 text-center shadow-card hairline">
                <p class="text-sm text-muted-foreground">${T.tr("ordersEmpty")}</p></div>`,
            )
          : state.tab === "cart"
            ? cartTab()
            : profileTab();

    app.innerHTML = `<main>${body}</main>${cartButton()}${bottomNav()}`;
    window.lucide.createIcons();
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    const langMenu = $("#lang-menu");
    if (langMenu && !e.target.closest("#lang-menu") && !e.target.closest('[data-action="lang-toggle"]')) {
      langMenu.classList.add("hidden");
    }
    if (!btn) return;
    const a = btn.dataset.action;

    if (a === "tab") {
      state.tab = btn.dataset.id;
      render();
      window.scrollTo({ top: 0 });
    } else if (a === "category") {
      state.category = btn.dataset.id;
      render();
    } else if (a === "lang-toggle") {
      langMenu.classList.toggle("hidden");
    } else if (a === "set-lang") {
      T.setLang(btn.dataset.lang);
    } else if (a === "open-dish") {
      openSheet(btn.dataset.id);
    } else if (a === "close-sheet") {
      hideSheet("#sheet", "#sheet-overlay");
    } else if (a === "toggle-option") {
      const id = btn.dataset.id;
      state.sheet.options = state.sheet.options.includes(id)
        ? state.sheet.options.filter((x) => x !== id)
        : state.sheet.options.concat(id);
      renderSheet();
    } else if (a === "qty") {
      const step = Number(btn.dataset.step);
      state.sheet.quantity = Math.min(20, Math.max(1, state.sheet.quantity + step));
      renderSheet();
    } else if (a === "add-to-cart") {
      const d = dishById(state.sheet.dishId);
      state.cart.push({
        dishId: d.id,
        quantity: state.sheet.quantity,
        options: state.sheet.options.slice(),
        note: state.sheet.note,
        unitPrice: sheetUnitPrice(d),
      });
      saveCart();
      hideSheet("#sheet", "#sheet-overlay");
      render();
      toast(`${T.loc(d.name)} — ${T.tr("addToCart")}`);
    } else if (a === "open-cart") {
      renderCartSheet();
      showSheet("#cart-sheet", "#cart-overlay");
    } else if (a === "close-cart") {
      hideSheet("#cart-sheet", "#cart-overlay");
    } else if (a === "cart-qty") {
      const i = Number(btn.dataset.index);
      const step = Number(btn.dataset.step);
      const item = state.cart[i];
      if (!item) return;
      if (item.quantity + step <= 0) state.cart.splice(i, 1);
      else item.quantity = Math.min(20, item.quantity + step);
      saveCart();
      renderCartSheet();
      render();
    } else if (a === "place-order") {
      state.cart = [];
      saveCart();
      hideSheet("#cart-sheet", "#cart-overlay");
      render();
      toast(T.tr("orderPlaced"));
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.id === "search") {
      state.query = e.target.value;
      const el = e.target;
      const pos = el.selectionStart;
      render();
      const next = $("#search");
      if (next) {
        next.focus();
        next.setSelectionRange(pos, pos);
      }
    } else if (e.target.id === "sheet-note") {
      state.sheet.note = e.target.value;
    }
  });

  document.addEventListener("langchange", () => {
    render();
    if (!$("#sheet").classList.contains("hidden")) renderSheet();
    if (!$("#cart-sheet").classList.contains("hidden")) renderCartSheet();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#sheet").classList.contains("hidden")) hideSheet("#sheet", "#sheet-overlay");
    if (!$("#cart-sheet").classList.contains("hidden")) hideSheet("#cart-sheet", "#cart-overlay");
  });

  /* ---------- Boot ---------- */
  T.apply();
  render();
  setTimeout(() => {
    state.loading = false;
    render();
  }, 650);
})();
