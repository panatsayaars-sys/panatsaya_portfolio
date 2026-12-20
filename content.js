/*
  PORTFOLIO CONTENT — edit this file to update the website.

  How placeholders work:
  - Any field set to `null` renders as a clearly marked "To be added" slot.
  - To add a photo: put the file in /images and add { src, alt } to the
    relevant `images` array (case studies) or to `gallery.photos`.
    An image entry with `src: null` renders as an empty upload slot.

  Budgets: each case study has a `budget` list. Every line has a `type`
  so planned figures, actual spend, and contracted fees are never mixed:
    type: "planned" | "actual" | "contracted" | "identified"
  Results: `registrations` and `attendance` are always shown separately.
*/

window.PORTFOLIO = {
  meta: {
    name: "Panatsaya Areesamarn",
    nickname: "Nut",
    role: "Event & Content Executive, upGrad Thailand",
    targetRole: "Event Project Lead",
    location: "Bangkok, Thailand",
    inFieldSince: "2021",
  },

  hero: {
    eyebrow: "Events · Brand Activations · Project Leadership",
    headline: "Turning ideas into impactful events & experiences.",
    intro:
      "Event & Marketing Project Management Professional with 5+ years of experience across event management, corporate workshops, brand activation, partnerships, and marketing.",
    introSecondary:
      "Experienced in managing projects end-to-end — from concept development, budget planning, and vendor sourcing to on-site execution and post-event performance evaluation.",
    portrait: {
      src: "images/profile-portrait.jpg",
      alt: "Portrait of Panatsaya Areesamarn",
    },
  },

  highlights: [
    { value: "19", label: "Events delivered", context: "upGrad · across two quarterly reporting periods" },
    { value: "302", label: "Reported attendees", context: "upGrad · actual attendance, not registrations" },
    { value: "$282K", label: "Reported event revenue", context: "upGrad · USD 282,484" },
    { value: "122%", label: "Current quarter revenue target", context: "upGrad · achieved before quarter-end" },
    { value: "฿1M", label: "Influencer fund managed", context: "WeStride · KOL & influencer marketing" },
    { value: "5x", label: "Influencer campaign ROI", context: "WeStride · on the THB 1M fund" },
  ],

  experience: [
    {
      company: "upGrad Thailand",
      sector: "EdTech · International education",
      title: "Event & Content Executive",
      period: "Jun 2026 – Present",
      summary:
        "Independently manage the full event lifecycle for international university partners in Thailand, including exhibitions, conferences, open houses, networking events, workshops, and webinars.",
      pointsTitle: "Roles & responsibilities",
      points: [
        "Develop event concepts, strategies, proposals, and execution plans.",
        "Own event budget planning, forecasting, expense management, and cost control.",
        "Independently source, evaluate, and negotiate with vendors, venues, suppliers, and external partners.",
        "Develop event agendas, timelines, and operational plans.",
        "Coordinate international university representatives, guest speakers, and internal stakeholders.",
        "Manage event production, marketing collateral, registration, and promotional campaigns.",
        "Lead on-site operations, staff coordination, logistics, and attendee experience.",
        "Independently conduct post-event evaluations and prepare performance reports.",
        "Analyze event performance, enrollment conversion, revenue, and budget utilization.",
      ],
      achievements: [
        "Successfully delivered 19 events across two quarterly reporting periods.",
        "Engaged 302 attendees and generated 25 reported enrollments.",
        "Managed USD 17,150.96 in reported event expenditure.",
        "Contributed to USD 282,484 in reported event revenue.",
        "Achieved approximately 122% of the current quarter's revenue target before quarter-end.",
      ],
      featured: true,
    },
    {
      company: "WeStride",
      sector: "Startup · EdTech",
      title: "Marketing & Project Manager",
      period: "Oct 2022 – Jul 2026",
      summary:
        "Led marketing initiatives, corporate training projects, and experiential workshops, combining strategic planning, client management, and hands-on event execution.",
      pointsTitle: "Roles & responsibilities",
      points: [
        "Independently conceptualized, planned, and organized corporate workshops and training programs.",
        "Developed workshop agendas, activities, and execution plans tailored to client objectives.",
        "Managed corporate client relationships from initial discussions to project delivery.",
        "Sourced and coordinated professional trainers, mentors, and guest speakers.",
        "Served as an MC and event host, facilitating sessions and participant engagement.",
        "Managed project timelines, logistics, resources, and on-site operations.",
        "Led a cross-functional team of five.",
        "Managed influencer partnerships, marketing campaigns, and exhibition activations.",
      ],
      achievements: [
        "Scaled annual recurring revenue from USD 200,000 to USD 2 million.",
        "Managed a THB 1 million KOL and influencer marketing fund, achieving 5x ROI.",
        "Reduced cost per lead by 70%, from USD 10 to USD 3.",
        "Delivered corporate training projects for organizations including MEA and BG Container Glass.",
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
      company, client, eventType, date, venue
      budget:  [{ type, label, value }]
      results: { registrations, attendance, other: [] }
  */
  caseStudies: [
    {
      id: "ocsc-expo-2026",
      title: "OCSC International Education Expo 2026",
      company: "upGrad",
      client: null,
      category: "Exhibitions & Brand Activations",
      eventType: "Exhibition & Brand Activation",
      date: "14–15 November 2026",
      venue: "Siam Paragon Hall, Bangkok",
      overview:
        "A two-day international education exhibition representing four international university partners, designed to increase brand awareness, engage prospective learners, and generate qualified leads.",
      responsibilities: [
        "End-to-end event planning and budget management",
        "Booth design and exhibition preparation",
        "Vendor sourcing and coordination",
        "Staff scheduling and on-site operations",
        "Marketing collateral and merchandise production",
        "Lead generation and performance reporting",
      ],
      scope: ["3 × 2 metre exhibition booth", "Four international university partners", "Two-day exhibition"],
      budget: [],
      results: { registrations: null, attendance: null, other: ["Seven leads recorded on the first day"] },
      images: [{ src: null, alt: "OCSC International Education Expo 2026 booth — photo to be added" }],
    },
    {
      id: "edgewood-open-house-2026",
      title: "Edgewood University Open House 2026",
      company: "upGrad",
      client: null,
      category: "Conferences & Open Houses",
      eventType: "University Open House",
      date: "21 November 2026",
      venue: "Skyview Hotel Bangkok",
      overview:
        "An in-person university open house connecting prospective learners with international university representatives and academic advisors.",
      responsibilities: [
        "Event concept and agenda development",
        "Budget planning and cost management",
        "Venue sourcing and vendor negotiation",
        "International speaker coordination",
        "Marketing and registration management",
        "On-site execution and post-event evaluation",
      ],
      scope: ["In-person open house", "International university representatives and academic advisors"],
      budget: [{ type: "planned", label: "Venue-related budget", value: "Approx. THB 61,700" }],
      results: { registrations: "24 (recorded ahead of the event)", attendance: null, other: [] },
      images: [{ src: null, alt: "Edgewood University Open House 2026 — photo to be added" }],
    },
    {
      id: "ggu-coffee-chat-2026",
      title: "Golden Gate University Coffee Chat & Networking",
      company: "upGrad",
      client: null,
      category: "Networking Events",
      eventType: "Networking & Experiential Workshop",
      date: "13 December 2026",
      venue: "Skyview Hotel Bangkok",
      overview:
        "An interactive networking event designed to connect prospective students with existing learners through experience sharing, professional networking, and a LEGO® SERIOUS PLAY® workshop.",
      responsibilities: [
        "Event concept and experience design",
        "Budget planning and venue sourcing",
        "Speaker and workshop coordination",
        "Vendor and production management",
        "Event promotion and registration",
        "Photography and videography coordination",
        "On-site execution and post-event content",
      ],
      scope: ["Experience sharing with existing learners", "Professional networking", "LEGO® SERIOUS PLAY® workshop"],
      budget: [{ type: "identified", label: "Identified budget items", value: "THB 36,600" }],
      results: { registrations: "35 (as of 8 December)", attendance: null, other: [] },
      images: [{ src: null, alt: "Golden Gate University Coffee Chat & Networking — photo to be added" }],
    },
    {
      id: "festival-of-education-2026",
      title: "Festival of Education Thailand 2026",
      company: "upGrad",
      client: null,
      category: "Conferences & Open Houses",
      eventType: "Conference & Exhibition",
      date: "7 November 2026",
      venue: null,
      overview: null,
      responsibilities: [
        "Event participation planning",
        "Contract and budget coordination",
        "Brand collateral preparation",
        "Stakeholder and vendor coordination",
        "Exhibition logistics and operational support",
      ],
      scope: null,
      budget: [{ type: "contracted", label: "Contracted event fee", value: "GBP 675" }],
      results: { registrations: null, attendance: null, other: [] },
      images: [{ src: null, alt: "Festival of Education Thailand 2026 — photo to be added" }],
    },
    {
      id: "mea-creativity-ai",
      title: "Creativity AI Solution for MEA",
      company: "WeStride",
      client: "Metropolitan Electricity Authority (MEA)",
      category: "Corporate Workshops",
      eventType: "Corporate AI & Innovation Workshop",
      date: null,
      venue: null,
      overview:
        "A hands-on corporate workshop designed to help participants explore artificial intelligence and apply innovative solutions in a professional environment.",
      responsibilities: [
        "Workshop concept and planning",
        "Client communication and requirements gathering",
        "Training program and agenda development",
        "Trainer and mentor coordination",
        "Project timeline management",
        "Workshop execution and facilitation",
      ],
      scope: null,
      budget: [],
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-lego-workshop.jpg", alt: "Building a LEGO-based innovation exercise during a WeStride corporate workshop" },
      ],
    },
    {
      id: "bg-corporate-training",
      title: "BG Corporate Training",
      company: "WeStride",
      client: "BG Container Glass (BGC)",
      category: "Corporate Workshops",
      eventType: "Corporate Training & Workshop",
      date: null,
      venue: null,
      overview:
        "A corporate training initiative designed around the client's learning and professional development requirements.",
      responsibilities: [
        "Corporate workshop planning",
        "Client relationship management",
        "Training agenda development",
        "Trainer sourcing and coordination",
        "Event logistics and execution",
        "Project and stakeholder management",
      ],
      scope: null,
      budget: [],
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-bg-50th-training.jpg", alt: "Panatsaya at the BG 50th anniversary corporate training event" },
      ],
    },
    {
      id: "education-expo-2024",
      title: "Thailand Lifelong Learning & Education Expo 2024",
      company: "WeStride",
      client: null,
      category: "Exhibitions & Brand Activations",
      eventType: "Exhibition & Brand Activation",
      date: "2024",
      venue: null,
      overview: null,
      responsibilities: [
        "Exhibition planning and booth management",
        "Brand activation and promotional activities",
        "Marketing collateral coordination",
        "On-site team management",
        "Visitor engagement",
      ],
      scope: null,
      budget: [],
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-expo-booth.jpg", alt: "The WeStride Thailand team running an expo booth together" },
      ],
    },
    {
      id: "kol-influencer-campaign",
      title: "KOL & Influencer Marketing Campaign",
      company: "WeStride",
      client: null,
      category: "Marketing Campaigns",
      eventType: "Brand & Influencer Activation",
      date: null,
      venue: null,
      overview: null,
      responsibilities: [
        "Campaign strategy and budget management",
        "Influencer sourcing and negotiation",
        "Partnership development",
        "Creative and content coordination",
        "Campaign execution",
        "Performance tracking and ROI analysis",
      ],
      scope: null,
      budget: [{ type: "planned", label: "Campaign budget", value: "THB 1,000,000" }],
      results: { registrations: null, attendance: null, other: ["5x ROI"] },
      images: [{ src: null, alt: "Campaign visual to be added" }],
    },
  ],

  gallery: {
    intro: "Moments from the floor, the workshop room, and the team behind them.",
    photos: [
      { src: "images/westride-expo-booth.jpg", alt: "The WeStride Thailand team running an expo booth together", caption: "Education Expo 2024 · WeStride" },
      { src: "images/westride-lego-workshop.jpg", alt: "Building a LEGO-based innovation exercise during a WeStride corporate workshop", caption: "Innovation workshop · WeStride" },
      { src: "images/westride-bg-50th-training.jpg", alt: "Panatsaya at the BG 50th anniversary corporate training event", caption: "BG corporate training · WeStride" },
      { src: "images/gowabi-top-rated-award.jpg", alt: "Panatsaya presenting a Top Rated award to a Gowabi merchant partner", caption: "Top Rated merchant award · Gowabi" },
      { src: "images/gowabi-team-celebration.jpg", alt: "Gowabi company-wide team celebration", caption: "Team celebration · Gowabi" },
      { src: "images/gowabi-team-office.jpg", alt: "Gowabi team photo at the office", caption: "The team · Gowabi" },
      { src: "images/yindii-csr-mangrove-trip.jpg", alt: "Team CSR trip to a blood cockle farm and mangrove community", caption: "CSR community trip · Yindii" },
      { src: "images/yindii-partner-meeting.jpg", alt: "Panatsaya with the Yindii team and a partner after a client meeting", caption: "Partner meeting · Yindii" },
      { src: "images/yindii-boat-outreach.jpg", alt: "Yindii team traveling by boat during a community outreach trip", caption: "Community outreach · Yindii" },
      { src: null, alt: "Space for an upGrad event photo", caption: null },
      { src: null, alt: "Space for an upGrad event photo", caption: null },
    ],
  },

  competencies: [
    {
      title: "Event Management",
      items: [
        "End-to-End Event Management",
        "Event Concept Development",
        "Exhibition & Brand Activation",
        "Corporate Workshop Management",
        "Event Hosting & MC",
        "Event Production",
        "On-site Operations",
        "Attendee Experience",
      ],
    },
    {
      title: "Project Leadership",
      items: [
        "Strategic Planning",
        "Budget Management",
        "Vendor Sourcing & Negotiation",
        "Stakeholder Management",
        "Cross-functional Team Leadership",
        "Project Timeline Management",
        "Performance Evaluation",
        "Revenue & ROI Tracking",
      ],
    },
  ],

  closing: {
    headline: "Let's create meaningful experiences.",
    text: "I believe successful events go beyond execution. They require a clear strategy, creative thinking, strong operational management, and measurable business outcomes.",
    textSecondary:
      "My strength lies in taking full ownership of projects — bringing ideas to life, managing every detail, and delivering experiences that create value for both brands and audiences.",
  },

  contact: {
    email: "panatsaya.areesamarn@gmail.com",
    phone: "094-560-8923",
    location: "Bangkok, Thailand",
    // Add social profiles here, e.g. { label: "LinkedIn", url: "https://..." }
    socials: [],
  },
};
