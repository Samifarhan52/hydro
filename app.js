const HERO_CASES = {
  lift: {
    title: "Sewage Lift Station Deep Clean",
    img: "assets/images/tank-lift-station-before-after.jpg",
    alt: "Before and after sewage lift station full deep cleaning in Dubai",
    caption: "Complete sludge extraction, PPE technician washdown, float-switch & submersible pump restoration."
  },
  septic: {
    title: "Underground Septic Chamber Desludging",
    img: "assets/images/septic-chamber-before-after.jpg",
    alt: "Before and after septic chamber cleaning in Dubai",
    caption: "Thick anaerobic sludge crust pumped out and concrete surfaces pressure-washed spotless."
  },
  jetting: {
    title: "High-Pressure Hydro Jetting Pipe Scour",
    img: "assets/images/hydro-jetting-pipe-comparison.jpg",
    alt: "Before and after hydro jetting clogged sewer pipe comparison",
    caption: "360-degree high-pressure water jets remove grease, scale, and debris to restore full flow."
  }
};

const SERVICES = {
  "sewage-tank": {
    badge: "Deep Sanitation",
    response: "Emergency & Scheduled",
    title: "Sewage, Lift Station & Septic Tank Full Deep Cleaning",
    desc: "Heavy sludge, hardened grease caps, and hydrogen sulfide buildup destroy submersible pumps and trigger severe foul-odor backups. Our confined-space certified crew pumps out waste completely, scrapes every wall and floor, pressure-washes, and restores pumps and float switches.",
    list: [
      "Vacuum tanker dewatering & complete sludge extraction",
      "Confined-space PPE entry with gas monitoring & ventilation",
      "High-pressure wall, ladder, chain & floor washdown",
      "Float switch, guide-rail & pump intake descaling + sanitization"
    ],
    img: "assets/images/septic-chamber-before-after.jpg",
    alt: "Septic and sewage tank deep cleaning before and after",
    target: "Villas, Towers, Camps",
    outcome: "Zero Sludge & Odor-Free",
    quoteOption: "Sewage / Septic Tank Deep Cleaning"
  },
  "gutter-tank": {
    badge: "Stormwater & Sumps",
    response: "Pre-Rain & Flood Ready",
    title: "Gutter, Stormwater & Basement Sump Tank Cleaning",
    desc: "Sandstorms, leaves, oil residue, and silt choke basement dewatering pits and parking-deck gutter tanks across Dubai. We extract heavy sediment and flush inlet channels so pumps operate reliably during heavy rain or washdowns.",
    list: [
      "Heavy sand, silt & debris vacuum removal from deep sumps",
      "Basement car-park trench & storm gutter channel flushing",
      "Submersible sump pump strainer & check-valve cleaning",
      "Before & after handover inspection photos for FM teams"
    ],
    img: "assets/images/tank-inspection-clean.jpg",
    alt: "Clean sump tank inspection view after deep cleaning",
    target: "Basements, Malls, Villas",
    outcome: "Flood-Ready Drainage",
    quoteOption: "Gutter & Stormwater Tank Cleaning"
  },
  "hydro-jetting": {
    badge: "Up to 4,000 PSI",
    response: "60–90 Min Dubai Dispatch",
    title: "Hydro High-Pressure Water Jetting for Drainline Blockages",
    desc: "Stop paying for temporary snaking that only pokes a small hole in grease clogs. Our truck-mounted hydro jetters drive rear-propelled nozzles down main lines, kitchen stacks, and villa garden drains—scouring 100% of pipe walls clean.",
    list: [
      "Clears solidified kitchen grease, FOG, soap scum & sand silt",
      "Specialized root-cutting & rotary nozzles for tree roots",
      "Non-invasive no-dig clearing under driveways & villa lawns",
      "Safe for PVC, HDPE, cast iron & vitrified clay pipes"
    ],
    img: "assets/images/drainpipe-before-after.jpg",
    alt: "Before and after underground drainpipe hydro jetting",
    target: "Main Lines & Kitchens",
    outcome: "100% Full-Bore Flow",
    quoteOption: "Hydro High-Pressure Water Jetting"
  },
  "grease-cctv": {
    badge: "Commercial & Diagnostics",
    response: "Same-Day Service",
    title: "Commercial Grease Trap Pumping & CCTV Drain Surveys",
    desc: "Restaurants, hotels, and cloud kitchens rely on scheduled grease trap pump-outs and HD pipe camera diagnostics to eliminate recurring backups, municipal fines, and unexpected kitchen downtime.",
    list: [
      "Full grease trap pumping, baffle scraping & line hydro-flush",
      "HD CCTV drain camera survey to locate cracks, dips & roots",
      "Zero-guesswork AED quotation before any repair work",
      "Flexible monthly or quarterly AMC preventive packages"
    ],
    img: "assets/images/hydro-jetting-nozzle-diagram.jpg",
    alt: "High pressure hydro jetting nozzle and sewer pipe diagnostic diagram",
    target: "Restaurants & Hotels",
    outcome: "Compliant & Backup-Free",
    quoteOption: "Combined Tank Clean + Drainline Jetting"
  }
};

// Mobile drawer
const navToggle = document.getElementById("navToggle");
const mobileDrawer = document.getElementById("mobileDrawer");
if (navToggle && mobileDrawer) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileDrawer.hidden = isOpen;
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    });
  });
}

// Hero showcase switcher
const heroCaseTitle = document.getElementById("heroCaseTitle");
const heroCaseImage = document.getElementById("heroCaseImage");
const heroCaseCaption = document.getElementById("heroCaseCaption");
document.querySelectorAll(".showcase-switcher [data-case]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = HERO_CASES[btn.dataset.case];
    if (!data) return;

    document.querySelectorAll(".showcase-switcher [data-case]").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    heroCaseTitle.textContent = data.title;
    heroCaseImage.src = data.img;
    heroCaseImage.alt = data.alt;
    heroCaseCaption.textContent = data.caption;
  });
});

// Service tabs
const svcEls = {
  badge: document.getElementById("svcBadge"),
  response: document.getElementById("svcResponse"),
  title: document.getElementById("svcTitle"),
  desc: document.getElementById("svcDesc"),
  list: document.getElementById("svcList"),
  img: document.getElementById("svcImage"),
  target: document.getElementById("svcSpecTarget"),
  outcome: document.getElementById("svcSpecOutcome"),
  quoteBtn: document.getElementById("svcQuoteBtn")
};

document.querySelectorAll(".service-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const svc = SERVICES[tab.dataset.service];
    if (!svc) return;

    document.querySelectorAll(".service-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    svcEls.badge.textContent = svc.badge;
    svcEls.response.textContent = svc.response;
    svcEls.title.textContent = svc.title;
    svcEls.desc.textContent = svc.desc;
    svcEls.img.src = svc.img;
    svcEls.img.alt = svc.alt;
    svcEls.target.textContent = svc.target;
    svcEls.outcome.textContent = svc.outcome;
    svcEls.quoteBtn.dataset.preselect = svc.quoteOption;
    svcEls.list.innerHTML = svc.list.map((item) => `<li>${item}</li>`).join("");
  });
});

// Gallery filters
document.querySelectorAll(".gallery-filters [data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll(".gallery-filters [data-filter]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll("#galleryGrid .gallery-card").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

// Lightbox modal
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll(".gallery-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    lightboxImg.src = trigger.dataset.img;
    lightboxImg.alt = trigger.dataset.title;
    lightboxTitle.textContent = trigger.dataset.title;
    lightboxDesc.textContent = trigger.dataset.desc;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
document.getElementById("lightboxQuoteLink").addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// Instant Estimator Logic
const state = {
  service: "Sewage / Septic Tank Deep Cleaning",
  base: 850,
  scale: "Villa / Residential",
  mult: 1,
  urgency: "Same-Day Scheduled",
  add: 0
};

const estEls = {
  price: document.getElementById("estimatePrice"),
  service: document.getElementById("sumService"),
  scale: document.getElementById("sumScale"),
  urgency: document.getElementById("sumUrgency"),
  crew: document.getElementById("sumCrew"),
  waBtn: document.getElementById("whatsappQuoteBtn"),
  name: document.getElementById("clientName"),
  phone: document.getElementById("clientPhone"),
  area: document.getElementById("clientArea"),
  feedback: document.getElementById("formFeedback")
};

function getCrewRecommendation(serviceName) {
  if (serviceName.includes("Jetting") && serviceName.includes("Combined")) {
    return "Vacuum Tanker + 4,000 PSI Hydro Jetter + PPE Crew";
  }
  if (serviceName.includes("Jetting")) {
    return "4,000 PSI Hydro-Jetting Van + Rotary Nozzle Kit";
  }
  return "Vacuum Tanker + Confined-Space PPE Crew";
}

function renderEstimate() {
  const low = Math.max(450, Math.round((state.base * state.mult + state.add) / 50) * 50);
  const high = Math.round((low * 1.45) / 50) * 50;

  estEls.price.textContent = `AED ${low.toLocaleString()} – ${high.toLocaleString()}`;
  estEls.service.textContent = state.service;
  estEls.scale.textContent = state.scale;
  estEls.urgency.textContent = state.urgency;
  estEls.crew.textContent = getCrewRecommendation(state.service);

  const clientDetails = [
    estEls.name.value.trim() ? `Name: ${estEls.name.value.trim()}` : null,
    estEls.phone.value.trim() ? `Phone: ${estEls.phone.value.trim()}` : null,
    estEls.area.value.trim() ? `Location/Notes: ${estEls.area.value.trim()}` : null
  ].filter(Boolean).join(" | ");

  const message =
    `Hello HydroFlow Dubai, I'd like a quote:\n` +
    `• Service: ${state.service}\n` +
    `• Property: ${state.scale}\n` +
    `• Priority: ${state.urgency}\n` +
    `• Indicative Estimate: AED ${low.toLocaleString()} – ${high.toLocaleString()}` +
    (clientDetails ? `\n• Client: ${clientDetails}` : "");

  estEls.waBtn.href = `https://wa.me/971523529594?text=${encodeURIComponent(message)}`;
}

function bindChoiceGroup(containerId, onSelect) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.querySelectorAll(".neu-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".neu-choice").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      onSelect(btn);
      renderEstimate();
    });
  });
}

bindChoiceGroup("serviceOptions", (btn) => {
  state.service = btn.dataset.value;
  state.base = Number(btn.dataset.base);
});

bindChoiceGroup("scaleOptions", (btn) => {
  state.scale = btn.dataset.value;
  state.mult = Number(btn.dataset.mult);
});

bindChoiceGroup("urgencyOptions", (btn) => {
  state.urgency = btn.dataset.value;
  state.add = Number(btn.dataset.add);
});

// Preselect service from Services Console button
svcEls.quoteBtn.addEventListener("click", () => {
  const targetValue = svcEls.quoteBtn.dataset.preselect;
  const match = Array.from(document.querySelectorAll("#serviceOptions .neu-choice"))
    .find((btn) => btn.dataset.value === targetValue);
  if (match) match.click();
});

[estEls.name, estEls.phone, estEls.area].forEach((input) => {
  input.addEventListener("input", renderEstimate);
});

document.getElementById("quoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nameVal = estEls.name.value.trim();
  const phoneVal = estEls.phone.value.trim();

  if (!nameVal || phoneVal.length < 7) {
    estEls.feedback.classList.add("error");
    estEls.feedback.textContent = "Please enter your name and a valid mobile number so our engineer can call you back.";
    return;
  }

  estEls.feedback.classList.remove("error");
  estEls.feedback.textContent =
    `Dispatch request prepared for ${nameVal} (${phoneVal}). Call 052 352 9594 immediately or click WhatsApp to send your job brief.`;
});

renderEstimate();
