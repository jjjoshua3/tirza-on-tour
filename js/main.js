(function () {
  var EMAIL = "tirzaontour@outlook.com";
  var HYPE_KEY = "tirza-ontour-hype-2026";

  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Sluit" : "Menu";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "Menu";
      });
    });
  }

  var logo = document.querySelector(".brand img");
  var fallback = document.querySelector(".brand .bus-mark");
  if (logo && fallback) {
    logo.addEventListener("error", function () {
      logo.hidden = true;
      fallback.hidden = false;
    });
  }

  var deck = document.querySelector("[data-deck]");
  var disc = document.querySelector("[data-disc]");
  if (deck && disc) {
    disc.addEventListener("click", function () {
      var on = deck.classList.toggle("is-on");
      disc.setAttribute("aria-pressed", on ? "true" : "false");
      disc.setAttribute(
        "aria-label",
        on ? "Stop de plaat" : "Draai de plaat Wanneer zie ik jou eens weer"
      );
    });
  }

  var countEl = document.querySelector("[data-count]");
  var hypeBtn = document.querySelector("[data-hype]");
  var hype = 0;
  try {
    var stored = Number(localStorage.getItem(HYPE_KEY));
    if (Number.isFinite(stored) && stored > 0) hype = stored;
  } catch (err) {
    hype = 0;
  }
  if (countEl) countEl.textContent = String(hype);
  if (hypeBtn && countEl) {
    hypeBtn.addEventListener("click", function () {
      hype += 1;
      countEl.textContent = String(hype);
      try {
        localStorage.setItem(HYPE_KEY, String(hype));
      } catch (err) {
        /* private mode */
      }
    });
  }

  var copyBtn = document.querySelector("[data-copy]");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var done = function () {
        copyBtn.textContent = "Gekopieerd";
        window.setTimeout(function () {
          copyBtn.textContent = "Kopieer e-mail";
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done).catch(function () {});
      }
    });
  }

  var tabs = document.querySelectorAll("[data-tab]");
  var soort = document.querySelector("[data-soort]");
  var org = document.querySelector("[data-org]");
  var bericht = document.querySelector("textarea[name='bericht']");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var id = tab.getAttribute("data-tab");
      tabs.forEach(function (other) {
        other.setAttribute("aria-selected", other === tab ? "true" : "false");
      });
      if (soort) soort.value = id === "zakelijk" ? "Zakelijk / pers" : "Bericht van een kijker";
      if (org) org.hidden = id !== "zakelijk";
      if (bericht) {
        bericht.setAttribute(
          "placeholder",
          id === "zakelijk"
            ? "Wat wil je maken, en wanneer speelt het?"
            : "Een groet, of een vraag voor de Q&A."
        );
      }
    });
  });

  var form = document.querySelector("form[name='tirza-contact']");
  if (form) {
    form.addEventListener("submit", function (event) {
      var data = new FormData(form);
      if (String(data.get("bot-field") || "").trim() !== "") {
        event.preventDefault();
        return;
      }
      var host = window.location.hostname;
      var onNetlify = host.endsWith(".netlify.app") || host.endsWith("netlify.com");
      if (onNetlify) return;
      event.preventDefault();
      var naam = String(data.get("naam") || "");
      var email = String(data.get("email") || "");
      var organisatie = String(data.get("organisatie") || "").trim();
      var kind = String(data.get("soort") || "");
      var text = String(data.get("bericht") || "");
      var lines = ["Naam: " + naam, "E-mail: " + email];
      if (organisatie) lines.push("Organisatie: " + organisatie);
      lines.push("Soort: " + kind, "", text);
      window.location.href =
        "mailto:" +
        EMAIL +
        "?subject=" +
        encodeURIComponent(kind + " — " + naam) +
        "&body=" +
        encodeURIComponent(lines.join("\n"));
    });
  }
})();
