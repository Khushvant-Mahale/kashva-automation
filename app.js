const PROJECTS = [
  {
    id: "satpur-b2b",
    num: "01",
    image: "assets/proj-01.jpg",
    category: "website",
    categoryLabel: "Website & B2B Portal",
    clientMeta: "Manufacturing & CNC Machining • Satpur MIDC • Timeline: 10 Days",
    title: "Satpur Precision Engineering — B2B Catalog & RFQ Portal",
    summary: "Replaced an IndiaMART-only listing with an export-ready product catalog and direct quote request flow.",
    outcome: "Direct RFQs without directory middlemen",
    stats: [
      { value: "48 SKUs", label: "Structured Spec Pages" },
      { value: "< 1.1s", label: "Mobile Page Load" },
      { value: "100%", label: "Direct Owned Leads" }
    ],
    problem: "Industrial procurement managers searching on Google only saw shared third-party directory listings, which routed every buyer inquiry to 10 competing workshops simultaneously and forced constant price-cutting.",
    solution: "Engineered a fast, mobile-first B2B catalog website organized by machining capability and tolerance grade, paired with downloadable PDF technical datasheets and a 1-click WhatsApp + email RFQ form.",
    phases: [
      { step: "Days 1–3", text: "Product taxonomy audit, competitor positioning & PDF spec digitization." },
      { step: "Days 4–7", text: "Responsive catalog UI, RFQ form routing & SSL/HTTPS deployment." },
      { step: "Days 8–10", text: "Google Business Profile link update, SEO meta setup & staff handover." }
    ],
    features: [
      "Category-wise CNC & industrial product catalog",
      "Downloadable technical spec sheets (PDF)",
      "Direct WhatsApp & email RFQ routing",
      "HTTPS security & local MIDC SEO structure"
    ],
    impact: "Gives outstation and export buyers immediate confidence in factory capabilities while capturing inquiries directly instead of paying recurring directory lead fees.",
    tech: ["HTML5", "Editorial CSS", "JavaScript", "FastAPI Forms"]
  },
  {
    id: "medcare-dental",
    num: "02",
    image: "assets/proj-02.jpg",
    category: "landing",
    categoryLabel: "Landing Page",
    clientMeta: "Dental & Implant Clinic • Urban Healthcare • Timeline: 5 Days",
    title: "MedCare Dental & Implant Center — Booking Funnel",
    summary: "Mobile-first treatment landing page engineered for Google and Instagram ads with 30-second slot requests.",
    outcome: "2x faster mobile booking flow",
    stats: [
      { value: "30 sec", label: "Slot Request Flow" },
      { value: "0 px", label: "Mobile Overflow" },
      { value: "3x", label: "Clearer CTA Hierarchy" }
    ],
    problem: "Paid search and Instagram traffic landed on a slow multi-page template with horizontal overflow on 390px screens, forcing patients to pinch-zoom just to find the clinic phone number.",
    solution: "Designed a focused single-goal consultation landing page putting doctor credentials, patient review highlights, treatment clarity, and a sticky tap-to-call / WhatsApp booking bar front and center.",
    phases: [
      { step: "Day 1", text: "Mobile UX audit, ad-message match & treatment offer framing." },
      { step: "Days 2–4", text: "Responsive landing build, review proof strip & instant callback form." },
      { step: "Day 5", text: "Speed optimization, conversion tracking & front-desk alert test." }
    ],
    features: [
      "390px mobile-first layout with zero overflow",
      "Tap-to-call & direct WhatsApp consultation bar",
      "Doctor profile & patient review section",
      "Instant lead alert to front-desk team"
    ],
    impact: "Eliminates mobile drop-off from paid campaigns so prospective patients book a consultation in two taps instead of calling around.",
    tech: ["Responsive UI", "Conversion Copy", "WhatsApp Link"]
  },
  {
    id: "godavari-erp",
    num: "03",
    image: "assets/proj-03.jpg",
    category: "erp",
    categoryLabel: "Custom ERP",
    clientMeta: "Agro & Packaging Unit • B2B Operations • Timeline: 3 Weeks",
    title: "Godavari Agro & Packaging — Inventory & Quotation ERP",
    summary: "Replaced fragmented Excel sheets and WhatsApp messages with a centralized stock, quote, and dispatch ledger.",
    outcome: "Saved 10+ hrs/week on manual quotes",
    stats: [
      { value: "2 min", label: "Branded Quote PDF" },
      { value: "10+ hrs", label: "Weekly Admin Saved" },
      { value: "100%", label: "Live Stock Visibility" }
    ],
    problem: "Sales executives wasted 30–45 minutes per quote calling the storekeeper to verify raw-material stock and manually formatting GST proforma invoices across multiple Excel files.",
    solution: "Built a lightweight web-based internal ERP with live SKU stock counts, automated low-stock reorder alerts, 1-click branded PDF quotation generation, and end-to-end dispatch tracking.",
    phases: [
      { step: "Week 1", text: "Shadowed sales & store workflow; modeled SKUs, tax rules & quote templates." },
      { step: "Week 2", text: "Built FastAPI + database backend, PDF quote engine & role logins." },
      { step: "Week 3", text: "Imported opening stock, trained staff & launched daily dispatch board." }
    ],
    features: [
      "Real-time SKU stock & reorder threshold alerts",
      "1-click branded GST / proforma quote PDF",
      "Order pipeline from Inquiry to Dispatched",
      "Role-based access for Owner, Sales & Store"
    ],
    impact: "Turns a fragmented Excel-and-WhatsApp operation into one source of truth where owners check pending orders and margins in seconds.",
    tech: ["Python", "FastAPI", "SQLite / PostgreSQL", "PDF Engine"]
  },
  {
    id: "sahyadri-realty",
    num: "04",
    image: "assets/proj-04.jpg",
    category: "landing",
    categoryLabel: "Landing Page",
    clientMeta: "Real Estate Developer • Residential Launch • Timeline: 7 Days",
    title: "Sahyadri Builders — Residential Launch Showcase",
    summary: "Interactive property showcase with floor plans, location highlights, and gated brochure download for site visits.",
    outcome: "Higher qualified site-visit bookings",
    stats: [
      { value: "2 & 3 BHK", label: "Interactive Unit Tabs" },
      { value: "1-Tap", label: "Brochure + WhatsApp" },
      { value: "Zero", label: "PDF Bloat on Load" }
    ],
    problem: "Prospects clicking Meta ads were sent straight to a 25MB PDF brochure that stalled on mobile data, causing high bounce rates before buyers ever saw unit layouts or location advantages.",
    solution: "Built a lightweight architectural showcase page with interactive 2BHK / 3BHK floor-plan tabs, commute landmark highlights, RERA transparency, and instant brochure delivery via WhatsApp.",
    phases: [
      { step: "Days 1–2", text: "Compressed floor plans, structured buyer FAQs & RERA compliance block." },
      { step: "Days 3–5", text: "Interactive unit switcher, site-visit scheduler & WhatsApp handoff." },
      { step: "Days 6–7", text: "Mobile performance tuning & sales CRM sheet integration." }
    ],
    features: [
      "Interactive 2BHK / 3BHK floor-plan tabs",
      "Instant brochure request & WhatsApp follow-up",
      "Landmark & commute distance breakdown",
      "Direct sync into sales follow-up sheet"
    ],
    impact: "Pre-qualifies homebuyers with unit sizes and location context before they book a site visit, saving sales managers unqualified calls.",
    tech: ["HTML/CSS/JS", "Interactive UI", "CRM Webhook"]
  },
  {
    id: "apex-pharma",
    num: "05",
    image: "assets/proj-05.jpg",
    category: "erp",
    categoryLabel: "Custom ERP",
    clientMeta: "Wholesale Distribution • 1,200+ SKUs • Timeline: 3 Weeks",
    title: "Apex Pharma Distributors — B2B Dealer Order Portal",
    summary: "Self-serve wholesale ordering portal for chemists and clinics with batch visibility and invoice records.",
    outcome: "Faster repeat dealer ordering",
    stats: [
      { value: "1,200+", label: "Searchable SKUs" },
      { value: "2 Clicks", label: "Repeat Dealer Order" },
      { value: "80% Less", label: "Manual Order Entry" }
    ],
    problem: "Office operators spent two hours every evening deciphering handwritten WhatsApp photo orders from retail chemists, leading to wrong quantities and delayed morning dispatches.",
    solution: "Launched a clean mobile-friendly B2B ordering portal where verified dealers search SKUs, see live availability and tier pricing, reorder past carts in two clicks, and view ledger balances.",
    phases: [
      { step: "Week 1", text: "Cleaned 1,200-item SKU catalog, dealer price tiers & batch metadata." },
      { step: "Week 2", text: "Built fast search catalog, quick-reorder cart & invoice history view." },
      { step: "Week 3", text: "Onboarded top 25 chemists and enabled WhatsApp order confirmations." }
    ],
    features: [
      "Fast SKU search & quick-reorder list",
      "Dealer-specific pricing & credit alerts",
      "Batch & expiry visibility on products",
      "Automated order confirmation message"
    ],
    impact: "Frees back-office staff from manual typing errors while making it effortless for repeat dealers to place larger, more frequent orders.",
    tech: ["FastAPI", "JavaScript", "PostgreSQL"]
  },
  {
    id: "leadforge-ai",
    num: "06",
    image: "assets/proj-06.jpg",
    category: "automation",
    categoryLabel: "AI & Automation",
    clientMeta: "Kashva Internal Flagship • B2B Sales Ops • Timeline: Built In-House",
    title: "LeadForge AI — Chromium Lead Discovery & CRM",
    summary: "Automated Chromium business discovery, UX/SSL auditing, lead scoring, and personalized outreach CRM.",
    outcome: "Audits 100+ local businesses automatically",
    stats: [
      { value: "4 Stages", label: "End-to-End Pipeline" },
      { value: "390px", label: "Automated UX Audit" },
      { value: "1-Click", label: "WhatsApp & Email CRM" }
    ],
    problem: "Prospecting manually—searching Maps, opening each business website, testing mobile layout, hunting for emails, and drafting tailored DMs—took 15+ minutes per lead.",
    solution: "Built a Playwright Chromium discovery and multi-page crawler paired with an AI/signal scoring engine and a live FastAPI CRM dashboard that pre-fills personalized WhatsApp & email pitches.",
    phases: [
      { step: "Stage 1", text: "Playwright Google Maps discovery with category & MIDC deduplication." },
      { step: "Stage 2", text: "Headless Chromium UX audit (HTTPS, 390px overflow, forms, email/IG)." },
      { step: "Stage 3", text: "Lead scoring, offer bucketing & local CRM dashboard with live scraper." }
    ],
    features: [
      "Automated Maps discovery & deduplication",
      "390px mobile overflow, HTTPS & form checks",
      "1-click pre-filled WhatsApp & Email drafts",
      "Persistent CSV + CRM pipeline tracking"
    ],
    impact: "Compresses days of manual lead research into minutes while ensuring every outreach message cites a verified observation.",
    tech: ["Python", "Playwright Chromium", "Gemini AI", "FastAPI"]
  },
  {
    id: "aura-clinic",
    num: "07",
    image: "assets/proj-07.jpg",
    category: "website",
    categoryLabel: "Website & B2B Portal",
    clientMeta: "Aesthetic & Dermatology Clinic • Brand Rebuild • Timeline: 8 Days",
    title: "Aura Aesthetic & Skin Studio — Brand Website",
    summary: "Editorial multi-treatment website replacing an outdated non-HTTPS template with online consultation intake.",
    outcome: "Clean SSL & mobile-ready credibility",
    stats: [
      { value: "HTTPS", label: "Zero Security Warnings" },
      { value: "6 Pages", label: "Treatment Guides" },
      { value: "95+", label: "Performance Readiness" }
    ],
    problem: "The studio's legacy HTTP website triggered 'Not Secure' browser warnings, looked dated on mobile, and buried high-value dermatology treatments inside a generic single paragraph.",
    solution: "Rebuilt a calm, editorial HTTPS website with dedicated pages per core treatment, transparent FAQ blocks, Instagram gallery integration, and a pre-consultation intake form.",
    phases: [
      { step: "Days 1–2", text: "Content structure, treatment hierarchy & SSL/domain cleanup." },
      { step: "Days 3–6", text: "Editorial UI design, treatment pages & mobile intake form." },
      { step: "Days 7–8", text: "Cross-device QA, speed polish & clinic handover." }
    ],
    features: [
      "Dedicated SEO pages per core treatment",
      "HTTPS security & fast mobile load times",
      "Pre-consultation patient intake form",
      "Instagram gallery & clinic review strip"
    ],
    impact: "Brings online presentation up to the standard of the clinic's in-person experience, turning skeptical visitors into booked consultations.",
    tech: ["HTML5", "CSS Grid", "JavaScript", "Form Routing"]
  },
  {
    id: "vardhman-jobcard",
    num: "08",
    image: "assets/proj-08.jpg",
    category: "erp",
    categoryLabel: "Custom ERP",
    clientMeta: "Custom Metal Fabrication • Factory Floor • Timeline: 3 Weeks",
    title: "Vardhman Fabrication — Job-Card & Production Tracker",
    summary: "Shop-floor-to-office tracking dashboard for custom fabrication orders, vendor POs, and owner summaries.",
    outcome: "Zero lost factory-floor job updates",
    stats: [
      { value: "5 Stages", label: "Live Floor Tracking" },
      { value: "Zero", label: "Lost Paper Job Cards" },
      { value: "Daily", label: "Owner P&L Summary" }
    ],
    problem: "Paper job cards routinely got smudged or lost between cutting, welding, and finishing bays—forcing supervisors to walk the floor whenever a client called for a delivery update.",
    solution: "Delivered a tablet-friendly job-card tracker linking every order across production stages with timestamps, vendor purchase-order tracking, delay flags, and a 1-page owner dashboard.",
    phases: [
      { step: "Week 1", text: "Mapped 5 shop-floor stages, vendor PO inputs & delay rules." },
      { step: "Week 2", text: "Built tablet-ready stage-update board & purchase inward ledger." },
      { step: "Week 3", text: "Tested on workshop tablets and launched daily owner summary view." }
    ],
    features: [
      "Digital job cards with stage timestamps",
      "Pending delivery & bottleneck highlights",
      "Vendor purchase order & inward tracking",
      "1-page daily summary view for management"
    ],
    impact: "Gives management instant visibility into late jobs and bottlenecks while giving customers accurate, reliable delivery dates.",
    tech: ["Python", "FastAPI", "SQLite", "Web Dashboard"]
  }
];

const grid = document.getElementById("projectsGrid");
const tabs = document.querySelectorAll(".tab-btn");
const modal = document.getElementById("projectModal");
const scrollProgress = document.getElementById("scrollProgress");
let currentVisibleProjects = [...PROJECTS];
let activeProjectIndex = 0;

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
);

function attachStaticReveals() {
  const staticTargets = document.querySelectorAll(
    ".section-head, .service-card, .process-card, .contact-grid > div, .contact-form"
  );
  staticTargets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${(idx % 3) * 70}ms`;
    revealObserver.observe(el);
  });
}

function renderProjects(filter = "all", immediateReveal = false) {
  currentVisibleProjects = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = "";

  currentVisibleProjects.forEach((p, idx) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.style.transitionDelay = `${Math.min(idx * 55, 280)}ms`;
    card.innerHTML = `
      <div class="card-media">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <span class="media-index">${p.num}</span>
      </div>
      <div class="card-body">
        <span class="badge">${p.categoryLabel}</span>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="card-foot">
          <span class="outcome-text">${p.outcome}</span>
          <span class="view-link">Read Case Study &rarr;</span>
        </div>
      </div>
    `;
    card.addEventListener("click", () => openModalByIndex(idx));
    grid.appendChild(card);

    if (immediateReveal) {
      requestAnimationFrame(() => card.classList.add("is-visible"));
    } else {
      revealObserver.observe(card);
    }
  });
}

function openModalByIndex(idx) {
  if (!currentVisibleProjects.length) return;
  activeProjectIndex = (idx + currentVisibleProjects.length) % currentVisibleProjects.length;
  const p = currentVisibleProjects[activeProjectIndex];

  document.getElementById("mCategory").textContent = `${p.num} / ${p.categoryLabel}`;
  document.getElementById("mTitle").textContent = p.title;
  document.getElementById("mMeta").textContent = p.clientMeta;
  document.getElementById("mProblem").textContent = p.problem;
  document.getElementById("mSolution").textContent = p.solution;
  document.getElementById("mImpact").textContent = p.impact;

  document.getElementById("mPreview").innerHTML = `<img src="${p.image}" alt="${p.title}" />`;
  document.getElementById("mStats").innerHTML = p.stats
    .map((s) => `<div class="case-stat"><strong>${s.value}</strong><span>${s.label}</span></div>`)
    .join("");
  document.getElementById("mPhases").innerHTML = p.phases
    .map((ph) => `<li><strong>${ph.step}:</strong> ${ph.text}</li>`)
    .join("");
  document.getElementById("mFeatures").innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
  document.getElementById("mTech").innerHTML = p.tech.map((t) => `<span class="chip">${t}</span>`).join("");

  const waText = encodeURIComponent(`Hi Kashva Automation Services! I read the case study "${p.title}" and want to discuss something similar.`);
  const mailSubject = encodeURIComponent(`Case Study Inquiry: ${p.title}`);
  const mailBody = encodeURIComponent(`Hi Kashva Automation Services,\n\nI read the "${p.title}" case study and would like to discuss a similar build.\n\nName / Company:\nPhone:\n`);
  document.getElementById("mWaBtn").href = `https://wa.me/919881519918?text=${waText}`;
  document.getElementById("mEmailBtn").href = `mailto:kashva.services@gmail.com?subject=${mailSubject}&body=${mailBody}`;

  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.querySelector(".modal-dialog").scrollTop = 0;
}

function closeModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("mPrevBtn").addEventListener("click", () => openModalByIndex(activeProjectIndex - 1));
document.getElementById("mNextBtn").addEventListener("click", () => openModalByIndex(activeProjectIndex + 1));

tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter, true);
  });
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (modal.classList.contains("hidden")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") openModalByIndex(activeProjectIndex - 1);
  if (e.key === "ArrowRight") openModalByIndex(activeProjectIndex + 1);
});

function buildInquiryMessage() {
  const name = document.getElementById("cName").value.trim() || "a prospective client";
  const need = document.getElementById("cNeed").value;
  const notes = document.getElementById("cNotes").value.trim();
  return `Hi Kashva Automation Services! I'm ${name}. Looking for: ${need}.${notes ? ` Details: ${notes}` : ""}`;
}

document.getElementById("auditForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = buildInquiryMessage();
  const waUrl = `https://wa.me/919881519918?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener");
  document.getElementById("formFeedback").textContent = "Opening WhatsApp with your pre-filled inquiry...";
});

document.getElementById("sendEmailBtn").addEventListener("click", () => {
  const nameInput = document.getElementById("cName");
  if (!nameInput.value.trim()) {
    nameInput.reportValidity();
    return;
  }
  const msg = buildInquiryMessage();
  const need = document.getElementById("cNeed").value;
  const mailUrl = `mailto:kashva.services@gmail.com?subject=${encodeURIComponent(`Project Inquiry: ${need}`)}&body=${encodeURIComponent(msg)}`;
  window.location.href = mailUrl;
  document.getElementById("formFeedback").textContent = "Opening your email client to kashva.services@gmail.com...";
});

let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        scrollProgress.style.transform = `scaleX(${ratio})`;
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);

attachStaticReveals();
renderProjects("all", false);
