const EMAIL = "tirzaontour@outlook.com";
const HYPE_KEY = "tirza-ontour-hype-2026";

const menuBtn = document.querySelector("[data-menu]");
const mobileNav = document.querySelector("[data-mobile-nav]");

if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hasAttribute("hidden");
    mobileNav.toggleAttribute("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Menu openen");
    });
  });
}

const vinyl = document.querySelector("[data-vinyl]");
const vinylWrap = document.querySelector("[data-vinyl-wrap]");
const vinylBtn = document.querySelector("[data-vinyl-btn]");

if (vinyl && vinylWrap && vinylBtn) {
  vinylBtn.addEventListener("click", () => {
    const on = vinyl.classList.toggle("is-playing");
    vinylWrap.classList.toggle("is-on", on);
    vinylBtn.setAttribute("aria-pressed", String(on));
    vinylBtn.textContent = on ? "Pauzeer de plaat" : "Draai de plaat";
  });
}

const hypeCount = document.querySelector("[data-hype-count]");
const hypeBtn = document.querySelector("[data-hype]");

if (hypeCount && hypeBtn) {
  const stored = Number(localStorage.getItem(HYPE_KEY) || "0");
  let hype = Number.isFinite(stored) && stored > 0 ? stored : 0;
  hypeCount.textContent = String(hype);
  hypeBtn.addEventListener("click", () => {
    hype += 1;
    localStorage.setItem(HYPE_KEY, String(hype));
    hypeCount.textContent = String(hype);
  });
}

const filters = document.querySelectorAll("[data-filter]");
const routes = document.querySelectorAll("[data-region]");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.getAttribute("data-filter");
    filters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    routes.forEach((card) => {
      const region = card.getAttribute("data-region");
      card.hidden = id !== "alles" && region !== id;
    });
  });
});

const tabs = document.querySelectorAll("[data-tab]");
const soort = document.querySelector("[data-soort]");
const org = document.querySelector("[data-org]");
const bericht = document.querySelector("[data-bericht]");
const submit = document.querySelector("[data-submit]");

const tabCopy = {
  zakelijk: {
    soort: "Zakelijk / pers",
    placeholder: "Wat wil je maken, wanneer speelt het, en wat heb je van Tirza nodig?",
    submit: "Verstuur zakelijk bericht",
  },
  fan: {
    soort: "Fanbericht / Q&A",
    placeholder: "Een groet, een vraag voor de Q&A, of iets wat je in een vlog zag.",
    submit: "Verstuur fanbericht",
  },
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const id = tab.getAttribute("data-tab");
    const copy = tabCopy[id];
    tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    if (soort && copy) soort.value = copy.soort;
    if (bericht && copy) bericht.placeholder = copy.placeholder;
    if (submit && copy) submit.textContent = copy.submit;
    if (org) org.hidden = id !== "zakelijk";
  });
});

const copyBtn = document.querySelector("[data-copy]");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.textContent = "Gekopieerd";
      window.setTimeout(() => {
        copyBtn.textContent = "Kopieer e-mail";
      }, 2000);
    } catch {
      copyBtn.textContent = EMAIL;
    }
  });
}

const form = document.querySelector("[data-contact]");
if (form) {
  form.addEventListener("submit", (event) => {
    const data = new FormData(form);
    if (String(data.get("bot-field") || "").trim() !== "") {
      event.preventDefault();
      return;
    }
    const host = window.location.hostname;
    const onNetlify = host.endsWith(".netlify.app") || host.endsWith("netlify.com");
    if (onNetlify) return;
    event.preventDefault();
    const naam = String(data.get("naam") || "");
    const email = String(data.get("email") || "");
    const organisatie = String(data.get("organisatie") || "").trim();
    const soortValue = String(data.get("soort") || "");
    const body = [
      `Naam: ${naam}`,
      `E-mail: ${email}`,
      organisatie ? `Organisatie: ${organisatie}` : "",
      `Soort: ${soortValue}`,
      "",
      String(data.get("bericht") || ""),
    ]
      .filter((line) => line !== "")
      .join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${soortValue} — ${naam}`)}&body=${encodeURIComponent(body)}`;
  });
}
