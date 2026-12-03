// Homepage behaviour: header state, phone menu, directions index, today's status, phone call bar.
// Everything here enhances content that is already visible without scripts.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = window.matchMedia("(min-width: 1024px)");

/* Header: blue while the hero field is under it, paper afterwards. */
const header = document.querySelector<HTMLElement>("[data-header]");
const field = document.querySelector<HTMLElement>("[data-hero-field]");
if (header && field && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    ([e]) => { header.dataset.state = e.isIntersecting ? "field" : "paper"; },
    { rootMargin: `-${header.offsetHeight}px 0px 0px 0px`, threshold: 0 },
  );
  io.observe(field);
}

/* Phone menu: full-screen panel with anchors and all numbers; Esc, link or «Закрити» closes it. */
const menu = document.querySelector<HTMLElement>("[data-menu]");
const openBtn = document.querySelector<HTMLButtonElement>("[data-menu-open]");
const closeBtn = document.querySelector<HTMLButtonElement>("[data-menu-close]");
if (menu && openBtn && closeBtn) {
  const setOpen = (open: boolean, restoreFocus = true) => {
    menu.hidden = !open;
    openBtn.setAttribute("aria-expanded", String(open));
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) menu.querySelector<HTMLElement>("[data-menu-link]")?.focus();
    else if (restoreFocus) openBtn.focus();
  };
  openBtn.addEventListener("click", () => setOpen(true));
  closeBtn.addEventListener("click", () => setOpen(false));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false, false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setOpen(false); });
  menu.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const items = Array.from(menu.querySelectorAll<HTMLElement>("a, button"));
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  desktop.addEventListener("change", (m) => { if (m.matches && !menu.hidden) setOpen(false, false); });
}

/* Directions index: tabs on desktop (one open, a bar slides to it), disclosure items on the phone (first open). */
const index = document.querySelector<HTMLElement>("[data-index]");
if (index) {
  const tabs = Array.from(index.querySelectorAll<HTMLButtonElement>("[data-index-tab]"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") || "") as HTMLElement);
  const bar = index.querySelector<HTMLElement>("[data-index-bar]");
  const moveBar = () => {
    if (!bar || !desktop.matches) return;
    const i = tabs.findIndex((t) => t.getAttribute("aria-expanded") === "true");
    const head = tabs[Math.max(i, 0)].parentElement as HTMLElement;
    bar.style.setProperty("--bar-y", `${head.offsetTop}px`);
    bar.style.setProperty("--bar-s", String(head.offsetHeight / 100));
  };
  const show = (i: number, open: boolean, animate: boolean) => {
    tabs[i].setAttribute("aria-expanded", String(open));
    panels[i].hidden = !open;
    if (open && animate && !reduce) {
      panels[i].classList.remove("is-entering");
      void panels[i].offsetWidth;
      panels[i].classList.add("is-entering");
    }
  };
  const reset = () => { tabs.forEach((_, i) => show(i, i === 0, false)); moveBar(); };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      const open = tab.getAttribute("aria-expanded") === "true";
      if (desktop.matches) {
        if (open) return;
        tabs.forEach((_, j) => show(j, j === i, j === i));
      } else {
        show(i, !open, true);
      }
      moveBar();
    });
  });
  index.addEventListener("animationend", (e) => (e.target as HTMLElement).classList.remove("is-entering"));
  desktop.addEventListener("change", reset);
  window.addEventListener("resize", moveBar, { passive: true });
  document.fonts?.ready.then(moveBar);
  reset();
}

/* Today's status from the published hours (W-F005), Kyiv time. Static hours stay when scripts are off. */
const status = document.querySelector<HTMLElement>("[data-status]");
const statusText = document.querySelector<HTMLElement>("[data-status-text]");
if (status && statusText) {
  const hours: Record<number, [number, number] | null> = { 0: null, 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [9, 19] };
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Kyiv", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value || "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const now = Number(get("hour")) + Number(get("minute")) / 60;
  const today = hours[day];
  const nextOpen = () => {
    for (let k = 1; k <= 7; k++) {
      const d = (day + k) % 7;
      const h = hours[d];
      if (h) return `${k === 1 ? "завтра" : ["у неділю", "у понеділок", "у вівторок", "у середу", "у четвер", "у пʼятницю", "у суботу"][d].replace("ʼ", "’")} з ${h[0]}:00`;
    }
    return "";
  };
  let text: string;
  let open = false;
  if (!today) text = "Працюємо пн–пт 8:00–20:00, сб 9:00–19:00";
  else if (now < today[0]) text = `Сьогодні працюємо з ${today[0]}:00 до ${today[1]}:00`;
  else if (now < today[1]) { text = `Зараз відчинено, сьогодні до ${today[1]}:00`; open = true; }
  else text = "На сьогодні вже зачинено. Відкриємося " + nextOpen();
  statusText.textContent = text;
  status.dataset.open = String(open);
}

/* Phone call bar: after the first screen, out of the way of the contacts block and the footer. */
const callbar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("holovna");
const ends = [document.getElementById("kontakty"), document.querySelector<HTMLElement>("[data-footer]")].filter(Boolean) as HTMLElement[];
if (callbar && hero && "IntersectionObserver" in window) {
  let heroVisible = true;
  const endVisible = new Set<Element>();
  const update = () => {
    const shown = !heroVisible && endVisible.size === 0;
    callbar.classList.toggle("is-shown", shown);
    callbar.toggleAttribute("inert", !shown);
  };
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }).observe(hero);
  const endIo = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? endVisible.add(e.target) : endVisible.delete(e.target)));
    update();
  });
  ends.forEach((el) => endIo.observe(el));
  update();
}
