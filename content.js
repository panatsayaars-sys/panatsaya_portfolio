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
    role: "Event & Marketing Project Management Professional",
    currentRole: "Event & Content Executive, upGrad Thailand",
    targetRole: "Event Project Lead",
    location: "Bangkok, Thailand",
    inFieldSince: "2021",
  },

  hero: {
    eyebrow: "Event & Marketing Project Management",
    // Each line renders on its own; the last line is highlighted.
    headline: ["From strategy to execution.", "From experiences to impact."],
    tagline: "Turning ideas into meaningful experiences and measurable business outcomes.",
    intro: [
      "Event & Marketing Project Management Professional with 5+ years of experience across event management, experiential marketing, corporate workshops, brand activations, and strategic partnerships.",
      "Experienced in independently leading projects from initial concept to final delivery, combining strategic thinking, creative development, financial management, stakeholder coordination, and operational excellence.",
      "I bring together people, ideas, and resources to deliver impactful experiences that align with business objectives and create lasting value.",
    ],
    portrait: {
      src: "images/profile-portrait.jpg",
      alt: "Portrait of Panatsaya Areesamarn",
    },
  },

  highlights: [
    { value: "5+", label: "Years of professional experience", context: "Events, marketing & partnerships" },
    { value: "19", label: "Events delivered", context: "upGrad · across two quarterly reporting periods" },
    { value: "302", label: "Attendees engaged", context: "upGrad · actual attendance, not registrations" },
    { value: "25", label: "Enrollments generated", context: "upGrad · through reported event activities" },
    { value: "$282K+", label: "Reported event revenue", context: "upGrad · USD 282,484" },
    { value: "$17K+", label: "Event expenditure managed", context: "upGrad · actual spend, USD 17,150.96" },
    { value: "122%", label: "Current quarter revenue target", context: "upGrad · OND 2026 (121.82%), before quarter-end" },
    { value: "฿1M", label: "Influencer marketing fund managed", context: "WeStride · KOL & influencer marketing" },
    { value: "5x", label: "Influencer campaign ROI", context: "WeStride · on the THB 1M fund" },
    { value: "10x", label: "ARR growth contributed to", context: "WeStride · USD 200,000 to USD 2 million" },
  ],

  experience: [
    {
      company: "upGrad Thailand",
      sector: "EdTech · International education",
      title: "Event & Content Executive",
      period: "Jun 2026 – Present",
      summary: [
        "Lead the end-to-end planning, management, and execution of event initiatives for international university partners in Thailand, taking full ownership of event strategy, financial planning, production, stakeholder management, and performance evaluation.",
        "Operate as the primary owner of local event projects, independently transforming business objectives into actionable event strategies and delivering experiences that support brand awareness, audience engagement, lead generation, and revenue growth.",
      ],
      groups: [
        {
          title: "Event Strategy & Project Leadership",
          items: [
            "Translate business and revenue objectives into strategic event plans.",
            "Independently develop event concepts, proposals, formats, and execution roadmaps.",
            "Manage multiple event projects simultaneously across different university partners and audience segments.",
            "Establish project timelines, priorities, deliverables, and success metrics.",
          ],
        },
        {
          title: "Budget & Commercial Management",
          items: [
            "Own quarterly event budget planning, forecasting, and expenditure management.",
            "Allocate financial resources across multiple event initiatives based on business priorities.",
            "Independently source, evaluate, and negotiate with venues, vendors, suppliers, and external partners.",
            "Manage procurement processes, purchase orders, expense approvals, and budget reconciliation.",
            "Evaluate event investment against enrollment, revenue, and business performance.",
          ],
        },
        {
          title: "Creative & Event Experience Development",
          items: [
            "Develop event concepts, agendas, audience journeys, and engagement activities.",
            "Oversee event branding, exhibition materials, marketing collateral, and promotional assets.",
            "Coordinate event communications, registration campaigns, and attendee engagement.",
            "Ensure consistency between brand positioning and the overall event experience.",
          ],
        },
        {
          title: "Stakeholder & Operational Management",
          items: [
            "Coordinate international university representatives, academic leaders, guest speakers, vendors, and internal teams.",
            "Lead event logistics, production schedules, staffing, and on-site operations.",
            "Manage operational challenges and changing requirements throughout the project lifecycle.",
            "Oversee photography, videography, and post-event content production.",
          ],
        },
        {
          title: "Performance & Business Impact",
          items: [
            "Independently conduct post-event evaluations and performance reporting.",
            "Analyze attendance, enrollment conversion, expenditure, and revenue performance.",
            "Identify opportunities to improve future event strategies and resource allocation.",
            "Develop quarterly event plans aligned with business growth objectives.",
          ],
        },
      ],
      // Each line has a `kind` so targets/budgets never read as actuals.
      quarters: [
        {
          name: "July – September 2026 (JAS)",
          note: null,
          lines: [
            { label: "Events delivered", value: "11" },
            { label: "Attendees", value: "181" },
            { label: "Enrollments", value: "12" },
            { label: "Actual event expenditure", value: "USD 6,244.96" },
            { label: "Actual event revenue", value: "USD 140,320" },
          ],
        },
        {
          name: "October – December 2026 (OND)",
          note: "Quarter in progress at the time of reporting.",
          lines: [
            { label: "Events planned", value: "10", kind: "target" },
            { label: "Events delivered", value: "8" },
            { label: "Attendees", value: "121" },
            { label: "Quarterly event budget", value: "USD 12,580", kind: "target" },
            { label: "Actual event expenditure", value: "USD 10,906" },
            { label: "Enrollment target", value: "15", kind: "target" },
            { label: "Actual enrollments", value: "13" },
            { label: "Revenue target", value: "USD 116,700", kind: "target" },
            { label: "Actual event revenue", value: "USD 142,164" },
            { label: "Revenue target achievement", value: "121.82%" },
          ],
        },
      ],
      achievementsTitle: "Combined business impact · two quarterly reporting periods",
      achievements: [
        "19 events successfully delivered",
        "302 attendees engaged",
        "25 reported enrollments",
        "USD 17,150.96 in event expenditure managed",
        "USD 282,484 in reported event revenue",
        "Approximately 122% of the OND revenue target achieved before quarter-end",
      ],
      portfolio:
        "International education exhibitions, industry conferences, university open houses, executive networking events, experiential workshops, academic information sessions, and webinars.",
      featured: true,
    },
    {
      company: "WeStride",
      sector: "Startup · EdTech",
      title: "Marketing & Project Manager",
      period: "Oct 2022 – Jul 2026",
      summary: [
        "Led marketing projects, corporate learning experiences, strategic partnerships, and experiential workshops, combining commercial objectives with creative planning and hands-on project execution.",
        "Took ownership of corporate training projects from initial client consultation and concept development to program delivery, participant engagement, and project completion.",
      ],
      groups: [
        {
          title: "Corporate Projects & Experiential Learning",
          items: [
            "Independently conceptualized, designed, and delivered corporate workshops and training programs.",
            "Translated client requirements into tailored learning experiences and actionable project plans.",
            "Developed workshop structures, agendas, activities, and participant journeys.",
            "Managed project timelines, resources, logistics, and operational requirements.",
          ],
        },
        {
          title: "Client & Stakeholder Management",
          items: [
            "Served as a primary point of contact for corporate clients throughout the project lifecycle.",
            "Coordinated professional trainers, mentors, guest speakers, and external partners.",
            "Managed client expectations and aligned project deliverables with business objectives.",
            "Led a cross-functional team of five.",
          ],
        },
        {
          title: "Event Hosting & Facilitation",
          items: [
            "Served as an MC, event host, and workshop facilitator.",
            "Managed session flow, speaker transitions, and participant engagement.",
            "Created interactive environments that encouraged collaboration and active participation.",
          ],
        },
        {
          title: "Marketing & Brand Activation",
          items: [
            "Led integrated marketing campaigns, influencer partnerships, and exhibition activations.",
            "Managed influencer sourcing, negotiation, campaign development, and performance evaluation.",
            "Connected marketing initiatives with customer acquisition and commercial growth objectives.",
          ],
        },
      ],
      achievementsTitle: "Key business achievements",
      achievements: [
        "Contributed to scaling annual recurring revenue from USD 200,000 to USD 2 million.",
        "Managed a THB 1 million KOL and influencer marketing fund, achieving 5x ROI.",
        "Reduced cost per lead by 70%, from USD 10 to USD 3.",
        "Delivered corporate training and workshop projects for organizations including the Metropolitan Electricity Authority (MEA) and BG Container Glass (BGC).",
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
      title, subtitle, company, client, category, date, venue
      overview, objective, ownership: [], highlights: []
      budget:  [{ type, label, value }]
      results: { registrations, attendance, other: [] }
  */
  caseStudies: [
    {
      id: "ocsc-expo-2026",
      title: "OCSC International Education Expo 2026",
      subtitle: "International Exhibition & Multi-Brand Activation",
      company: "upGrad Thailand",
      client: null,
      category: "Exhibitions & Brand Activations",
      date: "14–15 November 2026",
      venue: "Siam Paragon Hall, Bangkok",
      overview:
        "A large-scale international education exhibition bringing together education providers and prospective learners. The project involved representing four international university partners within a unified brand experience.",
      objective:
        "Strengthen brand visibility, showcase international higher education opportunities, engage prospective learners, and generate qualified leads.",
      ownership: [
        "End-to-end exhibition planning and project management",
        "Booth concept and exhibition preparation",
        "Vendor sourcing and production coordination",
        "Multi-university stakeholder management",
        "Staff allocation and operational planning",
        "Marketing collateral and merchandise development",
        "On-site execution and performance evaluation",
      ],
      highlights: ["Two-day exhibition activation", "Four international university partners", "3 × 2 metre exhibition booth"],
      budget: [],
      results: { registrations: null, attendance: null, other: ["Seven leads recorded on the first day"] },
      images: [{ src: null, alt: "OCSC International Education Expo 2026 booth — photo to be added" }],
    },
    {
      id: "edgewood-open-house-2026",
      title: "Edgewood University Open House 2026",
      subtitle: "International University Engagement & Recruitment Event",
      company: "upGrad Thailand",
      client: null,
      category: "Conferences & Open Houses",
      date: "21 November 2026",
      venue: "Skyview Hotel Bangkok",
      overview:
        "An in-person university engagement experience connecting prospective learners with international academic representatives and education advisors.",
      objective:
        "Build trust with prospective learners, strengthen university credibility, and support informed enrollment decisions through direct academic engagement.",
      ownership: [
        "Event concept and experience development",
        "End-to-end project and financial management",
        "Venue sourcing and vendor negotiation",
        "International academic speaker coordination",
        "Agenda development and session planning",
        "Registration and marketing management",
        "On-site operations and post-event evaluation",
      ],
      highlights: [
        "International university representative participation",
        "Integrated academic presentations and advisory sessions",
      ],
      budget: [{ type: "planned", label: "Venue-related budget", value: "Approx. THB 61,700" }],
      results: { registrations: "24 (recorded ahead of the event)", attendance: null, other: [] },
      images: [{ src: null, alt: "Edgewood University Open House 2026 — photo to be added" }],
    },
    {
      id: "ggu-coffee-chat-2026",
      title: "Golden Gate University Coffee Chat & Networking",
      subtitle: "Experiential Marketing & Community Engagement",
      company: "upGrad Thailand",
      client: null,
      category: "Networking Events",
      date: "13 December 2026",
      venue: "Skyview Hotel Bangkok",
      overview:
        "An interactive networking experience bringing together prospective students and existing learners through professional networking, authentic experience sharing, and a LEGO® SERIOUS PLAY® workshop.",
      objective:
        "Create meaningful connections, strengthen learner confidence, and demonstrate the value of online higher education through an engaging and participatory experience.",
      ownership: [
        "Event strategy and creative concept development",
        "Audience experience and workshop design",
        "Budget planning and vendor management",
        "Speaker sourcing and coordination",
        "Venue selection and operational planning",
        "Event marketing and registration",
        "Photography and videography production",
        "On-site execution and post-event content development",
      ],
      highlights: [
        "Experiential learning through LEGO® SERIOUS PLAY®",
        "Learner-led experience sharing",
        "Professional networking and community engagement",
      ],
      budget: [{ type: "identified", label: "Identified budget items", value: "THB 36,600" }],
      results: { registrations: "35 (as of 8 December)", attendance: null, other: [] },
      images: [{ src: null, alt: "Golden Gate University Coffee Chat & Networking — photo to be added" }],
    },
    {
      id: "festival-of-education-2026",
      title: "Festival of Education Thailand 2026",
      subtitle: "Industry Conference & Brand Activation",
      company: "upGrad Thailand",
      client: null,
      category: "Conferences & Open Houses",
      date: "7 November 2026",
      venue: null,
      overview:
        "An education industry event providing opportunities to connect with education professionals, institutional stakeholders, and potential learners.",
      objective:
        "Strengthen brand presence within the education community and support professional relationship development.",
      ownership: [
        "Strategic event participation planning",
        "Contract and financial coordination",
        "Exhibition and brand collateral preparation",
        "Stakeholder and vendor management",
        "Event logistics and operational coordination",
      ],
      highlights: [],
      budget: [{ type: "contracted", label: "Contracted event fee", value: "GBP 675" }],
      results: { registrations: null, attendance: null, other: [] },
      images: [{ src: null, alt: "Festival of Education Thailand 2026 — photo to be added" }],
    },
    {
      id: "mea-creativity-ai",
      title: "Creativity AI Solution for MEA",
      subtitle: "Corporate Innovation & AI Workshop",
      company: "WeStride",
      client: "Metropolitan Electricity Authority (MEA)",
      category: "Corporate Workshops",
      date: null,
      venue: null,
      overview:
        "A corporate learning initiative focused on artificial intelligence, creativity, and innovation in a professional environment.",
      objective: null,
      ownership: [
        "Corporate client communication and requirements gathering",
        "Workshop concept and program development",
        "Trainer and mentor coordination",
        "Project planning and timeline management",
        "Workshop execution and participant engagement",
      ],
      highlights: [],
      budget: [],
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-lego-workshop.jpg", alt: "Building a LEGO-based innovation exercise during a WeStride corporate workshop" },
      ],
    },
    {
      id: "bg-corporate-training",
      title: "BG Corporate Training",
      subtitle: "Corporate Learning & Professional Development",
      company: "WeStride",
      client: "BG Container Glass (BGC)",
      category: "Corporate Workshops",
      date: null,
      venue: null,
      overview:
        "A tailored corporate training initiative designed to address organizational learning and professional development requirements.",
      objective: null,
      ownership: [
        "Client relationship and stakeholder management",
        "Corporate training project planning",
        "Workshop agenda development",
        "Professional trainer sourcing and coordination",
        "Operational planning and project delivery",
      ],
      highlights: [],
      budget: [],
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-bg-50th-training.jpg", alt: "Panatsaya at the BG 50th anniversary corporate training event" },
      ],
    },
    {
      id: "education-expo-2024",
      title: "Thailand Lifelong Learning & Education Expo 2024",
      subtitle: "Exhibition & Brand Experience",
      company: "WeStride",
      client: null,
      category: "Exhibitions & Brand Activations",
      date: "2024",
      venue: null,
      overview:
        "An education exhibition activation designed to showcase learning opportunities, strengthen brand visibility, and engage prospective customers.",
      objective: null,
      ownership: [
        "Exhibition concept and operational planning",
        "Booth management and brand activation",
        "Marketing collateral coordination",
        "On-site team leadership",
        "Audience engagement and lead generation activities",
      ],
      highlights: [],
      budget: [],
      results: { registrations: null, attendance: null, other: [] },
      images: [
        { src: "images/westride-expo-booth.jpg", alt: "The WeStride Thailand team running an expo booth together" },
      ],
    },
    {
      id: "kol-influencer-campaign",
      title: "KOL & Influencer Marketing Campaign",
      subtitle: "Strategic Brand & Influencer Activation",
      company: "WeStride",
      client: null,
      category: "Marketing Campaigns",
      date: null,
      venue: null,
      overview:
        "A performance-driven influencer marketing initiative designed to strengthen brand awareness, expand audience reach, and support customer acquisition.",
      objective: null,
      ownership: [
        "Campaign strategy and financial management",
        "Influencer sourcing, evaluation, and negotiation",
        "Partnership development",
        "Creative direction and content coordination",
        "Campaign execution and optimization",
        "Performance measurement and ROI analysis",
      ],
      highlights: [],
      budget: [{ type: "planned", label: "Marketing fund managed", value: "THB 1,000,000" }],
      results: { registrations: null, attendance: null, other: ["5x campaign ROI"], hideAttendance: true },
      images: [{ src: null, alt: "Campaign visual to be added" }],
    },
  ],

  approach: {
    headline: "How I run a project.",
    steps: [
      { title: "Discover & Define", text: "Understand business objectives, audience needs, stakeholder expectations, and project requirements." },
      { title: "Strategize & Design", text: "Develop the project concept, experience, execution strategy, and measurable success criteria." },
      { title: "Plan & Manage", text: "Establish budgets, timelines, resources, vendor partnerships, and operational requirements." },
      { title: "Lead & Execute", text: "Coordinate stakeholders, manage production, lead on-site operations, and ensure a seamless experience." },
      { title: "Evaluate & Optimize", text: "Measure project performance, assess financial outcomes, identify opportunities for improvement, and translate insights into future strategies." },
    ],
  },

  gallery: {
    headline: "Behind every experience is a strategy, a team, and a purpose.",
    intro:
      "A collection of selected projects showcasing my experience across international exhibitions, corporate workshops, university events, networking experiences, brand activations, and on-site event management.",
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
      title: "Project & Strategic Leadership",
      items: [
        "End-to-End Project Ownership",
        "Strategic Event Planning",
        "Multi-Project Management",
        "Cross-functional Team Leadership",
        "Stakeholder & Client Management",
        "Project Timeline & Resource Management",
      ],
    },
    {
      title: "Financial & Commercial Management",
      items: [
        "Quarterly Budget Planning",
        "Financial Forecasting & Cost Control",
        "Vendor Sourcing & Negotiation",
        "Procurement Coordination",
        "Revenue & ROI Analysis",
        "Performance Reporting",
      ],
    },
    {
      title: "Event & Experience Management",
      items: [
        "Event Concept Development",
        "Experiential Marketing",
        "Exhibition & Brand Activation",
        "Corporate Workshop Management",
        "Event Production & Logistics",
        "On-site Operations",
        "Event Hosting & Facilitation",
        "Audience Experience Design",
      ],
    },
    {
      title: "Marketing & Partnerships",
      items: [
        "Integrated Marketing Campaigns",
        "Strategic Partnership Development",
        "Influencer Marketing",
        "Brand Communications",
        "Lead Generation",
        "Creative & Content Coordination",
      ],
    },
  ],

  closing: {
    headline: "Great experiences begin with great project leadership.",
    paragraphs: [
      "I believe successful events are not defined solely by how they look or how smoothly they run, but by the value they create for audiences, clients, and businesses.",
      "My strength lies in taking full ownership of projects — connecting strategy with creativity, managing complexity, bringing stakeholders together, and transforming ideas into meaningful experiences with measurable outcomes.",
      "I thrive in environments that require initiative, adaptability, collaboration, and accountability, where every project presents an opportunity to create something impactful.",
    ],
    signoff: "Let's turn ideas into experiences that make a difference.",
  },

  contact: {
    email: "panatsaya.areesamarn@gmail.com",
    phone: "094-560-8923",
    location: "Bangkok, Thailand",
    // Add social profiles here, e.g. { label: "LinkedIn", url: "https://..." }
    socials: [],
  },
};
