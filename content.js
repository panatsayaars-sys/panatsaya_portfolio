/*
  PORTFOLIO CONTENT — edit this file to update the website.

  How placeholders work:
  - Any field set to `null` renders as a clearly marked "To be added" slot.
  - Entries with `placeholder: true` are shown with a dashed outline so they
    are easy to spot before publishing.
  - To add a photo: put the file in /images and add { src, alt } to the
    relevant `images` array (case studies) or to `gallery.photos`.
    An image entry with `src: null` renders as an empty upload slot.

  Keep registrations and attendance separate, and planned budget separate
  from actual spend — the site labels them independently.
*/

window.PORTFOLIO = {
  meta: {
    name: "Panatsaya Areesamarn",
    nickname: "Nut",
    role: "Marketing & Project Manager",
    targetRole: "Event Project Lead",
    location: "Bangkok, Thailand",
    inFieldSince: "2021",
  },

  hero: {
    eyebrow: "Events · Brand Activations · Project Leadership",
    headline: "From the first pitch to the event floor.",
    intro:
      "Marketing & Project Manager with 4+ years scaling growth, partnerships, and performance marketing across three fast-growing startups in EdTech and e-commerce — from the strategy deck to running the event floor myself.",
    portrait: {
      src: "images/profile-portrait.jpg",
      alt: "Portrait of Panatsaya Areesamarn",
    },
  },

  // Large, bold numbers. Add event-specific highlights here when available.
  highlights: [
    { value: "$200K → $2M", label: "ARR scaled at WeStride (USD)" },
    { value: "70%", label: "Cost-per-lead reduction" },
    { value: "5x", label: "ROI on a THB 1M KOL & influencer fund" },
    { value: "200+", label: "Merchant partners managed at Gowabi" },
    { value: null, label: "Event highlight — to be added", placeholder: true },
  ],

  experience: [
    {
      company: "upGrad",
      sector: null,
      title: null,
      period: null,
      summary: null,
      points: [],
      placeholder: true,
    },
    {
      company: "WeStride",
      sector: "Startup · EdTech",
      title: "Marketing & Project Manager",
      period: "Oct 2022 – Present",
      summary:
        "Run point on the Thailand-based team and carry every project the whole way through — closing the deal with the client, building the workshop, and managing the mentors who deliver it.",
      points: [
        "Led corporate training partnerships end-to-end with clients including MEA (Metropolitan Electricity Authority) and BG, from the first pitch to delivery day.",
        "Designed and ran hands-on AI and innovation workshops for corporate teams, including the “Creativity AI Solution for MEA” program.",
        "Oversaw the Thailand-based team across mentors, sales, developers, and marketing to keep every project moving in sync.",
        "Handled mentor sourcing and deal-making directly — briefing, scheduling, and quality-checking every mentor before they stood in front of a client.",
        "Scaled ARR from USD 200K to USD 2M while cutting cost-per-lead by 70% through performance marketing.",
        "Managed a THB 1M KOL & Influencer Fund, delivering a 5x return on investment.",
        "Directed booth operations at the Thailand Lifelong Learning & Education Expo 2024.",
      ],
      featured: true,
    },
    {
      company: "Gowabi",
      sector: "Startup · E-commerce",
      title: "Key Account Manager",
      period: "Oct 2021 – Mar 2023",
      summary:
        "Owned the merchant side of the marketplace — from first negotiation to the promotions that kept each shop profitable and selling.",
      points: [
        "Managed and grew relationships with 200+ merchant partners.",
        "Structured monthly promotions (10–30% discounts) that protected merchant profitability while driving volume.",
        "Enabled previously non-selling shops to generate hundreds of thousands to millions in revenue.",
        "Secured promotional partnerships through efficient, low-friction negotiation.",
        "Partnered with the marketing team on store-level sales strategy, using trend and influencer data.",
        "Supported customer service in resolving merchant issues and escalations.",
      ],
    },
    {
      company: "Yindii",
      sector: "Startup · Food-waste tech",
      title: "Sales & Business Development",
      period: "Jan 2021 – Mar 2021",
      summary:
        "Helped grow Yindii's reach into new audiences and communities, then stayed involved until each partner was fully onboarded.",
      points: [
        "Collaborated with the marketing team to grow awareness and expand Yindii's reach to new audiences.",
        "Identified and approached prospective partners, leading negotiations through to closed deals.",
        "Managed merchant relationships from onboarding through full platform integration.",
        "Contributed sales promotion ideas and provided ongoing merchant support.",
      ],
    },
  ],

  sideProjects: [
    {
      tag: "Volunteer",
      title: "Mangrove Tree Planting Day",
      text: "Supported the organizing team on-site — coordinating schedules, guest logistics, and translation for foreign participants.",
    },
    {
      tag: "Business",
      title: "Chocodélice — Home Bakery",
      text: "Founded and ran a dessert business, developing original recipes and sourcing quality ingredients for every order.",
    },
    {
      tag: "Content",
      title: "Cloudy — Travel Channel",
      text: "Co-created a travel content channel on YouTube with friends, from filming to editing, until COVID-19 paused location shoots.",
    },
  ],

  caseStudyCategories: [
    "Exhibitions & Brand Activations",
    "Corporate Workshops",
    "Conferences & Open Houses",
    "Networking Events",
    "Marketing Campaigns",
  ],

  /*
    Case study fields:
      budget:  { planned, actual, currency }  — keep planned and actual separate
      results: { registrations, attendance, other: [] } — never merge the two
  */
  caseStudies: [
    {
      id: "education-expo-2024",
      title: "Thailand Lifelong Learning & Education Expo 2024",
      client: "WeStride",
      category: "Exhibitions & Brand Activations",
      date: "2024",
      overview: "Directed booth operations for WeStride at the Thailand Lifelong Learning & Education Expo 2024.",
      responsibilities: ["Directed booth operations."],
      scope: null,
      budget: { planned: null, actual: null, currency: null },
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-expo-booth.jpg", alt: "The WeStride Thailand team running an expo booth together" },
      ],
    },
    {
      id: "bg-50th-training",
      title: "BG 50th Anniversary Corporate Training",
      client: "BG · via WeStride",
      category: "Corporate Workshops",
      date: null,
      overview:
        "Corporate training partnership with BG, led end-to-end from the first pitch to delivery day.",
      responsibilities: [
        "Led the client partnership from first pitch to delivery day.",
        "Sourced, briefed, scheduled, and quality-checked mentors before delivery.",
      ],
      scope: null,
      budget: { planned: null, actual: null, currency: null },
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-bg-50th-training.jpg", alt: "Panatsaya at the BG 50th anniversary corporate training event" },
      ],
    },
    {
      id: "ai-innovation-workshops",
      title: "Hands-on AI & Innovation Workshops",
      client: "MEA and corporate teams · via WeStride",
      category: "Corporate Workshops",
      date: null,
      overview:
        "Designed and ran hands-on AI and innovation workshops for corporate teams, including the “Creativity AI Solution for MEA” program for the Metropolitan Electricity Authority.",
      responsibilities: [
        "Designed the workshop programs.",
        "Led the client relationship end-to-end.",
        "Managed the mentors delivering each session.",
      ],
      scope: null,
      budget: { planned: null, actual: null, currency: null },
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-lego-workshop.jpg", alt: "Building a LEGO-based innovation exercise during a WeStride corporate workshop" },
        { src: null, alt: "Creativity AI Solution for MEA — photo to be added" },
      ],
    },
    {
      id: "kol-influencer-fund",
      title: "KOL & Influencer Fund",
      client: "WeStride",
      category: "Marketing Campaigns",
      date: null,
      overview: "Managed WeStride's KOL & Influencer Fund.",
      responsibilities: ["Managed the THB 1M KOL & Influencer Fund."],
      scope: null,
      // The source states a THB 1M fund managed — not split into planned vs actual yet.
      budget: { planned: null, actual: null, currency: "THB", note: "Fund managed: THB 1M" },
      results: { registrations: null, attendance: null, other: ["5x return on investment"] },
      images: [{ src: null, alt: "Campaign visual to be added" }],
    },
    {
      id: "conference-placeholder",
      title: null,
      client: null,
      category: "Conferences & Open Houses",
      date: null,
      overview: null,
      responsibilities: [],
      scope: null,
      budget: { planned: null, actual: null, currency: null },
      results: { registrations: null, attendance: null, other: [] },
      images: [{ src: null, alt: "Event photo to be added" }],
      placeholder: true,
    },
    {
      id: "networking-placeholder",
      title: null,
      client: null,
      category: "Networking Events",
      date: null,
      overview: null,
      responsibilities: [],
      scope: null,
      budget: { planned: null, actual: null, currency: null },
      results: { registrations: null, attendance: null, other: [] },
      images: [{ src: null, alt: "Event photo to be added" }],
      placeholder: true,
    },
  ],

  gallery: {
    intro: "Moments from the floor, the workshop room, and the team behind them.",
    photos: [
      { src: "images/westride-expo-booth.jpg", alt: "The WeStride Thailand team running an expo booth together", caption: "Education Expo 2024 · WeStride" },
      { src: "images/westride-lego-workshop.jpg", alt: "Building a LEGO-based innovation exercise during a WeStride corporate workshop", caption: "Innovation workshop · WeStride" },
      { src: "images/westride-bg-50th-training.jpg", alt: "Panatsaya at the BG 50th anniversary corporate training event", caption: "BG 50th anniversary training · WeStride" },
      { src: "images/gowabi-top-rated-award.jpg", alt: "Panatsaya presenting a Top Rated award to a Gowabi merchant partner", caption: "Top Rated merchant award · Gowabi" },
      { src: "images/gowabi-team-celebration.jpg", alt: "Gowabi company-wide team celebration", caption: "Team celebration · Gowabi" },
      { src: "images/gowabi-team-office.jpg", alt: "Gowabi team photo at the office", caption: "The team · Gowabi" },
      { src: "images/yindii-csr-mangrove-trip.jpg", alt: "Team CSR trip to a blood cockle farm and mangrove community", caption: "CSR community trip · Yindii" },
      { src: "images/yindii-partner-meeting.jpg", alt: "Panatsaya with the Yindii team and a partner after a client meeting", caption: "Partner meeting · Yindii" },
      { src: "images/yindii-boat-outreach.jpg", alt: "Yindii team traveling by boat during a community outreach trip", caption: "Community outreach · Yindii" },
      { src: null, alt: "Space for a new event photo", caption: null },
      { src: null, alt: "Space for a new event photo", caption: null },
    ],
  },

  competencies: [
    {
      title: "Project & Event Management",
      text: "Running corporate training programs and live events end-to-end — planning, vendor and mentor coordination, and on-site delivery.",
    },
    {
      title: "Marketing & Growth",
      text: "Performance marketing, KOL/influencer management, partnership development, and campaign strategy.",
    },
    {
      title: "Partnerships & Stakeholders",
      text: "Partnership development, stakeholder management, and cross-functional leadership across mentors, sales, developers, and marketing.",
    },
    {
      title: "Tools",
      text: "ClickUp, Microsoft Office, Microsoft Teams, Google Workspace, Canva, CapCut, Adobe Photoshop (intermediate).",
    },
    {
      title: "Languages",
      text: "Thai (native), English (upper-intermediate), French (elementary — DELF A2).",
    },
  ],

  closing: {
    headline: "Have a project or a role in mind?",
    text: "Happy to talk through a brand activation, a corporate workshop, or a full-time role — whatever stage it's at.",
  },

  contact: {
    email: "panatsaya.areesamarn@gmail.com",
    phone: "094-560-8923",
    location: "Bangkok, Thailand",
    // Add social profiles here, e.g. { label: "LinkedIn", url: "https://..." }
    socials: [],
  },
};
