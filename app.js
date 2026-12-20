(function () {
  const data = window.PORTFOLIO;
  const $ = (id) => document.getElementById(id);

  const esc = (value) =>
    String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const PENDING = '<span class="pending">To be added</span>';
  const show = (value) => (value === null || value === undefined || value === "" ? PENDING : esc(value));

  const imageSlot = (img, extraClass = "") =>
    img && img.src
      ? `<img src="${esc(img.src)}" alt="${esc(img.alt || "")}" loading="lazy" class="${extraClass}">`
      : `<div class="img-slot ${extraClass}" role="img" aria-label="${esc((img && img.alt) || "Photo to be added")}">
           <span class="img-slot-label">Photo to be added</span>
           <span class="img-slot-hint">Add a file to /images and set its path in content.js</span>
         </div>`;

  /* HERO */
  const { hero, meta } = data;
  $("heroRoot").innerHTML = `
    <div class="hero-copy">
      <p class="eyebrow reveal">${esc(hero.eyebrow)}</p>
      <h1 id="hero-title" class="hero-title reveal">${esc(hero.headline)}</h1>
      <p class="hero-intro reveal">${esc(hero.intro)}</p>
      ${hero.introSecondary ? `<p class="hero-intro hero-intro--sub reveal">${esc(hero.introSecondary)}</p>` : ""}
      <div class="cta-row reveal">
        <a class="btn btn-primary" href="#case-studies">See the case studies</a>
        <a class="btn btn-ghost" href="#contact">Get in touch</a>
      </div>
    </div>
    <div class="hero-portrait reveal">
      <span class="portrait-tag">${esc(meta.nickname)}</span>
      <img src="${esc(hero.portrait.src)}" alt="${esc(hero.portrait.alt)}" width="900" height="1125" fetchpriority="high">
    </div>`;

  $("heroMeta").innerHTML = `
    <dl class="wrap meta-row">
      <div><dt>Name</dt><dd>${esc(meta.name)} (${esc(meta.nickname)})</dd></div>
      <div><dt>Role</dt><dd>${esc(meta.role)}</dd></div>
      <div><dt>Based in</dt><dd>${esc(meta.location)}</dd></div>
      <div><dt>In the field since</dt><dd>${esc(meta.inFieldSince)}</dd></div>
      <div><dt>Open to</dt><dd>${esc(meta.targetRole)}</dd></div>
    </dl>`;

  /* HIGHLIGHTS */
  $("highlightsRoot").innerHTML = data.highlights
    .map(
      (h) => `
      <li class="stat reveal ${h.placeholder ? "is-placeholder" : ""}">
        <span class="stat-num">${h.value === null ? "—" : esc(h.value)}</span>
        <span class="stat-label">${esc(h.label)}</span>
        ${h.context ? `<span class="stat-context">${esc(h.context)}</span>` : ""}
      </li>`
    )
    .join("");

  /* EXPERIENCE */
  $("experienceRoot").innerHTML = data.experience
    .map((job) => {
      const list = (items) => `<ul class="bullets">${items.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
      const pointsBody = job.points.length
        ? `${job.pointsTitle ? `<h4 class="exp-subhead">${esc(job.pointsTitle)}</h4>` : ""}${list(job.points)}`
        : `<p class="placeholder-note">Role details, dates, and achievements to be added.</p>`;
      const achievements = job.achievements && job.achievements.length
        ? `<div class="exp-achieve"><h4 class="exp-subhead">Key achievements</h4>${list(job.achievements)}</div>`
        : "";
      const points = pointsBody + achievements;
      return `
      <li class="exp reveal ${job.featured || job.placeholder ? "exp--featured" : ""} ${job.placeholder ? "is-placeholder" : ""}">
        <div class="exp-side">
          <p class="exp-period">${show(job.period)}</p>
          <h3 class="exp-company">${esc(job.company)}</h3>
          <p class="exp-sector">${show(job.sector)}</p>
        </div>
        <div class="exp-body">
          <p class="exp-title">${show(job.title)}</p>
          ${job.summary ? `<p class="exp-summary">${esc(job.summary)}</p>` : ""}
          ${points}
        </div>
      </li>`;
    })
    .join("");

  $("sideRoot").innerHTML = data.sideProjects
    .map(
      (s) => `
      <li class="side">
        <span class="chip">${esc(s.tag)}</span>
        <h4>${esc(s.title)}</h4>
        <p>${esc(s.text)}</p>
      </li>`
    )
    .join("");

  /* CASE STUDIES */
  const categories = ["All", ...data.caseStudyCategories];
  $("filterRoot").innerHTML = categories
    .map(
      (c, i) =>
        `<button type="button" class="filter" data-filter="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`
    )
    .join("");

  const BUDGET_TYPE = {
    planned: "Planned",
    actual: "Actual spend",
    contracted: "Contracted",
    identified: "Identified items",
  };
  const budgetBlock = (lines) =>
    lines && lines.length
      ? `<div class="kv-grid">${lines
          .map(
            (l) => `<div class="kv">
              <span class="kv-label">${esc(l.label)}<span class="kv-type">${esc(BUDGET_TYPE[l.type] || l.type)}</span></span>
              <span class="kv-value">${esc(l.value)}</span>
            </div>`
          )
          .join("")}</div>`
      : `<p>${PENDING}</p>`;

  const scopeBlock = (scope) =>
    Array.isArray(scope) && scope.length
      ? `<ul class="bullets">${scope.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>`
      : `<p>${show(scope)}</p>`;

  const factRow = (cs) =>
    [
      ["Company", cs.company],
      ["Client", cs.client],
      ["Event type", cs.eventType],
      ["Date", cs.date],
      ["Venue", cs.venue],
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `<div class="fact"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
      .join("");

  const resultsBlock = (r) => `
    <div class="kv-grid">
      <div class="kv"><span class="kv-label">Registrations</span><span class="kv-value">${show(r.registrations)}</span></div>
      <div class="kv"><span class="kv-label">Actual attendance</span><span class="kv-value">${show(r.attendance)}</span></div>
    </div>
    ${r.other.length ? `<ul class="bullets">${r.other.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>` : ""}`;

  $("caseRoot").innerHTML = data.caseStudies
    .map((cs) => {
      const cover = cs.images[0];
      const responsibilities = cs.responsibilities.length
        ? `<ul class="bullets">${cs.responsibilities.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>`
        : `<p>${PENDING}</p>`;
      const gallery = cs.images
        .map((img) =>
          img.src
            ? `<button type="button" class="thumb" data-src="${esc(img.src)}" data-alt="${esc(img.alt)}" data-caption="${esc(cs.title || "")}" aria-label="Enlarge photo: ${esc(img.alt)}">${imageSlot(img)}</button>`
            : `<div class="thumb">${imageSlot(img)}</div>`
        )
        .join("");
      return `
      <article class="case reveal ${cs.placeholder ? "is-placeholder" : ""}" data-category="${esc(cs.category)}">
        <div class="case-cover">${imageSlot(cover)}</div>
        <div class="case-body">
          <p class="case-cat">${esc(cs.category)}</p>
          <h3 class="case-title">${cs.title ? esc(cs.title) : "Case study to be added"}</h3>
          <p class="case-meta">${[cs.company, cs.date].filter(Boolean).map(esc).join(" · ")}</p>
          ${cs.overview ? `<p class="case-overview">${esc(cs.overview)}</p>` : ""}
          <dl class="case-facts">${factRow(cs)}</dl>
          <button type="button" class="case-toggle" aria-expanded="false" aria-controls="details-${esc(cs.id)}">
            <span class="case-toggle-text">View details</span><span class="case-toggle-icon" aria-hidden="true"></span>
          </button>
          <div class="case-details" id="details-${esc(cs.id)}" hidden>
            <div class="detail"><h4>My responsibilities</h4>${responsibilities}</div>
            <div class="detail"><h4>Event scope</h4>${scopeBlock(cs.scope)}</div>
            <div class="detail"><h4>Budget</h4>${budgetBlock(cs.budget)}</div>
            <div class="detail"><h4>Results</h4>${resultsBlock(cs.results)}</div>
            <div class="detail"><h4>Gallery</h4><div class="thumbs">${gallery}</div></div>
          </div>
        </div>
      </article>`;
    })
    .join("");

  const filterButtons = document.querySelectorAll(".filter");
  const cases = document.querySelectorAll(".case");
  filterButtons.forEach((btn) =>
    btn.addEventListener("click", () => {
      const value = btn.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      let visible = 0;
      cases.forEach((card) => {
        const match = value === "All" || card.dataset.category === value;
        card.hidden = !match;
        if (match) {
          visible++;
          card.classList.add("is-visible");
        }
      });
      $("filterStatus").textContent = `Showing ${visible} case ${visible === 1 ? "study" : "studies"}${value === "All" ? "" : ` in ${value}`}.`;
    })
  );

  document.querySelectorAll(".case-toggle").forEach((toggle) =>
    toggle.addEventListener("click", () => {
      const panel = $(toggle.getAttribute("aria-controls"));
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.querySelector(".case-toggle-text").textContent = open ? "View details" : "Hide details";
      panel.hidden = open;
      toggle.closest(".case").classList.toggle("is-open", !open);
    })
  );

  /* GALLERY */
  $("galleryIntro").textContent = data.gallery.intro;
  $("galleryRoot").innerHTML = data.gallery.photos
    .map((p) =>
      p.src
        ? `<li class="g-item reveal">
             <button type="button" class="g-btn" data-src="${esc(p.src)}" data-alt="${esc(p.alt)}" data-caption="${esc(p.caption || "")}" aria-label="Enlarge photo: ${esc(p.alt)}">
               <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy">
               ${p.caption ? `<span class="g-cap">${esc(p.caption)}</span>` : ""}
             </button>
           </li>`
        : `<li class="g-item g-item--slot reveal">${imageSlot(p)}</li>`
    )
    .join("");

  /* LIGHTBOX */
  const lightbox = $("lightbox");
  const openLightbox = (el) => {
    $("lightboxImg").src = el.dataset.src;
    $("lightboxImg").alt = el.dataset.alt;
    $("lightboxCaption").textContent = el.dataset.caption || el.dataset.alt;
    lightbox.showModal();
  };
  document.querySelectorAll(".g-btn, button.thumb").forEach((el) => el.addEventListener("click", () => openLightbox(el)));
  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  /* COMPETENCIES */
  $("competencyRoot").innerHTML = data.competencies
    .map(
      (c) => `
      <li class="comp reveal">
        <h3>${esc(c.title)}</h3>
        ${c.items ? `<ul class="comp-items">${c.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : `<p>${esc(c.text)}</p>`}
      </li>`
    )
    .join("");

  /* CONTACT */
  const { contact, closing } = data;
  const socials = contact.socials
    .map((s) => `<div class="c-line"><dt>${esc(s.label)}</dt><dd><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.url.replace(/^https?:\/\//, ""))}</a></dd></div>`)
    .join("");
  $("contactRoot").innerHTML = `
    <div class="contact-copy reveal">
      <p class="eyebrow">Let&apos;s talk</p>
      <h2 id="contact-title" class="contact-title">${esc(closing.headline)}</h2>
      <p class="contact-text">${esc(closing.text)}</p>
      ${closing.textSecondary ? `<p class="contact-text">${esc(closing.textSecondary)}</p>` : ""}
      <a class="btn btn-primary" href="mailto:${esc(contact.email)}">Email me</a>
    </div>
    <dl class="contact-card reveal">
      <div class="c-line"><dt>Email</dt><dd><a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a></dd></div>
      <div class="c-line"><dt>Phone</dt><dd><a href="tel:${esc(contact.phone.replace(/[^0-9+]/g, ""))}">${esc(contact.phone)}</a></dd></div>
      <div class="c-line"><dt>Location</dt><dd>${esc(contact.location)}</dd></div>
      ${socials}
    </dl>`;

  $("year").textContent = new Date().getFullYear();

  /* NAV */
  const navToggle = $("navToggle");
  const navLinks = $("navLinks");
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    })
  );

  /* SCROLL REVEAL */
  const revealEls = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".stat-grid, .exp-list, .case-grid, .gallery, .comp-list").forEach((group) =>
      group.querySelectorAll(":scope > .reveal").forEach((el, i) => el.style.setProperty("--delay", `${(i % 4) * 70}ms`))
    );
    revealEls.forEach((el) => io.observe(el));
  }
})();
