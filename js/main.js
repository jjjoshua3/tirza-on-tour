const EMAIL = "tirzaontour@outlook.com";
const HYPE_KEY = "tirza-ontour-hype-2026";
const SPOTIFY = "https://open.spotify.com/search/Johnny%20Bolk%20Tirza%20Peters";

const menuBtn = document.querySelector("[data-menu]");
const mobileNav = document.querySelector("[data-mobile-nav]");
if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.hasAttribute("hidden");
    mobileNav.toggleAttribute("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Sluit" : "Menu";
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "Menu";
    });
  });
}

const deck = document.querySelector("[data-deck]");
const disc = document.querySelector("[data-disc]");
function setPlaying(on) {
  if (!deck || !disc) return;
  deck.classList.toggle("is-on", on);
  disc.setAttribute("aria-pressed", String(on));
}
if (disc && deck) {
  disc.addEventListener("click", () => setPlaying(!deck.classList.contains("is-on")));
}
const playBtn = document.querySelector("[data-play]");
if (playBtn) {
  playBtn.addEventListener("click", () => {
    setPlaying(true);
    window.open(SPOTIFY, "_blank", "noopener,noreferrer");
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

const tabs = document.querySelectorAll("[data-tab]");
const soort = document.querySelector("[data-soort]");
const org = document.querySelector("[data-org]");
const bericht = document.querySelector("[data-bericht]");
const submit = document.querySelector("[data-submit]");
const copy = {
  zakelijk: {
    soort: "Zakelijk / samenwerking",
    placeholder: "Wat wil je maken, en wanneer speelt het?",
    submit: "Verstuur",
  },
  kijker: {
    soort: "Bericht van een kijker",
    placeholder: "Een groet, of een vraag voor de Q&A.",
    submit: "Stuur het berichtje",
  },
};
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const id = tab.getAttribute("data-tab");
    const item = copy[id];
    tabs.forEach((el) => el.setAttribute("aria-selected", String(el === tab)));
    if (item && soort) soort.value = item.soort;
    if (item && bericht) bericht.placeholder = item.placeholder;
    if (item && submit) submit.textContent = item.submit;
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
    const host = location.hostname;
    if (host.endsWith(".netlify.app") || host.endsWith("netlify.com")) return;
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
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${soortValue} — ${naam}`)}&body=${encodeURIComponent(body)}`;
  });
}
