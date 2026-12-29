import type { Dictionary } from "../types";

export default {
  meta: {
    home: {
      title: "Jorge Osvaldo Perez Mendoza | Portfolio & CV",
      description:
        "Licensed Software Development Engineer with {years}+ years of experience delivering high-performance backend systems, web APIs, and enterprise cloud solutions.",
    },
    projects: {
      title: "Projects and case studies | GCatcode",
      description:
        "Websites and platforms built by GCatcode in Guadalajara, such as Crotona Pizza & Café and Juegalajara: the challenge, what we built and the result of each project.",
    },
    academy: {
      title: "Academy: learn with us | GCatcode",
      description:
        "Learn a topic step by step with free interactive sites by GCatcode: explanations, cases and exercises to practice, no sign-up.",
    },
    landing: {
      title: "GCatcode | Websites in Guadalajara to grow your business",
      description:
        "We help your business grow with websites and apps in Guadalajara and Zapopan: from startups to established companies, on your budget, with a free first meeting.",
    },
    terms: {
      title: "Terms and Conditions | GCatcode",
      description:
        "Terms and conditions for GCatcode services: VAT-inclusive pricing, cycle-based development, {warrantyDays}-day warranty and governing law.",
    },
    privacy: {
      title: "Privacy Notice | GCatcode",
      description:
        "GCatcode's comprehensive privacy notice: what personal data we collect, what we use it for and how to exercise your ARCO rights.",
    },
    shareImageAlt: {
      business: "GCatcode logo with the text: Websites in Guadalajara to grow your business",
      cv: "GCatcode logo with the name Jorge Osvaldo Perez Mendoza, Software Development Engineer",
    },
  },
  nav: {
    home: "Home",
    projects: "Projects",
    academy: "Academy",
    about: "About me",
    menu: "Menu",
    switchLanguage: "Change language",
    mainNav: "Main navigation",
    brandHome: "GCatcode, go to home page",
    services: "Services",
    method: "Method",
    websites: "Websites",
    faq: "FAQ",
    contactCta: "Free meeting",
  },
  hero: {
    avatarAlt: "GCatCode Logo - Jorge Osvaldo Perez Mendoza",
    greeting: "Hello, I'm",
    headline: "Software Development Engineer | Backend .NET Developer with Technical Leadership",
    summary: {
      lead: "Licensed Software Development Engineer with {years}+ years of experience building, evolving and maintaining enterprise applications with C#, .NET and SQL Server: transactional stored procedures, high-volume reporting and integrations with MES, SAP and Okta. I lead Sprint deliveries, code reviews and quality standards, and apply",
      highlight: "AI to development with agents (Claude Code)",
      trail: "across the whole software lifecycle, with human review of every delivery.",
    },
    viewExperience: "View Experience",
    contact: "Contact Me",
  },
  sections: {
    experience: "Work Experience",
    featuredProjects: "Featured Projects & Leadership",
    education: "Education & Credentials",
    skills: "Technical Skills",
  },
  experience: {
    resser: {
      role: "Middle Backend Developer",
      bullets: [
        "Designed and built RESTful Web APIs with C# and .NET 8 for critical telemetry and fleet management services.",
        "Owned the report generation module: maintained and evolved the internal library that produces XML and CSV files, formats data, splits it into sheets and partitions files larger than 100 MB.",
        "Data access with Entity Framework Core + LINQ for simple operations and Dapper for complex multi-JOIN queries, gaining control over the executed SQL and reducing database locking.",
        "SQL Server: complex T-SQL queries and stored procedures for report data processing, tuned through execution plan analysis.",
        "Background processing and reporting pipelines with Azure Functions and Azure services.",
        "Technical leadership of Sprint deliveries and continuous integration with Azure DevOps and Git, establishing code review and QA testing standards that reduced production bugs.",
        "Maintained and semantically versioned internal libraries consumed by other projects (NuGet and direct reference).",
      ],
    },
    jabil: {
      role: "Programmer Analyst I",
      bullets: [
        "Evolved and maintained enterprise web applications (ASP.NET MVC and Web Forms) and internal APIs with .NET Framework (C#) and SQL Server.",
        "Owned the technical design of each solution from its requirements: database structure, validations, security and frontend (UX/UI), building on a standardized project baseline.",
        "Developed transactional stored procedures (the company standard for all data access) for batch processes and multi-step sequences across several tables, guaranteeing integrity on failure.",
        "Integrations with Manufacturing Execution Systems (MES) and SAP: data flows, interfaces and reports for manufacturing operations; scripts and MES process changes in Visual Basic.",
        "Built a shared authentication and user management library with Okta and Windows Identity; consumed and maintained internal, legacy and third-party DLLs.",
        "Frontend work with Angular for one year, besides ASP.NET MVC and Web Forms.",
        "Technical architecture documentation, API specifications and end-user manuals; functional and regression testing.",
        "Worked with distributed, international teams in agile environments, deploying to IIS servers.",
      ],
    },
    talentNetwork: {
      role: "General Incident Leader",
      bullets: [
        "Led the incident area at every edition held at Expo Guadalajara of Latin America's largest technology innovation convention (40,000+ attendees).",
        "Trained support staff, managed schedules and assigned activities.",
        "Designed strategies that reduced waiting times and recurring incidents, using root cause analysis and mitigation and resolution plans.",
        "Coordinated multidisciplinary teams under high pressure, following rapid resolution and data privacy protocols.",
      ],
    },
  },
  projects: {
    petMePhone: {
      description:
        "AI-Powered Mobile App. Built an Android task overlay application applying the full AI Engineering lifecycle (requirements synthesis, asset generation, code architecture, testing, and policy compliance).",
      tags: ["Android", "AI", "Mobile"],
    },
    jalapenoLab: {
      description:
        "Jalapeño Store. A collective designed to give Latin American board games the showcase they deserve, boosting the local industry by connecting authors, stores, and players. Acting as Event Manager and Coordinator.",
      tags: ["Event Management", "Community Building", "Board Games"],
    },
    juegalajara: {
      description:
        "Platform & Community. Lead developer and manager of the Juegalajara website. Organizing committee member in charge of community operations, as well as coordinating and managing social events.",
      tags: ["Frontend", "Community", "Event Management"],
    },
    creepyBoardDay: {
      description:
        "Event Site & Game Manual. Built the site for Juegalajara's Halloween event and the manual for the hidden-role game created for that night, with WhatsApp booking, a live schedule and a role finder.",
      tags: ["Astro", "Events", "Board Games"],
    },
    crotona: {
      description:
        "Website for a Local Business. One-page site for a pizzeria in Chapalita that had been without a website for a while: it invites visitors to ask about the dish of the day on WhatsApp, with local SEO, its own domain and a vectorized logo.",
      tags: ["Astro", "Local SEO", "Local Business"],
    },
    eclipse: {
      description:
        "Website for Wellness Services. Psychology and shamanism site in Ciudad Granja, Zapopan: in-person and online services, videos in a gold-framed window and WhatsApp booking, with per-page SEO, its own domain and a brand identity.",
      tags: ["Astro", "SEO", "Brand Identity"],
    },
    giftTree: {
      description:
        "Interactive Web App. A 3D Christmas tree that each person customizes and shares with a link: their friends leave gifts with messages and emojis that open on December 25. Bilingual, with several scenes and themes.",
      tags: ["Three.js", "Vue", "3D"],
    },
    gcatcode: {
      description:
        "Web Platforms & Portfolio. Built responsive web platforms using Astro, Tailwind CSS, and TypeScript, achieving high-performance Lighthouse metrics.",
      tags: ["Astro", "Tailwind CSS", "TypeScript"],
    },
  },
  projectsPage: {
    heading: "Projects",
    intro:
      "Everything we have built so far: websites for local businesses, platforms for communities and our own apps. Pick one to see its details.",
    backToAll: "Back to all projects",
    visitLabel: "Visit the project",
  },
  academy: {
    title: "Academy",
    intro:
      "Topics we wanted to understand in depth, explained step by step so you can learn them too. Free, no sign-up.",
    openLabel: "Start with {name}",
    sites: {
      fdeAcademy: {
        title: "Learn how software is sold to a company",
        description:
          "For engineers who work close to the customer, or want to. Follow one complete sale, with exercises and a simulator where you make the decisions. In Spanish.",
        questions: {
          role: "What does a Forward Deployed Engineer do that a consultant does not?",
          meddpicc: "What do you know about your customer, and what are you assuming?",
          pilot: "Why can a good pilot end without a contract?",
        },
      },
    },
  },
  education: {
    graduatedLabel: "Graduated",
    licenseLabel: "Mexican Federal Professional License",
    entries: {
      ceti: {
        degree: "Bachelor of Science in Software Development Engineering",
        degreeAlt: "Licenciatura en Ingeniería en Desarrollo de Software",
      },
      udg: {
        degree: "Professional Technician in Computer Science",
        degreeAlt: "Técnico Profesional en Informática",
      },
    },
  },
  skills: {
    categories: {
      backend: "Backend & Core",
      databases: "Databases",
      integrations: "Integrations & Security",
      ai: "AI for Development & Methodologies",
      cloud: "Cloud & DevOps",
      frontend: "Frontend & Modern Web",
      testing: "Testing & Quality",
    },
    terms: {
      dependencyInjection: "Dependency Injection",
      restfulApis: "RESTful APIs",
      oop: "OOP",
      designPatterns: "Design Patterns",
      lambdaExpressions: "Lambda Expressions",
      nTierArchitecture: "N-Tier Architecture",
      aiAgents: "AI Agents",
      aiSdlc: "AI-Augmented SDLC",
      promptEngineering: "Prompt & Harness Engineering",
      rapidPrototyping: "Rapid Prototyping",
      agile: "Scrum / Agile",
      selfLearning: "Continuous Self-Learning",
      storedProcedures: "Stored Procedures",
      views: "Views",
      tempTables: "Temporary Tables & Table Variables",
      transactions: "Transactions",
      indexes: "Indexes",
      queryOptimization: "Execution-Plan Tuning",
      sharedLibraries: "Libraries & DLLs (NuGet)",
      semver: "Semantic Versioning (SemVer)",
      reactPersonal: "React with Axios (personal projects)",
      e2eTesting: "E2E Testing",
      codeReview: "Code Review",
      qaIncidentPrevention: "QA & Incident Prevention",
      technicalDocumentation: "Technical Documentation",
    },
    showMore: "Show {count} more {category} skills",
    showLess: "Show less",
  },
  landing: {
    whatsappMessages: {
      general:
        "Hi, GCatcode. I'm interested in optimizing my business with technology and would like to talk about my case.",
      freeCall: "Hi, GCatcode. I'd like to book the free {minutes}-minute meeting to talk about my business.",
      advisory: "Hi, GCatcode. I'm interested in the hourly technical advisory. Could you give me more information?",
      website: "Hi, GCatcode. I'm interested in an informational website for my business. Could you send me a quote?",
    },
    newTabNote: "(opens WhatsApp in a new tab)",
    hero: {
      eyebrow: "Custom websites and software in Guadalajara",
      title: "Your business should grow, not get stuck on repetitive tasks.",
      subtitle:
        "We build the technology you need to make the most of your time. Forget complicated, expensive software: at GCatcode we design digital solutions tailored to you and your budget, step by step, with results from the very first delivery.",
      primaryCta: "I want to optimize my business",
      secondaryCta: "Book your free meeting",
      note: "First meeting free and with no commitment, up to {minutes} minutes, online or in person in Zapopan and Guadalajara.",
    },
    problem: {
      title: "Sound familiar?",
      intro: "Many businesses, from startups to growing companies, lose hours every week for the same reasons:",
      items: [
        {
          title: "Repetitive manual tasks",
          text: "Data entry, reports and follow-ups you do by hand over and over, taking time away from what matters.",
        },
        {
          title: "Scattered information",
          text: "Data spread across spreadsheets, WhatsApp chats and notes, hard to find when you need it most.",
        },
        {
          title: "Software that is expensive or doesn't fit",
          text: "Tools you pay for every month that don't adapt to the way your business works.",
        },
      ],
    },
    services: {
      title: "What we do for your business",
      intro: "Digital solutions designed around the way you work, without unnecessary jargon.",
      items: {
        web: {
          title: "Websites and web platforms",
          text: "From a website that presents your business to platforms with an admin panel to manage your operations. Informational websites from ${staticFrom} MXN, VAT (IVA) included.",
        },
        mobile: {
          title: "Mobile apps",
          text: "Apps that put information and tools at your fingertips, and at those of your team or your customers.",
        },
        desktop: {
          title: "Custom desktop systems",
          text: "Programs for your computer that automate internal processes and fit the way you operate.",
        },
        advisory: {
          title: "Advisory and training",
          text: "We help you choose, set up and get the most out of existing technology, and we train your team to use it.",
        },
      },
    },
    method: {
      title: "A method designed for your peace of mind and your budget.",
      intro:
        "We don't sell you a huge, uncertain project. We work in short, clear cycles, with fast development and continuous delivery, so you see results and stay in control of your investment.",
      points: {
        cycles: {
          title: "Fast deliveries ({cycleWeeks}-week cycles)",
          text: "We work in fixed periods of {cycleDays} business days; you get steady progress without waiting months.",
        },
        results: {
          title: "You pay for results, not hours",
          text: "You pay per module, and each one is delivered working, ready to use in your business (web, mobile or desktop).",
        },
        flexibility: {
          title: "Full flexibility",
          text: "Got a new idea? If we haven't started a module yet, we change it: we only adjust its quote, with no fee for the change.",
        },
      },
    },
    projects: {
      title: "Projects that are already live.",
      intro:
        "Websites and platforms we built for businesses and communities in Guadalajara. Open one to see the challenge, what we built and the result.",
      viewAll: "See all projects",
    },
    trust: {
      title: "Your information and your business are safe.",
      intro:
        "We use Artificial Intelligence to develop faster and reduce costs, but quality and security are guaranteed by human expertise.",
      privacy: {
        title: "We take care of your data",
        text: "We work in secure environments and handle your information in accordance with our",
        linkLabel: "privacy notice",
      },
      review: {
        title: "Always human review",
        text: "Every detail of your project is reviewed and approved before it is delivered to you.",
      },
      warranty: {
        title: "{warrantyDays}-day warranty",
        text: "We fix any defect in what we delivered at no cost during the {warrantyDays} days after delivery.",
        linkLabel: "Read the terms",
      },
    },
    websites: {
      title: "Websites",
      intro:
        "Present your business online with a clear, fast informational site that fits any screen. You know the price from the start and review every step before it goes live.",
      card: {
        title: "Informational website",
        pricePrefix: "From",
        price: "${staticFrom} MXN",
        taxNote: "VAT (IVA) included",
        includesLabel: "Includes:",
        includes: [
          "Custom landing page",
          "“About” section",
          "Terms and conditions",
          "Catalog of products or services",
          "Design for mobile and desktop",
          "Basic SEO and image optimization",
        ],
        notes: [
          "Additional page: ${staticExtraPage} MXN, VAT (IVA) included.",
          "{staticDeposit}% deposit; the balance is paid before publishing.",
          "{warrantyDays}-day warranty.",
        ],
        termsLink: "Read the terms",
        cta: "Get a website quote",
      },
    },
    freeCall: {
      title: "Not sure where to start? Let's talk.",
      text: "Sometimes the biggest obstacle is not knowing what technology your business needs. Book a free, no-commitment meeting of up to {minutes} minutes, online or in person in Zapopan and Guadalajara: we listen to your problem and point you toward the ideal technology solution, in plain language.",
      badge: "Free",
      details: [
        "Up to {minutes} minutes",
        "Personalized attention by video call or in person in Zapopan and Guadalajara",
        "No commitment",
      ],
      cta: "Book my free meeting",
      advisory: {
        title: "Advisory, training and technical support",
        pricePrefix: "From",
        price: "${rate} MXN",
        unit: "per hour",
        taxNote: "VAT (IVA) included",
        intro: "For when you need specific help without starting a project:",
        examples: [
          "Learning how to use a platform or tool that already exists on the market.",
          "Training your team of up to {attendees} people on your business's digital tools.",
          "Solving general technical problems with the software you already use.",
        ],
        scopeNote:
          "Rate for sessions of up to {attendees} people on widely used platforms. For larger groups or enterprise systems, we send you a written quote before we start.",
        cta: "Request advisory",
      },
    },
    faq: {
      title: "Frequently asked questions",
      items: {
        freeCall: {
          question: "Does the first meeting cost anything?",
          answer: "No. The first meeting is free and with no commitment, and it lasts up to {minutes} minutes.",
        },
        inPerson: {
          question: "Do you meet in person?",
          answer:
            "Yes, in Zapopan and Guadalajara, with no travel charge. In other locations, we quote the session with travel expenses included. We also meet online by video call.",
        },
        websitePrice: {
          question: "How much does an informational website cost?",
          answer:
            "From ${staticFrom} MXN, VAT (IVA) included, with a landing page, an “About” section, terms and conditions and a catalog of products or services, built for mobile and desktop, with basic SEO. Each additional page costs ${staticExtraPage} MXN. It starts with a {staticDeposit}% deposit, and the balance is paid before publishing.",
        },
        advisoryPrice: {
          question: "How much does the advisory cost?",
          answer:
            "Advisory, training and technical support start at ${rate} MXN per hour, VAT (IVA) included. That base rate applies to sessions of up to {attendees} people on widely used platforms. For larger groups or enterprise or specialized systems, we send you a written quote before we start.",
        },
        projectPayment: {
          question: "How is a project paid?",
          answer:
            "Per module, not per hour. The first module starts with a {deposit}% deposit and is paid off on delivery; the following ones are paid before they start. Each module is delivered working, in {cycleWeeks}-week cycles ({cycleDays} business days).",
        },
        warranty: {
          question: "What does the warranty cover?",
          answer:
            "During the {warrantyDays} days after each development module or static website is delivered, we fix defects in what we delivered at no cost. It does not cover new features, scope changes, failures caused by third-party modifications or changes to third-party platforms.",
        },
        ai: {
          question: "Do you use AI with my data?",
          answer:
            "We use Artificial Intelligence to develop faster, but everything goes through human review before it is delivered to you. Your data is handled in accordance with our privacy notice.",
        },
      },
      termsLink: "Read the terms and conditions",
      privacyLink: "Read the privacy notice",
    },
    finalCta: {
      title: "Ready to leave repetitive tasks behind?",
      text: "Tell us what is eating up your business's time and we'll tell you how we can help.",
      cta: "Message us on WhatsApp",
      emailLabel: "Prefer email? Write to us at",
    },
    images: {
      hero: "Smiling shop owner giving a thumbs up behind the counter of his store",
      problem: "Desk covered in piles of paper and folders",
      services: "Smiling business owner checking out a customer at a point-of-sale terminal",
      method: "Two people plan a project with sticky notes on a glass wall",
    },
    photoCredits: { lead: "Photos by", on: "on" },
  },
  notFound: {
    title: "Page not found | GCatcode",
    description: "The page you are looking for does not exist or has moved.",
    heading: "This page does not exist",
    text: "The link may be mistyped, or the page may have moved. From here you can head back to the site.",
    homeCta: "Go to the home page",
    cvCta: "See the CV",
    otherLanguage: "Ver el sitio en español",
    brandHome: "GCatcode, go to the home page",
  },
  caseStudies: {
    juegalajara: {
      eyebrow: "Case study",
      title: "Juegalajara: Guadalajara's board game community, all in one place",
      intro:
        "We built Juegalajara's web platform from start to finish. We also know the community from the inside: we take part in coordinating it, with events, digital outreach and alliances with the state and other partners.",
      challengeLabel: "The challenge",
      challenge:
        "Community information (events, partner venues and game groups) was scattered across chats and social media, making it hard to know what was being played, when and where.",
      solutionLabel: "What we built",
      solution: "A bilingual web platform (Spanish and English) that brings everything together in one place:",
      features: [
        "Admin panel with login to manage events, partner venues and groups.",
        "Recurring events, without entering them over and over.",
        "Option to share a day's schedule as an image.",
        "Separate staging and production environments to publish changes safely.",
      ],
      resultLabel: "The result",
      result:
        "The community has a clear, up-to-date point of reference, and the organizing team manages the information from a single panel instead of relying on scattered messages.",
      stackLabel: "Technologies",
      linkLabel: "Visit juegalajara.mx",
      images: {
        desktop: "The juegalajara.mx home page on a computer",
        mobile: "The juegalajara.mx home page on a phone",
      },
    },
    creepyBoardDay: {
      eyebrow: "Case study",
      title: "Creepy BoardDay: a Halloween board game night, from the invitation to the game manual",
      intro:
        "We built the site for Juegalajara's Halloween event at Leyendas Music Club and the manual for the hidden-role game created for that night.",
      challengeLabel: "The challenge",
      challenge:
        "The event needed one place with the date, venue, price, schedule and how to book. It also needed an exclusive game whose rules and roles players could look up on their phones during the night.",
      solutionLabel: "What we built",
      solution: "A fast static site, with all its content in a single data file that is validated at build time:",
      features: [
        "Direct booking through WhatsApp and Instagram, with a countdown and a schedule that highlights what is happening in real time.",
        "A player manual with a role finder and FAQ, reached through the QR code on the envelope.",
        "Cards, icons and the QR code generated in code from the same data.",
        "Structured data for search engines, optimized images and accessible navigation that works without JavaScript.",
      ],
      resultLabel: "The result",
      result:
        "Attendees have all the event information and the game rules behind a single link, from the invitation to the final count.",
      stackLabel: "Technologies",
      linkLabel: "Visit creepyboardday.web.app",
      images: {
        desktop: "The creepyboardday.web.app home page on a computer",
        mobile: "The creepyboardday.web.app home page on a phone",
      },
    },
    crotona: {
      eyebrow: "Case study",
      title: "Crotona Pizza & Café: back online, with a direct path to WhatsApp",
      intro:
        "We built the website of Crotona Pizza & Café, a pizzeria with a terrace in Chapalita, Guadalajara: from the analysis and the digital identity to the domain and the launch.",
      challengeLabel: "The challenge",
      challenge:
        "The business had been without a website for a while. People searching for it online could not find its hours, location or menu, and its best hook, a dish of the day that is not on the menu, was known only to regulars.",
      solutionLabel: "What we built",
      solution:
        "A fast, static one-page site designed to get visitors to write on WhatsApp and come to the restaurant:",
      features: [
        "WhatsApp buttons with the message already written, a different one per button to know where each chat comes from.",
        'Menu, terrace gallery, map and opening hours with an "open now" notice based on Guadalajara time.',
        "Local SEO: meta tags, restaurant structured data with opening hours and a sitemap, on its own domain, crotona.mx.",
        "A logo vectorized from the original, icons, a social sharing image and an identity guide.",
      ],
      resultLabel: "The result",
      result:
        "Crotona has its own website again, with a direct path from search to WhatsApp. The project was paid at the regular price, with no promotions, so the source code belongs to the client.",
      stackLabel: "Technologies",
      linkLabel: "Visit crotona.mx",
      images: {
        desktop: "The crotona.mx home page on a computer",
        mobile: "The crotona.mx home page on a phone",
      },
    },
    eclipse: {
      eyebrow: "Case study",
      title: "Eclipse: psychology and shamanism, from a Google search to WhatsApp",
      intro:
        "We built the website of Eclipse, Carlos's psychology and shamanism practice in Ciudad Granja, Zapopan: from the brand identity to the domain and the launch.",
      challengeLabel: "The challenge",
      challenge:
        "Carlos needed people searching Google for psychology or alternative therapies to find him and message him directly. His services are very different from one another, they are offered in person and online, and they had to be explained calmly without losing the path to WhatsApp.",
      solutionLabel: "What we built",
      solution: "A fast, static site with its own identity, designed to build trust and lead visitors to WhatsApp:",
      features: [
        "Psychology, shamanism, Reiki and ceremony services, in person and online, with frequently asked questions and testimonials.",
        "A section and a full page about Carlos, so visitors get to know him before writing.",
        "Two videos in a window with an animated gold frame, and WhatsApp buttons at every step.",
        "Per-page SEO: meta tags, structured data, a sharing image for each page and its own domain, eclipse-psch.com.",
        "Identity kit: logo, gold and night-blue palette, 15 custom service icons and the Prata and Manrope typefaces.",
      ],
      resultLabel: "The result",
      result:
        "Eclipse is now online on its own domain, with its services and videos in one place and a direct path from search to WhatsApp. It was delivered in December 2026 with a 30-day warranty.",
      stackLabel: "Technologies",
      linkLabel: "Visit eclipse-psch.com",
      images: {
        desktop: "The eclipse-psch.com home page on a computer",
        mobile: "The eclipse-psch.com home page on a phone",
      },
    },
    giftTree: {
      eyebrow: "Own product",
      title: "GiftTree: a 3D Christmas tree full of good wishes",
      intro:
        "We built GiftTree, a web app to build your own 3D Christmas tree, share it and receive gifts from your friends that stay closed until Christmas.",
      challengeLabel: "The challenge",
      challenge:
        "We wanted a different way to send good wishes in December: something visual and fun, that works from any phone without downloading anything or creating an account, and that keeps the surprise until December 25.",
      solutionLabel: "What we built",
      solution: "A web app with a 3D scene in the browser and data protected on the server:",
      features: [
        "A customizable 3D tree: themes, scenes, ornaments and tree toppers, with realistic lighting.",
        "A link to share the tree; friends leave 3D gifts with a message and an emoji.",
        "Gifts open on December 25 according to each visitor's local time.",
        "Owner access with a private code, with no accounts or passwords.",
        "Spanish and English, and a sharing image generated for each tree.",
      ],
      resultLabel: "The result",
      result:
        "GiftTree has been online since December 2026 at gift-tree.gcatcode.com. It is free: create your tree and share it before Christmas.",
      stackLabel: "Technologies",
      linkLabel: "Visit gift-tree.gcatcode.com",
      images: {
        desktop: "The GiftTree home page on a computer, with a 3D Christmas tree",
        mobile: "The GiftTree home page on a phone, with a 3D Christmas tree",
      },
    },
  },
  announcements: {
    giftTree: {
      message: "New: create your 3D Christmas tree and collect good wishes that open on December 25.",
      linkLabel: "Create my tree",
    },
  },
  legal: {
    updatedLabel: "Last updated:",
    updatedDate: { terms: "October 28, 2026", privacy: "December 29, 2026" },
    prevailNote:
      "This is an English translation of the Spanish original. In case of any discrepancy between versions, the Spanish version prevails.",
    backHome: "Back to home",
    terms: {
      heading: "Terms and Conditions",
      intro:
        "These terms and conditions govern the hiring of the services offered under the {brand} brand. By requesting or hiring any of our services, you accept these terms.",
      sections: [
        {
          title: "Provider identification",
          blocks: [
            "{brand} services are provided by {name}, based in {location}.",
            "Email: {email}. Phone and WhatsApp: {phone}.",
          ],
        },
        {
          title: "Services",
          blocks: [
            "{brand} offers the following services:",
            [
              "Initial discovery meeting, free and with no commitment.",
              "Technical advisory, training and general technical support, including guidance on using existing platforms and tools on the market.",
              "Custom solution development: websites and web platforms, mobile apps and desktop systems.",
              "Static websites: informational sites with no backend or database.",
            ],
          ],
        },
        {
          title: "Prices",
          blocks: [
            "All prices are expressed in Mexican pesos (MXN) and include Value Added Tax (IVA).",
            [
              "Initial meeting: free, lasting up to {minutes} minutes, by video call or in person in Zapopan and Guadalajara, Jalisco.",
              "Advisory, training and technical support: from ${rate} MXN per hour, VAT (IVA) included, according to the scope described in the next section.",
              "Custom development: quoted per module, as described in the “Custom development” section.",
              "Static websites: from ${staticFrom} MXN, VAT (IVA) included; quoted per activity, as described in the “Static websites” section.",
            ],
          ],
        },
        {
          title: "Scope of advisory, training and technical support",
          blocks: [
            "The base rate of ${rate} MXN per hour, VAT (IVA) included, applies to sessions of up to {attendees} people on widely used platforms and tools on the market, such as office suites, design tools or online sales platforms.",
            "The following cases are not covered by the base rate and are quoted in writing before starting:",
            [
              "Sessions with more than {attendees} people.",
              "Enterprise or specialized systems, or systems custom-built by third parties, that require prior study on our part.",
            ],
            "The quote states the total price, VAT (IVA) included, and may include the time needed to study the system and prepare the material. The service starts only once you accept the quote.",
            "If you are unsure whether your case is covered by the base rate, we will confirm it before scheduling the session.",
          ],
        },
        {
          title: "Session payment, rescheduling and cancellation",
          blocks: [
            "To confirm an advisory, training or technical support session, you pay a deposit of {deposit}% of its total cost. The rest is paid when the session ends.",
            "Each session lasts at least 1 hour and is charged in full hours. For time beyond the last full hour:",
            [
              "Up to {graceMinutes} minutes are not charged.",
              "More than {graceMinutes} minutes are charged as an additional hour.",
            ],
            "That {graceMinutes}-minute margin is reserved between scheduled sessions to cover delays on the client's side or technical ones.",
            "Rescheduling {noticeHours} hours or more in advance: free of charge, up to {maxEarlyReschedules} times per session. If you need to reschedule more times, you may cancel with a full refund.",
            "Rescheduling less than {noticeHours} hours in advance:",
            [
              "The deposit paid is applied to the new date.",
              "To reschedule, the amount paid must reach {lateTopUp}% of the session's total cost. If it already does, you pay nothing additional. This payment is deducted from the session total.",
              "Allowed up to {maxLateReschedules} times per session. An additional request is treated as a cancellation less than {noticeHours} hours in advance.",
            ],
            "The new date cannot be more than one month after the session's original date. If we do not accept the new date, you may choose another one within that period or cancel: with no penalty if no previous rescheduling was made less than {noticeHours} hours in advance; otherwise, the deposit is retained.",
            "Cancellation:",
            [
              "{noticeHours} hours or more in advance: we refund everything paid.",
              "Less than {noticeHours} hours in advance: we retain the deposit of {deposit}% of the session's total cost and refund the rest of what was paid.",
            ],
            "If you do not show up for the session, you have {noShowDays} business days from its date to reschedule it, under the conditions of a rescheduling less than {noticeHours} hours in advance. If you do not reschedule within that period, the session is cancelled and the deposit is retained.",
            "If we cancel or reschedule a session for reasons attributable to us, including technical failures on our side, you may choose a new date at no cost or a full refund. That rescheduling does not count toward the limits above.",
          ],
        },
        {
          title: "In-person sessions",
          blocks: [
            "In-person sessions in Zapopan and Guadalajara, Jalisco, have the same rate as online sessions. Travel is not charged and does not count as session time.",
            "In-person sessions in other locations are quoted in writing before scheduling, with travel expenses included in the total price.",
          ],
        },
        {
          title: "Recordings and training material",
          blocks: [
            [
              "You may record a session if you tell us before it starts. The recording is for the personal use of the attendees only.",
              "The material we provide, such as guides and presentations, is for the internal use of the session's attendees.",
              "Recordings and material may not be distributed, published or resold, nor used to train other people. To train more people, request a quote.",
              "The material remains our work: by receiving it you get permission to use it, not ownership of it.",
            ],
          ],
        },
        {
          title: "Custom development",
          blocks: [
            [
              "Custom projects are organized in modules and developed in {cycleWeeks}-week cycles ({cycleDays} business days). A module may take one or more cycles.",
              "At the close of each module we deliver a working release: its source code and, if you request it, its deployment to a server.",
              "Payment is per quoted module, not per hour worked.",
            ],
            "Payments:",
            [
              "First module: starts with a {deposit}% deposit, and the rest is paid no later than its delivery. The module is handed over once it is paid in full, and the deposit is non-refundable if the rest is not paid.",
              "Following modules: paid in full before their development starts.",
            ],
            "The plan for future modules is an estimate and may change until each module is paid. A module's price is fixed when it is paid.",
            "Any module that has not been started can be changed, regardless of the cycle it is planned for:",
            [
              "A change is handled by re-quoting the module. Once the first module is paid, re-quoting changes has no cost.",
              "If a change technically affects other modules not yet started, those modules are re-quoted as well.",
              "If a re-quoted module was already paid, the difference becomes a credit, applied to the following modules, or a balance due, paid before that module starts.",
              "A module in development is not modified. Changes you request to it are quoted as a new module after its delivery.",
            ],
          ],
        },
        {
          title: "Static websites",
          blocks: [
            "A static website is an informational site with no backend or database, such as a landing page, an “About” section, terms and conditions or a catalog of products or services. This section applies only to static websites; systems with a frontend, backend and database are governed by the “Custom development” section.",
            "Prices:",
            [
              "They are quoted per activity (analysis, design, development and testing) at the rate of ${rate} MXN per hour, VAT (IVA) included. Development includes basic SEO and the optimization of graphic assets.",
              "Each additional informational page costs ${staticExtraPage} MXN, VAT (IVA) included (one hour of analysis and one of development).",
              "Current promotions are governed by the “Promotions” section.",
            ],
            "Payments:",
            [
              "The project starts with a deposit of {staticDeposit}% of the total.",
              "The balance is paid before the site is published on your server.",
              "By paying the deposit, you accept the development and the prices in the quote.",
            ],
            "Delivery:",
            [
              "You provide the graphic material and business information the site requires within one month of paying the deposit. If you do not provide it within that period, the project is considered abandoned and cancelled, and the deposit is not refunded.",
              "Revisions are unlimited as long as they are minor changes: text corrections, the position of graphic elements or replacing files you provide, such as photos or logos. A minor change takes up to 30 minutes and requires no analysis; changes that require analysis or more time are charged as support, at ${rate} MXN per hour, VAT (IVA) included.",
              "Development takes at least 1 week. It may be extended with prior notice and depends on how long you take to send us the requested material.",
              "Progress is published on {brand} servers for your review.",
              "Once the project is paid in full, we publish the site on the server of your choice and deliver the compiled site.",
            ],
            "Source code:",
            [
              "If you pay for the project without promotions or discounts, the source code developed for your site is yours once it is paid in full, and we deliver it together with the compiled site, as described in the “Code ownership” section.",
              "In projects with a promotion or discount, {brand} retains the source code and its ownership, even if the project is stopped. It becomes yours if you pay the project's value without the discount.",
              "Future changes cost ${rate} MXN per hour, VAT (IVA) included.",
            ],
            "Pausing and cancelling are governed by the “Project pause and cancellation” section, treating the static website as a single module. In projects with a promotion or discount, stopping it immediately does not include delivering the source code.",
          ],
        },
        {
          title: "Promotions",
          blocks: [
            "Promotions are not permanent. Each promotion states in its quote or its announcement who it is for, its validity period and its conditions.",
            [
              "A promotion applies only to the people its quote is addressed to and to projects hired, by paying the deposit, during its validity period.",
              "Promotions cannot be combined.",
              "In a project with a promotion, {brand} retains the source code and its ownership until you pay the project's value without the discount.",
              "A promotion may set its own prices and its own deposit; if it does not, those in these terms apply.",
              "The quote shows the project's real value and the promotion's discount.",
              "Once the validity period ends, new projects are quoted at the prices in these terms.",
              "These terms apply to everything the promotion does not state.",
            ],
          ],
        },
        {
          title: "Project pause and cancellation",
          blocks: [
            "You may pause or cancel a project at any time. In both cases we refund in full the paid modules that have not been started and any credit balance.",
            "If a module is in development:",
            [
              "The pause or cancellation takes effect when that module closes: we finish it and deliver it working.",
              "If you request in writing to stop it immediately, we deliver its code as it stands and refund the part proportional to that module's cycles that have not been worked. If it is the first module and only the deposit was paid, that deposit covers the work done and is not refunded.",
              "A module delivered this way is neither finished nor tested, and it does not carry the {warrantyDays}-day warranty. We do not recommend integrating it into your system without completing it; if you choose to, any failures it causes in it or in earlier modules are not covered.",
            ],
            "Since each module's code is delivered at its close, you keep everything delivered up to the last paid module.",
            [
              "Pause: we keep the project in our private repositories for {pauseMonths} months so you can resume it. If it is not resumed within that period, it is considered cancelled.",
              "Cancellation: we keep a copy of the source code for {retentionMonths} months from the cancellation and then delete it from our repositories.",
            ],
          ],
        },
        {
          title: "Code ownership",
          blocks: [
            [
              "The code developed specifically for your project is yours once the module that contains it is paid.",
              "For static websites and projects with a promotion, the source code is governed by the “Static websites” and “Promotions” sections.",
              "We retain ownership of our tools, templates, libraries and pre-existing or general-purpose components, including those we develop during your project. We may publish them under an open-source license or license them to third parties.",
              "General-purpose code does not include your data, your confidential information or your business's own logic.",
              "You receive a free, perpetual and non-exclusive permission to use that general-purpose code within your project. If you need exclusivity over it, it is quoted separately.",
              "Third-party open-source libraries are governed by their own licenses.",
              "We may mention the project in our portfolio, as described in the privacy notice. You may refuse at any time by writing to {email}.",
            ],
          ],
        },
        {
          title: "Third-party services",
          blocks: [
            "The hosting, domains and other third-party services your project requires, such as databases, email or APIs, are contracted in your name and paid by you directly to each provider. Their configuration and deployment are included in the quote of the corresponding module.",
          ],
        },
        {
          title: "Warranty",
          blocks: [
            "Each custom development module and each static website carries a warranty of {warrantyDays} calendar days from its delivery.",
            [
              "Covers: free correction of defects in what was delivered.",
              "Does not cover: new features, scope changes, failures caused by modifications made by third parties, changes to third-party platforms or services, or modules delivered unfinished at your request.",
            ],
            "Advisory, training and technical support do not guarantee specific results, since these depend on how you apply what you learned. If a session cannot be given because of a failure on our side, it is rescheduled at no cost, as stated in the “Session payment, rescheduling and cancellation” section.",
            "To claim the warranty, contact us within that period by WhatsApp at {phone} or by email at {email}, describing the defect you found.",
          ],
        },
        {
          title: "Changes to these terms",
          blocks: [
            "We may update these terms at any time. The current version is the one published on this site, with its last updated date. Services already hired are governed by the terms in effect at the time they were hired.",
          ],
        },
        {
          title: "Contact",
          blocks: ["For any questions about these terms, write to us at {email} or by WhatsApp at {phone}."],
        },
        {
          title: "Governing law and jurisdiction",
          blocks: [
            "These terms are governed by the laws of the United Mexican States.",
            "For consumer protection matters, you may contact the Federal Consumer Protection Agency (Profeco).",
            "For the interpretation and enforcement of these terms, the parties submit to the competent courts of Zapopan or Guadalajara, Jalisco.",
          ],
        },
      ],
    },
    privacy: {
      heading: "Privacy Notice",
      intro:
        "In compliance with Mexico's Federal Law on the Protection of Personal Data Held by Private Parties, published in the Official Gazette of the Federation (DOF) on March 20, 2025, we inform you how we handle your personal data.",
      sections: [
        {
          title: "Data controller",
          blocks: [
            "{name}, who offers services under the {brand} brand and is based in {location}, is responsible for the processing of your personal data.",
            "Email: {email}. Phone and WhatsApp: {phone}.",
          ],
        },
        {
          title: "Personal data we collect",
          blocks: [
            "We collect the following data when you contact us by WhatsApp or email, during a meeting or while providing our services:",
            [
              "Name.",
              "Phone number.",
              "Email address.",
              "Information about your business that you choose to share with us.",
              "The address where an in-person session will take place, when you request one.",
              "Tax information, only when you request an invoice.",
              "Bank details, only to make a refund.",
            ],
            "Your bank details are financial data: we ask for them only when a refund applies, with your express consent at that moment. We do not keep them in our records; if another refund is needed, we ask for them again. They are kept only in the transaction receipts that tax law requires.",
            "We do not collect sensitive personal data.",
          ],
        },
        {
          title: "Purposes of processing",
          blocks: [
            "We use your personal data for the following purposes, which are necessary for your relationship with us:",
            [
              "Handling your requests and replying to your messages.",
              "Scheduling, rescheduling and cancelling meetings and sessions.",
              "Preparing quotes and providing the services you hire.",
              "Managing deposits, payments and refunds.",
              "Issuing invoices.",
            ],
            "We also have one secondary purpose, which is not necessary to provide the service:",
            [
              "Mentioning the project we built for you in our portfolio: your business or project name, its description and screenshots. Screenshots never show third parties' personal data.",
            ],
            "You may refuse this purpose at any time by writing to {email}. Refusing does not affect the services we provide to you. We do not use your data for any other advertising or marketing purpose.",
          ],
        },
        {
          title: "Data we process on behalf of our clients",
          blocks: [
            "When we build a system or provide technical support, we may have access to personal data that you process, such as your customers' data, and to the accounts of services contracted in your name.",
            "We process that data only on your behalf and according to your instructions, to provide the service you hired. We do not use it for any other purpose and we keep it confidential.",
          ],
        },
        {
          title: "Transfers and service providers",
          blocks: [
            "We do not transfer your personal data to third parties, except when required by law or by a competent authority.",
            "We rely on technology service providers that process data on our behalf, such as email services, private code repositories and Artificial Intelligence tools. We share with them only the information needed to provide the service.",
            "If you contact us by WhatsApp, that platform is operated by Meta, and the information you send through it is also governed by its own privacy policies.",
          ],
        },
        {
          title: "Data retention",
          blocks: [
            [
              "Contact data of people who did not hire a service: deleted after {leadMonths} months without communication.",
              "Client and invoicing data: kept for {clientYears} years, the period required by tax law, and then deleted.",
              "Project source code is kept as stated in the terms and conditions.",
            ],
          ],
        },
        {
          title: "ARCO rights and withdrawal of consent",
          blocks: [
            "You have the right to access, rectify and cancel your personal data, or to object to its processing (ARCO rights), as well as to withdraw the consent you have given us.",
            "To exercise any of these rights, send your request to {email} with the following information:",
            [
              "Your name and a way to contact you.",
              "Documents proving your identity or, where applicable, that of your legal representative.",
              "A clear description of the personal data and the right you wish to exercise.",
              "Any other information that helps locate your data.",
            ],
            "We will respond to your request within the time limits established by law.",
          ],
        },
        {
          title: "Cookies and analytics tools",
          blocks: [
            "This site does not use cookies.",
            "We use Cloudflare Web Analytics, a Cloudflare service, to know how many visits the site receives and how fast it loads. When you open a page, your browser sends Cloudflare the following data:",
            [
              "The page you visit and the site you came from.",
              "The country you connect from.",
              "Your device type, browser and operating system.",
              "How long the page takes to load.",
            ],
            "We view this information as statistics and do not use it to identify you. According to Cloudflare, the service does not use cookies or fingerprint visitors through their IP address or browser.",
            "If you do not want this data to be sent, you can block JavaScript or use a content blocker in your browser: the site can still be read.",
          ],
        },
        {
          title: "Changes to this privacy notice",
          blocks: [
            "We may modify this privacy notice. We will publish any change on this page, along with its last updated date.",
          ],
        },
        {
          title: "Authority",
          blocks: [
            "If you believe your right to the protection of personal data has been violated, you may file a complaint with the Ministry of Anti-Corruption and Good Governance (Secretaría Anticorrupción y Buen Gobierno).",
          ],
        },
      ],
    },
  },
  footer: {
    builtWith: "Built with 💚🎲 and Astro.",
    tagline: "Custom technology solutions.",
    legalNav: "Site links",
    home: "Home",
    cv: "CV",
    terms: "Terms and Conditions",
    privacy: "Privacy Notice",
    whatsapp: "WhatsApp",
    email: "Email",
    rights: "All rights reserved.",
  },
} satisfies Dictionary;
