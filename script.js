/* Telangana Heritage Passport — Interactive Client Script
 * Pure vanilla JavaScript, zero build step, localStorage persistence.
 * Co-credited: CMR School, Kundapally & Powered by Oroindia.com
 */

(function () {
  "use strict";

  const STORAGE_KEY = "thp_collected_stamps_v1";
  const QUIZ_KEY = "thp_quiz_stats_v1";

  const HERITAGE_SITES = [
    {
      id: "charminar",
      code: "TG-01",
      name: "Charminar",
      subtitle: "Four Minarets at the Historic Crossroads",
      district: "Hyderabad",
      era: "1591 CE",
      period: "qutb-shahi",
      periodLabel: "Qutb Shahi Era",
      style: "Indo-Islamic Stucco & Granite",
      coordinates: "17.3616° N, 78.4747° E",
      image: "assets/images/charminar.jpg",
      alt: "Early morning architectural photograph of Charminar's four limestone minarets and central arched gateway in Hyderabad, Telangana.",
      stampColor: "indigo",
      stampShape: "octagon",
      summary:
        "Built by Muhammad Quli Qutb Shah to mark the founding of Hyderabad, Charminar anchors the old walled city at the intersection of four cardinal bazaar avenues.",
      highlight:
        "Each of its four 56-metre minarets houses a spiral staircase of 149 steps leading to double-balconied arcades and fine floral stucco reliefs.",
      visiting: "Open daily, morning hours offer the softest light across the granite plaza.",
      fact: "A grand mosque occupies the western bay of the top floor, making it one of the earliest multi-storey civic monuments in the Deccan.",
      quiz: {
        question:
          "Which ruler commissioned Charminar in 1591 CE to mark the founding of Hyderabad?",
        options: [
          "Rudrama Devi of the Kakatiya dynasty",
          "Muhammad Quli Qutb Shah",
          "Prataparudra II",
          "Ibrahim Quli Qutb Shah"
        ],
        answerIndex: 1,
        explanation:
          "Muhammad Quli Qutb Shah founded Hyderabad along the Musi River and raised Charminar in 1591 CE as the ceremonial heart of the new capital."
      }
    },
    {
      id: "golconda",
      code: "TG-02",
      name: "Golconda Fort",
      subtitle: "Granite Hill Citadel & Acoustic Gateways",
      district: "Hyderabad",
      era: "12th–17th c.",
      period: "qutb-shahi",
      periodLabel: "Qutb Shahi Era",
      style: "Deccan Military Architecture",
      coordinates: "17.3833° N, 78.4011° E",
      image: "assets/images/golconda.jpg",
      alt: "Weathered granite bastions, stepped stone ramparts, and arched citadel gateways of Golconda Fort rising on a rocky hill in Hyderabad.",
      stampColor: "brass",
      stampShape: "fort",
      summary:
        "Originally established as a Kakatiya mud fort before evolving into the fortified Qutb Shahi capital, Golconda commands the western Deccan plateau across three concentric granite walls.",
      highlight:
        "Standing beneath the vaulted dome of Fateh Darwaza, a single handclap resonates clearly up to the Bala Hissar pavilion nearly a kilometre uphill.",
      visiting: "Wear sturdy footwear for the climb past the 87 semicircular bastions.",
      fact: "The fort's earthen-pipe hydraulic network lifted water from surrounding tanks to rooftop gardens perched high on the granite ridge.",
      quiz: {
        question:
          "What engineering marvel allows a handclap at Golconda's Fateh Darwaza portico to be heard at the Bala Hissar hilltop pavilion?",
        options: [
          "A copper telegraph wire hidden in the ramparts",
          "A vaulted acoustic dome and terraced stone walls",
          "Underground water tunnels carrying echoes",
          "A ring of bronze temple bells along the stairs"
        ],
        answerIndex: 1,
        explanation:
          "The curved masonry portico and terraced granite bastions channel and reflect sound waves uphill to the Bala Hissar pavilion as an early alert system."
      }
    },
    {
      id: "ramappa",
      code: "TG-03",
      name: "Ramappa Temple",
      subtitle: "Floating Bricks & Sculpted Black Basalt",
      district: "Mulugu",
      era: "1213 CE",
      period: "kakatiya",
      periodLabel: "Kakatiya Era",
      style: "Kakatiya Sandstone & Basalt",
      coordinates: "18.2593° N, 79.9433° E",
      image: "assets/images/ramappa.jpg",
      alt: "Ramappa Temple in Mulugu resting on its star-shaped carved stone plinth with black basalt bracket sculptures catching morning light.",
      stampColor: "lac",
      stampShape: "star",
      summary:
        "Inscribed as a UNESCO World Heritage Site in 2021, Rudreshwara (Ramappa) Temple stands in the Palampet valley and is uniquely named after its master sculptor, Ramappa.",
      highlight:
        "Its soaring pyramidal vimana is constructed with porous 'floating bricks' engineered to keep the superstructure light and resistant to settlement.",
      visiting: "Pair the temple visit with a quiet walk beside the adjacent Ramappa Lake.",
      fact: "The temple rests on a seismic 'sandbox' foundation filled with compacted sand, helping it survive earthquakes for over eight centuries.",
      quiz: {
        question:
          "Why is the 1213 CE Ramappa (Rudreshwara) Temple structurally famous for surviving centuries of seismic stress?",
        options: [
          "Steel beams concealed inside the outer wall",
          "Solid marble blocks poured with modern mortar",
          "A compacted sandbox foundation and lightweight floating bricks",
          "Deep granite stilts driven into the lakebed"
        ],
        answerIndex: 2,
        explanation:
          "Kakatiya builders engineered a deep sand-filled trench under the plinth to absorb tremors, while porous floating bricks reduced dead load on the roof."
      }
    },
    {
      id: "warangal",
      code: "TG-04",
      name: "Warangal Fort",
      subtitle: "The Carved Granite Kala Thoranam",
      district: "Warangal",
      era: "13th c.",
      period: "kakatiya",
      periodLabel: "Kakatiya Era",
      style: "Kakatiya Monolithic Masonry",
      coordinates: "17.9565° N, 79.6152° E",
      image: "assets/images/warangal.jpg",
      alt: "The ornate Kakatiya Kala Thoranam carved granite gateway arch standing in an archaeological garden at Warangal Fort, Telangana.",
      stampColor: "teal",
      stampShape: "arch",
      summary:
        "Once the celebrated capital of the Kakatiya kings (Orugallu), Warangal Fort retains four monumental stone gateways—Kala Thoranams—encircling the ruins of the Swayambhu temple complex.",
      highlight:
        "Carved from dark grey granite without mortar, the Kakatiya Kala Thoranam serves as the official state emblem motif of Telangana.",
      visiting: "Explore the open-air archaeological sculpture garden between the inner walls.",
      fact: "Orugallu literally translates to 'single stone,' referring to the great granite boulder hillock at the heart of the concentric fort rings.",
      quiz: {
        question:
          "Which historic architectural motif from Warangal Fort appears as the central emblem of the State of Telangana?",
        options: [
          "The Charminar clock dial",
          "The Kakatiya Kala Thoranam granite gateway",
          "The Golconda cannon bastion",
          "The Qutb Shahi onion dome"
        ],
        answerIndex: 1,
        explanation:
          "The symmetrical carved granite Kala Thoranam arch from Warangal Fort is the defining emblem representing Telangana's Kakatiya heritage."
      }
    },
    {
      id: "thousand-pillar",
      code: "TG-05",
      name: "Thousand Pillar Temple",
      subtitle: "Star-Plan Trikutalayam Shrine",
      district: "Hanumakonda",
      era: "1163 CE",
      period: "kakatiya",
      periodLabel: "Kakatiya Era",
      style: "Early Kakatiya Trikutalayam",
      coordinates: "18.0038° N, 79.5748° E",
      image: "assets/images/thousand-pillar.jpg",
      alt: "Symmetrical colonnade of dark carved basalt pillars and sculpted stone courtyard at Thousand Pillar Temple in Hanumakonda, Telangana.",
      stampColor: "indigo",
      stampShape: "lotus",
      summary:
        "Built under King Rudra Deva I in 1163 CE, this grand star-shaped temple dedicates its triple sanctum (trikutalayam) to Shiva, Vishnu, and Surya.",
      highlight:
        "Intricately turned black basalt pillars frame a serene stone courtyard anchored by a polished monolithic Nandi carved with bell ornaments.",
      visiting: "Late afternoon shadows deepen the relief carvings across the east-facing hall.",
      fact: "The temple's interlocking stone geometry was engineered so that pillars align without blocking natural airflow across the central pavilion.",
      quiz: {
        question:
          "What does the architectural term 'Trikutalayam' signify in the layout of the Thousand Pillar Temple?",
        options: [
          "A three-storey fortified watchtower",
          "Three linked shrines dedicated to Shiva, Vishnu, and Surya",
          "Three concentric earthen moats around the garden",
          "Three carved bridges spanning a river"
        ],
        answerIndex: 1,
        explanation:
          "A trikutalayam brings together three sanctums around a shared pillared hall—here honoring Shiva, Vishnu, and Surya within one star-plan plinth."
      }
    },
    {
      id: "qutb-shahi",
      code: "TG-06",
      name: "Qutb Shahi Heritage Park",
      subtitle: "Royal Necropolis & Restored Stepwells",
      district: "Hyderabad",
      era: "16th–17th c.",
      period: "qutb-shahi",
      periodLabel: "Qutb Shahi Era",
      style: "Persian-Deccan Funerary Architecture",
      coordinates: "17.3949° N, 78.3968° E",
      image: "assets/images/qutb-shahi.jpg",
      alt: "Lime-plaster bulbous domes and arched sandstone colonnades of the Qutb Shahi tombs reflected in a restored stone stepwell pool.",
      stampColor: "teal",
      stampShape: "dome",
      summary:
        "Spread across tranquil landscaped gardens just north of Golconda Fort, this necropolis gathers seven generations of Qutb Shahi rulers in domed pavilions framed by stepwells and mosques.",
      highlight:
        "Restored lime-mortar domes sit atop broad raised terraces encircled by pointed arches, once glazed with vibrant turquoise and lapis tiles.",
      visiting: "Begin near the restored Badi Baoli stepwell for clear reflections of the domes.",
      fact: "Seven major stepwells inside the heritage park were restored to capture monsoon rainwater, reviving centuries-old Deccan water stewardship.",
      quiz: {
        question:
          "Alongside its domed royal tombs, what traditional water structures have been painstakingly restored across Qutb Shahi Heritage Park?",
        options: [
          "Cast-iron aqueduct towers",
          "Stone stepwells (baolis) for rainwater conservation",
          "Wooden paddle wheels along the plaza",
          "Underground concrete cisterns"
        ],
        answerIndex: 1,
        explanation:
          "The park preserves historic stone stepwells (baolis) such as Badi Baoli, which once irrigated the funerary orchards and now harvest rainwater again."
      }
    }
  ];

  /* Persistence Helpers */
  function readStamps() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function writeStamps(stamps) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stamps));
    } catch {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }

  function readQuizStats() {
    try {
      const raw = localStorage.getItem(QUIZ_KEY);
      return raw ? JSON.parse(raw) : { attempts: 0, bestScore: 0 };
    } catch {
      return { attempts: 0, bestScore: 0 };
    }
  }

  function writeQuizStats(stats) {
    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage errors
    }
  }

  function isCollected(siteId) {
    const stamps = readStamps();
    return Boolean(stamps[siteId]);
  }

  function collectStamp(siteId) {
    const stamps = readStamps();
    const alreadyHad = Boolean(stamps[siteId]);
    if (!alreadyHad) {
      stamps[siteId] = {
        collectedAt: new Date().toISOString()
      };
      writeStamps(stamps);
    }
    updateGlobalCounters();
    return !alreadyHad;
  }

  function clearAllStamps() {
    writeStamps({});
    updateGlobalCounters();
    document.dispatchEvent(new CustomEvent("passport:updated"));
  }

  function formatStampDate(isoString) {
    if (!isoString) return "UNSTAMPED";
    try {
      const d = new Date(isoString);
      const months = [
        "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
        "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"
      ];
      const day = String(d.getDate()).padStart(2, "0");
      return `${day} ${months[d.getMonth()]} ${d.getFullYear()}`;
    } catch {
      return "STAMPED";
    }
  }

  function getCollectedCount() {
    const stamps = readStamps();
    return HERITAGE_SITES.filter((s) => Boolean(stamps[s.id])).length;
  }

  function getSiteById(id) {
    return HERITAGE_SITES.find((s) => s.id === id) || HERITAGE_SITES[0];
  }

  /* Custom Hand-Crafted Inline SVG Postal Stamp Generator */
  function createStampSVG(site, collected, isoDate, animate) {
    const colorClass = collected ? `stamp-ink-${site.stampColor}` : "stamp-uncollected";
    const tiltClass = collected ? (animate ? "stamp-just-pressed" : "stamp-tilted") : "";
    const dateLabel = collected ? formatStampDate(isoDate) : "PENDING";
    const districtShort = site.district.toUpperCase();
    const dashAttr = collected ? "" : 'stroke-dasharray="4 3"';

    let outerShape = "";
    let motif = "";

    switch (site.stampShape) {
      case "octagon":
        outerShape =
          `<polygon points="35,7 85,7 113,35 113,85 85,113 35,113 7,85 7,35" fill="none" stroke="currentColor" stroke-width="2.4" ${dashAttr}/>` +
          `<polygon points="38,14 82,14 106,38 106,82 82,106 38,106 14,82 14,38" fill="none" stroke="currentColor" stroke-width="1"/>`;
        motif =
          `<path d="M40 72V44M80 72V44M49 72V50M71 72V50M40 53H80M52 72C52 60 68 60 68 72" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>` +
          `<circle cx="40" cy="40" r="2.2" fill="currentColor"/><circle cx="80" cy="40" r="2.2" fill="currentColor"/>`;
        break;
      case "fort":
        outerShape =
          `<circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-width="2.4" ${dashAttr}/>` +
          `<circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" stroke-width="1"/>`;
        motif =
          `<path d="M32 72V56H39V61H46V52H53V58H67V52H74V61H81V56H88V72Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>` +
          `<path d="M54 72V64C54 60 66 60 66 64V72" fill="none" stroke="currentColor" stroke-width="1.5"/>`;
        break;
      case "star":
        outerShape =
          `<polygon points="60,6 74,20 94,16 100,36 114,50 104,68 108,88 88,94 74,112 56,104 38,112 28,94 10,84 16,64 8,46 24,34 32,16 50,20" fill="none" stroke="currentColor" stroke-width="2" ${dashAttr}/>` +
          `<circle cx="60" cy="60" r="39" fill="none" stroke="currentColor" stroke-width="1"/>`;
        motif =
          `<path d="M60 39L68 50H52Z M46 53H74L78 63H42Z M38 66H82L85 72H35Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`;
        break;
      case "arch":
        outerShape =
          `<rect x="10" y="10" width="100" height="100" rx="14" fill="none" stroke="currentColor" stroke-width="2.4" ${dashAttr}/>` +
          `<rect x="17" y="17" width="86" height="86" rx="10" fill="none" stroke="currentColor" stroke-width="1"/>`;
        motif =
          `<path d="M36 72V47H84V72M43 47V72M77 47V72M49 47L53 40H67L71 47M33 47H87" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`;
        break;
      case "lotus":
        outerShape =
          `<circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-width="2.4" ${dashAttr}/>` +
          `<polygon points="60,13 93,27 107,60 93,93 60,107 27,93 13,60 27,27" fill="none" stroke="currentColor" stroke-width="1"/>`;
        motif =
          `<path d="M37 72H83M42 72V50M54 72V50M66 72V50M78 72V50M38 50H82M45 45H75" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`;
        break;
      case "dome":
      default:
        outerShape =
          `<circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-width="2.4" ${dashAttr}/>` +
          `<circle cx="60" cy="60" r="45" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 2"/>`;
        motif =
          `<path d="M60 36V41M45 60C45 45 75 45 75 60Z M38 60H82V72H38Z M54 72V64C54 61 66 61 66 64V72" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>`;
        break;
    }

    return `
      <svg class="stamp-svg ${colorClass} ${tiltClass}" viewBox="0 0 120 120" role="img" aria-label="${site.name} heritage stamp — ${collected ? "collected " + dateLabel : "not yet collected"}">
        ${outerShape}
        <text x="60" y="30" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="8.2" font-weight="700" letter-spacing="0.9">${site.code}</text>
        ${motif}
        <line x1="28" y1="78" x2="92" y2="78" stroke="currentColor" stroke-width="0.9"/>
        <text x="60" y="88" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="7.1" font-weight="700" letter-spacing="0.45">${districtShort}</text>
        <text x="60" y="99" text-anchor="middle" fill="currentColor" font-family="monospace" font-size="6.8" letter-spacing="0.35">${dateLabel}</text>
      </svg>
    `;
  }

  /* Toast Helper */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById("passport-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "passport-toast";
      toast.className = "passport-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3000);
  }

  /* Global Counters & Progress Bars */
  function updateGlobalCounters() {
    const count = getCollectedCount();
    const total = HERITAGE_SITES.length;
    const pct = Math.round((count / total) * 100);

    document.querySelectorAll("[data-passport-count]").forEach((el) => {
      el.textContent = `${count}/${total}`;
    });
    document.querySelectorAll("[data-passport-progress]").forEach((el) => {
      el.style.width = `${pct}%`;
    });
    document.querySelectorAll("[data-passport-status-line]").forEach((el) => {
      el.textContent =
        count === total
          ? "Passport complete — all 6 Telangana heritage stamps collected."
          : `${count} of ${total} heritage stamps collected across Telangana.`;
    });

    renderStampWall();
    renderDrawerContent();
  }

  /* Shared Stamp Wall Component (Home & Explore) */
  function renderStampWall() {
    const containers = document.querySelectorAll("[data-stamp-wall]");
    if (!containers.length) return;
    const stamps = readStamps();

    containers.forEach((container) => {
      container.innerHTML = HERITAGE_SITES.map((site) => {
        const entry = stamps[site.id];
        const collected = Boolean(entry);
        return `
          <a href="quiz.html?site=${encodeURIComponent(site.id)}" class="stamp-slot ${collected ? "is-collected" : ""}" aria-label="${site.name}: ${collected ? "stamp collected" : "earn stamp in quiz"}">
            <div class="stamp-slot-svg">${createStampSVG(site, collected, entry ? entry.collectedAt : null, false)}</div>
            <span class="stamp-slot-name">${site.name}</span>
            <span class="stamp-slot-meta">${collected ? "Stamped" : site.code + " · Quiz"}</span>
          </a>
        `;
      }).join("");
    });
  }

  /* Mobile Navigation Toggle */
  function initMobileNav() {
    const btn = document.querySelector(".mobile-menu-btn");
    const panel = document.getElementById("mobile-nav-panel");
    if (!btn || !panel) return;

    btn.addEventListener("click", () => {
      const open = panel.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    });

    panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        panel.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Slide-Out Passport Drawer */
  let drawerResetArmed = false;

  function ensureDrawerMarkup() {
    if (document.getElementById("passport-drawer")) return;

    const backdrop = document.createElement("div");
    backdrop.id = "drawer-backdrop";
    backdrop.className = "drawer-backdrop";

    const drawer = document.createElement("aside");
    drawer.id = "passport-drawer";
    drawer.className = "passport-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-labelledby", "drawer-title");
    drawer.innerHTML = `
      <div class="drawer-head">
        <div>
          <p class="kicker">Passport Ledger</p>
          <h2 id="drawer-title" style="font-size:1.35rem; margin-top:0.15rem;">Telangana Stamp Book</h2>
        </div>
        <button type="button" class="icon-close-btn" data-drawer-close aria-label="Close passport ledger">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="drawer-body" id="drawer-body"></div>
      <div class="drawer-foot" id="drawer-foot"></div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    backdrop.addEventListener("click", closeDrawer);
    drawer.querySelector("[data-drawer-close]").addEventListener("click", closeDrawer);
  }

  function renderDrawerContent() {
    const body = document.getElementById("drawer-body");
    const foot = document.getElementById("drawer-foot");
    if (!body || !foot) return;

    const stamps = readStamps();
    const count = getCollectedCount();
    const total = HERITAGE_SITES.length;
    const pct = Math.round((count / total) * 100);

    body.innerHTML = `
      <div>
        <div class="meta-line" style="justify-content: space-between; margin-bottom: 0.45rem;">
          <span>${count} of ${total} stamps collected</span>
          <span class="tabular">${pct}%</span>
        </div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div class="drawer-stamp-grid">
        ${HERITAGE_SITES.map((site) => {
          const entry = stamps[site.id];
          const collected = Boolean(entry);
          return `
            <div class="drawer-stamp-card ${collected ? "is-collected" : ""}">
              <div class="drawer-stamp-svg">${createStampSVG(site, collected, entry ? entry.collectedAt : null, false)}</div>
              <strong style="font-family:var(--font-display); font-size:0.9rem;">${site.name}</strong>
              <span class="kicker" style="font-size:0.68rem;">${collected ? "Collected" : site.district}</span>
              ${
                collected
                  ? ""
                  : `<a href="quiz.html?site=${encodeURIComponent(site.id)}" class="btn-quiet" style="font-size:0.78rem; padding-block:0.15rem;">Earn Stamp</a>`
              }
            </div>
          `;
        }).join("")}
      </div>

      <div style="border-top:1px solid var(--rule); padding-top:1rem; text-align:center;">
        <p class="kicker" style="margin-bottom:0.35rem;">Co-Created Heritage Initiative</p>
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:0.45rem 0.9rem; font-family:var(--font-display); font-size:0.95rem; font-weight:600;">
          <span>CMR School, Kundapally</span>
          <span style="color:var(--brass-rule);" aria-hidden="true">|</span>
          <span>Powered by Oroindia.com</span>
        </div>
      </div>
    `;

    if (drawerResetArmed) {
      foot.innerHTML = `
        <div class="reset-confirm">
          <span>Clear all collected stamps?</span>
          <div style="display:flex; gap:0.5rem;">
            <button type="button" class="btn btn-lac" data-reset-confirm style="min-height:36px; padding:0.4rem 0.85rem;">Reset</button>
            <button type="button" class="btn btn-secondary" data-reset-cancel style="min-height:36px; padding:0.4rem 0.85rem;">Cancel</button>
          </div>
        </div>
      `;
      foot.querySelector("[data-reset-confirm]").addEventListener("click", () => {
        drawerResetArmed = false;
        clearAllStamps();
        showToast("Passport stamps reset.");
      });
      foot.querySelector("[data-reset-cancel]").addEventListener("click", () => {
        drawerResetArmed = false;
        renderDrawerContent();
      });
    } else {
      foot.innerHTML = `
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-drawer-print style="min-height:38px; padding:0.45rem 0.95rem;">Print Passport</button>
          <a href="quiz.html" class="btn btn-secondary" style="min-height:38px; padding:0.45rem 0.95rem;">Stamp Quiz</a>
        </div>
        ${
          count > 0
            ? `<button type="button" class="btn-quiet" data-reset-arm style="color:var(--lac); font-size:0.82rem;">Reset Stamps</button>`
            : ""
        }
      `;
      foot.querySelector("[data-drawer-print]").addEventListener("click", () => {
        window.print();
      });
      const resetArmBtn = foot.querySelector("[data-reset-arm]");
      if (resetArmBtn) {
        resetArmBtn.addEventListener("click", () => {
          drawerResetArmed = true;
          renderDrawerContent();
        });
      }
    }
  }

  function openDrawer() {
    ensureDrawerMarkup();
    drawerResetArmed = false;
    renderDrawerContent();
    document.getElementById("drawer-backdrop").classList.add("is-open");
    document.getElementById("passport-drawer").classList.add("is-open");
    document.body.style.overflow = "hidden";
    const closeBtn = document.querySelector("[data-drawer-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    const backdrop = document.getElementById("drawer-backdrop");
    const drawer = document.getElementById("passport-drawer");
    if (!backdrop || !drawer) return;
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function initDrawerTriggers() {
    ensureDrawerMarkup();
    document.querySelectorAll("[data-open-passport]").forEach((btn) => {
      btn.addEventListener("click", openDrawer);
    });
  }

  /* Site Detail Monograph Modal */
  function ensureSiteModalMarkup() {
    if (document.getElementById("site-modal-backdrop")) return;
    const backdrop = document.createElement("div");
    backdrop.id = "site-modal-backdrop";
    backdrop.className = "modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "site-modal-title");
    backdrop.innerHTML = `<div class="site-modal" id="site-modal-content"></div>`;
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) closeSiteModal();
    });
  }

  function openSiteModal(siteId) {
    ensureSiteModalMarkup();
    const site = getSiteById(siteId);
    const stamps = readStamps();
    const entry = stamps[site.id];
    const collected = Boolean(entry);
    const content = document.getElementById("site-modal-content");

    content.innerHTML = `
      <div class="site-modal-head">
        <div>
          <p class="kicker">${site.code} · ${site.periodLabel}</p>
          <h2 id="site-modal-title" style="font-size:1.75rem; margin-top:0.2rem;">${site.name}</h2>
          <p class="meta-line" style="margin-top:0.35rem;">
            <span>${site.district}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${site.era}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${site.coordinates}</span>
          </p>
        </div>
        <button type="button" class="icon-close-btn" data-modal-close aria-label="Close site details">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>
      <div class="site-modal-body">
        <div class="site-modal-top">
          <div class="site-modal-img">
            <img src="${site.image}" alt="${site.alt}" referrerpolicy="no-referrer">
          </div>
          <div style="display:grid; gap:0.85rem;">
            <p class="prose" style="font-size:0.95rem;">${site.summary}</p>
            <dl class="accession-dl">
              <div class="accession-row">
                <dt>Style</dt>
                <dd>${site.style}</dd>
              </div>
              <div class="accession-row">
                <dt>Passport</dt>
                <dd>${collected ? "Stamped on " + formatStampDate(entry.collectedAt) : "Not yet stamped"}</dd>
              </div>
              <div class="accession-row">
                <dt>Field Note</dt>
                <dd>${site.visiting}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div style="display:grid; grid-template-columns: minmax(0,1fr) 98px; gap:1.25rem; align-items:center; padding-top:1rem; border-top:1px solid var(--rule);">
          <div style="display:grid; gap:0.4rem;">
            <p class="kicker">Architectural Detail</p>
            <p class="prose" style="font-size:0.94rem;">${site.highlight}</p>
            <p style="font-size:0.86rem; color:var(--ink-muted); margin-top:0.2rem;">${site.fact}</p>
          </div>
          <div style="width:94px; height:94px;">
            ${createStampSVG(site, collected, entry ? entry.collectedAt : null, false)}
          </div>
        </div>
      </div>
      <div class="site-modal-foot">
        <span class="meta-line">CMR School, Kundapally · Powered by Oroindia.com</span>
        <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
          <a href="quiz.html?site=${encodeURIComponent(site.id)}" class="btn btn-primary">
            ${collected ? "Revisit Quiz" : "Earn This Stamp"}
          </a>
          <button type="button" class="btn btn-secondary" data-modal-close>Close</button>
        </div>
      </div>
    `;

    content.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeSiteModal);
    });

    const backdrop = document.getElementById("site-modal-backdrop");
    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
    content.querySelector("[data-modal-close]").focus();
  }

  function closeSiteModal() {
    const backdrop = document.getElementById("site-modal-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  /* Scroll-Reveal Observer */
  function initScrollReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    nodes.forEach((n) => observer.observe(n));

    // Guarantee visibility fallback
    window.setTimeout(() => {
      nodes.forEach((n) => {
        if (n.getBoundingClientRect().top < window.innerHeight * 1.1) {
          n.classList.add("is-visible");
        }
      });
    }, 900);
  }

  /* Home Page: Interactive Monument Folio Previewer */
  function initHomeFolio() {
    const indexEl = document.getElementById("folio-index");
    const sheetEl = document.getElementById("folio-sheet");
    if (!indexEl || !sheetEl) return;

    let activeId = HERITAGE_SITES[0].id;

    function renderFolio() {
      const stamps = readStamps();
      indexEl.innerHTML = HERITAGE_SITES.map((site) => {
        const collected = Boolean(stamps[site.id]);
        const isActive = site.id === activeId;
        return `
          <button type="button" class="folio-row ${isActive ? "is-active" : ""}" data-folio-id="${site.id}" aria-pressed="${isActive}">
            <span class="folio-code">${site.code}</span>
            <span>
              <span class="folio-row-title">${site.name}</span>
              <span class="folio-row-meta">${site.district} · ${site.era}</span>
            </span>
            <span class="folio-status ${collected ? "is-stamped" : ""}">${collected ? "Stamped" : "Open"}</span>
          </button>
        `;
      }).join("");

      const active = getSiteById(activeId);
      const entry = stamps[active.id];
      const collected = Boolean(entry);

      sheetEl.innerHTML = `
        <div class="folio-sheet-img">
          <img src="${active.image}" alt="${active.alt}" referrerpolicy="no-referrer">
        </div>
        <div class="folio-sheet-top">
          <div style="display:grid; gap:0.55rem;">
            <p class="kicker">${active.code} · ${active.periodLabel}</p>
            <h3 class="section-title" style="font-size:1.65rem;">${active.name}</h3>
            <p class="meta-line">
              <span>${active.district}</span>
              <span class="meta-sep" aria-hidden="true">·</span>
              <span>${active.era}</span>
              <span class="meta-sep" aria-hidden="true">·</span>
              <span>${active.style}</span>
            </p>
            <p class="prose" style="font-size:0.95rem; margin-top:0.25rem;">${active.summary}</p>
          </div>
          <div class="folio-sheet-stamp">
            ${createStampSVG(active, collected, entry ? entry.collectedAt : null, false)}
          </div>
        </div>
        <div class="folio-sheet-footer">
          <button type="button" class="btn btn-secondary" data-view-site="${active.id}">Read Field Notes</button>
          <a href="quiz.html?site=${encodeURIComponent(active.id)}" class="btn btn-primary">
            ${collected ? "Review Stamp Quiz" : "Answer Quiz to Stamp"}
          </a>
        </div>
      `;

      indexEl.querySelectorAll("[data-folio-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-folio-id");
          renderFolio();
        });
      });

      const viewBtn = sheetEl.querySelector("[data-view-site]");
      if (viewBtn) {
        viewBtn.addEventListener("click", () => openSiteModal(active.id));
      }
    }

    renderFolio();
    document.addEventListener("passport:updated", renderFolio);
  }

  /* Reusable Site Card Renderer */
  function buildSiteCardHTML(site, entry) {
    const collected = Boolean(entry);
    return `
      <article class="site-card reveal is-visible">
        <div class="site-card-media">
          <img src="${site.image}" alt="${site.alt}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
          <div class="site-card-fallback" style="display:none;">${site.name}</div>
          <div class="site-card-stamp-corner" title="${collected ? "Stamped in passport" : "Unstamped — earn in Stamp Quiz"}">
            ${createStampSVG(site, collected, entry ? entry.collectedAt : null, false)}
          </div>
        </div>
        <div class="site-card-body">
          <p class="kicker">${site.code} · ${site.district}</p>
          <h3 class="card-title">${site.name}</h3>
          <p class="meta-line">
            <span>${site.periodLabel}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${site.era}</span>
          </p>
          <p class="site-card-desc">${site.summary}</p>
          <div class="site-card-foot">
            <span class="stamp-state-text ${collected ? "is-collected" : ""}">${collected ? "Stamped" : "Unstamped"}</span>
            <div style="display:flex; gap:0.85rem; align-items:center;">
              <button type="button" class="btn-quiet" data-view-site="${site.id}" style="font-size:0.85rem;">Details</button>
              <a href="quiz.html?site=${encodeURIComponent(site.id)}" class="btn-quiet" style="font-size:0.85rem; color:var(--brass);">
                ${collected ? "Revisit" : "Stamp Quiz"}
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  /* Home Page: Featured 3 Site Cards */
  function initFeaturedCards() {
    const grid = document.getElementById("featured-sites-grid");
    if (!grid) return;

    function render() {
      const stamps = readStamps();
      const picks = [
        getSiteById("charminar"),
        getSiteById("ramappa"),
        getSiteById("qutb-shahi")
      ];
      grid.innerHTML = picks.map((s) => buildSiteCardHTML(s, stamps[s.id])).join("");
      grid.querySelectorAll("[data-view-site]").forEach((btn) => {
        btn.addEventListener("click", () => openSiteModal(btn.getAttribute("data-view-site")));
      });
    }

    render();
    document.addEventListener("passport:updated", render);
  }

  /* Explore Page: Filterable Heritage Sites Grid */
  function initExplorePage() {
    const grid = document.getElementById("explore-sites-grid");
    if (!grid) return;

    let periodFilter = "all";
    let stampFilter = "all";
    let searchQuery = "";

    const countEl = document.getElementById("explore-results-count");
    const searchInput = document.getElementById("explore-search");

    function render() {
      const stamps = readStamps();
      const q = searchQuery.trim().toLowerCase();

      const matches = HERITAGE_SITES.filter((site) => {
        const collected = Boolean(stamps[site.id]);
        if (periodFilter !== "all" && site.period !== periodFilter) return false;
        if (stampFilter === "stamped" && !collected) return false;
        if (stampFilter === "unstamped" && collected) return false;
        if (q) {
          const hay = `${site.name} ${site.district} ${site.style} ${site.summary} ${site.periodLabel}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (countEl) {
        countEl.textContent = `Showing ${matches.length} of ${HERITAGE_SITES.length} heritage sites`;
      }

      if (!matches.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <p class="kicker">No Matching Sites</p>
            <h3 class="card-title">Try adjusting your filters or search term</h3>
            <p class="prose" style="text-align:center;">No Telangana heritage site matched the selected criteria.</p>
            <button type="button" class="btn btn-secondary" id="clear-explore-filters">Clear Filters</button>
          </div>
        `;
        const clearBtn = document.getElementById("clear-explore-filters");
        if (clearBtn) {
          clearBtn.addEventListener("click", () => {
            periodFilter = "all";
            stampFilter = "all";
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            syncFilterButtons();
            render();
          });
        }
        return;
      }

      grid.innerHTML = matches.map((s) => buildSiteCardHTML(s, stamps[s.id])).join("");
      grid.querySelectorAll("[data-view-site]").forEach((btn) => {
        btn.addEventListener("click", () => openSiteModal(btn.getAttribute("data-view-site")));
      });
    }

    function syncFilterButtons() {
      document.querySelectorAll("[data-period-filter]").forEach((btn) => {
        const active = btn.getAttribute("data-period-filter") === periodFilter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-stamp-filter]").forEach((btn) => {
        const active = btn.getAttribute("data-stamp-filter") === stampFilter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    document.querySelectorAll("[data-period-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        periodFilter = btn.getAttribute("data-period-filter");
        syncFilterButtons();
        render();
      });
    });

    document.querySelectorAll("[data-stamp-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stampFilter = btn.getAttribute("data-stamp-filter");
        syncFilterButtons();
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value;
        render();
      });
    }

    syncFilterButtons();
    render();
    document.addEventListener("passport:updated", render);
  }

  /* Quiz Page: Interactive Stamp-Collector Quiz */
  function initQuizPage() {
    const stage = document.getElementById("quiz-stage");
    const miniGrid = document.getElementById("quiz-stamp-rail");
    const bestScoreEl = document.getElementById("quiz-best-score");
    if (!stage) return;

    const params = new URLSearchParams(window.location.search);
    const requestedSiteId = params.get("site");
    let currentIndex = Math.max(
      0,
      HERITAGE_SITES.findIndex((s) => s.id === requestedSiteId)
    );
    let selectedOption = null;
    let justEarned = false;
    let sessionScore = 0;
    let answeredInSession = {};
    let showingSummary = false;

    const keys = ["A", "B", "C", "D"];

    function updateBestScoreDisplay() {
      if (!bestScoreEl) return;
      const stats = readQuizStats();
      bestScoreEl.textContent = `${stats.bestScore}/${HERITAGE_SITES.length}`;
    }

    function renderMiniRail() {
      if (!miniGrid) return;
      const stamps = readStamps();
      miniGrid.innerHTML = HERITAGE_SITES.map((site, idx) => {
        const entry = stamps[site.id];
        const collected = Boolean(entry);
        const isCurrent = !showingSummary && idx === currentIndex;
        return `
          <button type="button" class="mini-stamp-btn ${isCurrent ? "is-current" : ""}" data-jump-index="${idx}" aria-label="Go to ${site.name} question">
            <div class="mini-stamp-svg">${createStampSVG(site, collected, entry ? entry.collectedAt : null, false)}</div>
            <span class="mini-stamp-label">${site.name}</span>
          </button>
        `;
      }).join("");

      miniGrid.querySelectorAll("[data-jump-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentIndex = Number(btn.getAttribute("data-jump-index"));
          selectedOption = null;
          justEarned = false;
          showingSummary = false;
          render();
        });
      });
    }

    function renderSummary() {
      const stamps = readStamps();
      const collectedCount = getCollectedCount();
      const stats = readQuizStats();
      if (sessionScore > stats.bestScore) {
        stats.bestScore = sessionScore;
      }
      stats.attempts = (stats.attempts || 0) + 1;
      writeQuizStats(stats);
      updateBestScoreDisplay();

      stage.innerHTML = `
        <div class="quiz-header-row">
          <span class="kicker">Passport Session Complete</span>
          <span class="meta-line tabular">Session Score: ${sessionScore}/${HERITAGE_SITES.length}</span>
        </div>
        <div style="display:grid; gap:0.75rem;">
          <h2 class="section-title">
            ${
              collectedCount === HERITAGE_SITES.length
                ? "Your Telangana Heritage Passport is Complete"
                : `${collectedCount} of ${HERITAGE_SITES.length} Heritage Stamps Collected`
            }
          </h2>
          <p class="prose">
            ${
              collectedCount === HERITAGE_SITES.length
                ? "You have earned every engraved stamp from Charminar to Qutb Shahi Heritage Park. Open your Stamp Book to review or print your completed folio."
                : "Revisit any unstamped monument below to answer its question and complete your full passport collection."
            }
          </p>
        </div>
        <div class="stamp-wall" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
          ${HERITAGE_SITES.map((site, idx) => {
            const entry = stamps[site.id];
            const collected = Boolean(entry);
            return `
              <button type="button" class="stamp-slot ${collected ? "is-collected" : ""}" data-summary-jump="${idx}">
                <div class="stamp-slot-svg">${createStampSVG(site, collected, entry ? entry.collectedAt : null, false)}</div>
                <span class="stamp-slot-name">${site.name}</span>
                <span class="stamp-slot-meta">${collected ? "Stamped" : "Retry"}</span>
              </button>
            `;
          }).join("")}
        </div>
        <div class="quiz-actions">
          <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
            <button type="button" class="btn btn-primary" id="quiz-open-drawer">Open Stamp Book</button>
            <button type="button" class="btn btn-secondary" id="quiz-restart">Play Again</button>
          </div>
          <a href="explore.html" class="btn-quiet">Explore All Sites</a>
        </div>
      `;

      stage.querySelectorAll("[data-summary-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentIndex = Number(btn.getAttribute("data-summary-jump"));
          selectedOption = null;
          justEarned = false;
          showingSummary = false;
          render();
        });
      });

      stage.querySelector("#quiz-open-drawer").addEventListener("click", openDrawer);
      stage.querySelector("#quiz-restart").addEventListener("click", () => {
        currentIndex = 0;
        selectedOption = null;
        justEarned = false;
        sessionScore = 0;
        answeredInSession = {};
        showingSummary = false;
        render();
      });

      renderMiniRail();
    }

    function render() {
      if (showingSummary) {
        renderSummary();
        return;
      }

      const site = HERITAGE_SITES[currentIndex];
      const stamps = readStamps();
      const entry = stamps[site.id];
      const collected = Boolean(entry);
      const isAnswered = selectedOption !== null;
      const isCorrect = isAnswered && selectedOption === site.quiz.answerIndex;

      stage.innerHTML = `
        <div class="quiz-header-row">
          <span class="kicker">Stamp ${currentIndex + 1} of ${HERITAGE_SITES.length} · ${site.code}</span>
          <span class="meta-line">
            <span>${site.district}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span class="${collected ? "stamp-state-text is-collected" : "stamp-state-text"}">${collected ? "Already Stamped" : "Unstamped"}</span>
          </span>
        </div>

        <div class="quiz-question-media">
          <div class="quiz-thumb">
            <img src="${site.image}" alt="${site.alt}" referrerpolicy="no-referrer">
          </div>
          <div style="display:grid; gap:0.45rem;">
            <span class="kicker">${site.name} · ${site.era}</span>
            <h2 class="quiz-question-text">${site.quiz.question}</h2>
          </div>
        </div>

        <div class="quiz-options" role="group" aria-label="Answer choices">
          ${site.quiz.options
            .map((opt, idx) => {
              let cls = "quiz-option";
              if (isAnswered) {
                if (idx === site.quiz.answerIndex) cls += " is-correct";
                else if (idx === selectedOption) cls += " is-incorrect";
              }
              return `
                <button type="button" class="${cls}" data-option-idx="${idx}" ${isAnswered ? "disabled" : ""}>
                  <span class="quiz-option-key">${keys[idx]}</span>
                  <span>${opt}</span>
                </button>
              `;
            })
            .join("")}
        </div>

        ${
          isAnswered
            ? `
          <div class="quiz-feedback ${isCorrect ? "is-success" : "is-error"}" role="status" aria-live="polite">
            <div style="display:grid; gap:0.35rem;">
              <strong style="font-family:var(--font-display); font-size:1.15rem; color:${isCorrect ? "var(--teal)" : "var(--lac)"};">
                ${
                  isCorrect
                    ? justEarned
                      ? `Correct — ${site.name} stamp added to your passport.`
                      : `Correct — ${site.name} stamp verified.`
                    : "Not quite — review the historical note and try again."
                }
              </strong>
              <p class="prose" style="font-size:0.92rem; color:var(--ink-primary);">${site.quiz.explanation}</p>
            </div>
            <div class="quiz-feedback-stamp">
              ${createStampSVG(site, isCorrect || collected, entry ? entry.collectedAt : null, justEarned)}
            </div>
          </div>
        `
            : ""
        }

        <div class="quiz-actions">
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            ${
              currentIndex > 0
                ? `<button type="button" class="btn btn-secondary" id="quiz-prev">Previous</button>`
                : ""
            }
            ${
              isAnswered && !isCorrect
                ? `<button type="button" class="btn btn-lac" id="quiz-retry">Try Again</button>`
                : ""
            }
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            ${
              currentIndex < HERITAGE_SITES.length - 1
                ? `<button type="button" class="btn btn-primary" id="quiz-next">${isAnswered ? "Next Monument" : "Skip"}</button>`
                : `<button type="button" class="btn btn-primary" id="quiz-finish">View Passport Summary</button>`
            }
          </div>
        </div>
      `;

      stage.querySelectorAll("[data-option-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-option-idx"));
          selectedOption = idx;
          if (idx === site.quiz.answerIndex) {
            if (!answeredInSession[site.id]) {
              answeredInSession[site.id] = true;
              sessionScore += 1;
            }
            justEarned = collectStamp(site.id);
            showToast(
              justEarned
                ? `Stamped: ${site.name} added to your Passport.`
                : `Verified: ${site.name}.`
            );
          } else {
            justEarned = false;
          }
          render();
        });
      });

      const prevBtn = stage.querySelector("#quiz-prev");
      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          currentIndex -= 1;
          selectedOption = null;
          justEarned = false;
          render();
        });
      }

      const retryBtn = stage.querySelector("#quiz-retry");
      if (retryBtn) {
        retryBtn.addEventListener("click", () => {
          selectedOption = null;
          justEarned = false;
          render();
        });
      }

      const nextBtn = stage.querySelector("#quiz-next");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          currentIndex += 1;
          selectedOption = null;
          justEarned = false;
          render();
        });
      }

      const finishBtn = stage.querySelector("#quiz-finish");
      if (finishBtn) {
        finishBtn.addEventListener("click", () => {
          showingSummary = true;
          render();
        });
      }

      renderMiniRail();
    }

    updateBestScoreDisplay();
    render();
    document.addEventListener("passport:updated", () => {
      updateBestScoreDisplay();
      render();
    });
  }

  /* Global Keyboard Support */
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSiteModal();
      closeDrawer();
    }
  });

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    initMobileNav();
    initDrawerTriggers();
    updateGlobalCounters();
    initScrollReveal();
    initHomeFolio();
    initFeaturedCards();
    initExplorePage();
    initQuizPage();
  });
})();
