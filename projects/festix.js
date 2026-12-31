export const festix = {
  id: "festix",
  title: "Festix: Festival Ticketing Website Design",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  accentColor: "#FFD21A",
  secondaryColor: "#1A1A1A",
  accentTextColor: "#212121",
  accentInkColor: "#212121",

  summary: "A concert and music festival ticketing website that brings event discovery, ticket booking, informative content and a music community into one platform.",
  tags: ["UI/UX Design", "Web Development", "Wireframing", "Design System", "Prototyping", "Dashboard Design"],
  image: "assets/festix/festix.webp",
  previewLabel: "Festix festival ticketing website cover",
  link: "project-detail.html?id=festix",

  aboutProject: "Festix was built by a six-person team (one PM, two designers and three developers) in MSIB Batch 7 of the Celerates Acceleration Program: Web Development & UI/UX Design. My main role was UI/UX Designer. After the design was done, I also contributed to the front-end (HTML, CSS, JavaScript) and back-end (Node.js, MySQL), keeping the visual and functional context aligned for the engineering team.",

  details: {
    category: "UI/UX Design, Website Design, Website Development",
    industry: "Music, Entertainment & Live Events",
    role: "UI/UX Designer & Web Developer (Team Project)",
    tools: "Figma, HTML, CSS, JavaScript, Node.js, MySQL"
  },

  services: ["User Research", "Competitor Analysis", "Information Architecture", "User Flow", "Wireframing", "Design System", "Prototyping", "Front-end & Back-end Development"],

  challengeGoal: {
    challenge: "Music fans have to jump between places to find events, read information, check ticket options and access community content.",
    goals: [
      "Help users discover concerts and festivals across Indonesia",
      "Present event, venue and ticket information clearly",
      "Support an easy and secure ticket booking process",
      "Connect users through a music community and informative content"
    ]
  },

  designFlow: {
    title: "Design Thinking Process",
    desc: "Festix followed five main Design Thinking stages: understanding festival fans, defining the problem, exploring information architecture, user flows and wireframes, prototyping the Design System and experience, then summarising the project results."
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Empathize",
      blocks: [
        {
          type: "research",
          heading: "Understanding Festival Fans",
          intro: "Before designing, we were asked to set the project's big idea. Through discussion and brainstorming we chose a ticketing website with community features. In the Empathize stage we explored how people find concerts and festivals, what they need to know before buying tickets and how they connect with other music fans. User research and competitor analysis helped uncover needs from event discovery to booking.",
          findings: [
            { title: "Event discovery", desc: "Exploring how music fans find events that match their preferred genre, location and date." },
            { title: "Purchase confidence", desc: "Understanding what event, venue, lineup and ticket information people look for before booking." },
            { title: "Music community", desc: "Learning how music fans find informative content and connect with people who share their interests." }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Define",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          intro: "This stage turned discovery and booking needs into focused design challenges. The HMW questions helped us decide how event search, ticket information and community features support each other until users are ready to book.",
          statement: "Music fans need one reliable place to discover festivals, understand event and ticket details, and connect with a music community, so they can choose and book events with confidence.",
          hmw: [
            "How might we help music fans find events that match their interests and location?",
            "How might we make event details and ticket options easy to understand before booking?",
            "How might we connect event discovery with useful content and a music community?"
          ],
          conclusion: "These questions set three priorities: help fans find relevant events, make event and ticket details easy to understand before booking, and connect discovery with useful music content and community features."
        },
        {
          type: "problemsSolutions",
          heading: "Problems & Solutions",
          items: [
            { num: "01", problemTitle: "Finding relevant events", problemDesc: "Music fans need an easier way to browse many different concerts and festivals.", solutionTitle: "Curated event search", solutionDesc: "Group events with clear categories and search flows based on music interests and location." },
            { num: "02", problemTitle: "Choosing tickets with confidence", problemDesc: "Key event, venue and ticket information needs to be easy to compare.", solutionTitle: "Informative event pages", solutionDesc: "Bring event details and ticket options together to help users decide." },
            { num: "03", problemTitle: "Staying connected to music", problemDesc: "Event discovery is more engaging with useful content and shared interests.", solutionTitle: "Community features", solutionDesc: "Offer music content and community spaces alongside ticket search." }
          ]
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Ideate",
      blocks: [
        { type: "imageSlot", heading: "Information Architecture", desc: "The Festix sitemap covers Home, Concert List, Search Results, Event Detail, Community, Blog, About Us, My Tickets and Profile. The admin area covers Admin Login, Profile, Event List, Orders, Order Detail and an Admin Dashboard for managing events and orders.", img: "assets/festix/ia_festix.webp", placeholder: "Image placeholder: Festix Information Architecture" },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "The customer flow maps event search, ticket selection and booking. The admin flow covers event and order management.",
          layout: "side-by-side",
          images: [
            { label: "Customer user flow", img: "assets/festix/userflow_customer_festix.webp", placeholder: "Image placeholder: Customer user flow" },
            { label: "Admin user flow", img: "assets/festix/userflow_admin_festix.webp", placeholder: "Image placeholder: Admin user flow" }
          ]
        },
        { type: "imageSlot", heading: "Low-Fidelity Wireframe", desc: "Early layouts arranged the event list, event detail, ticket selection, booking and community views before visual styling, focusing on clear navigation, scannable event information and a simple booking flow.", img: "assets/festix/wirefarme.webp", placeholder: "Image placeholder: Low-fidelity wireframe" }
      ]
    },
    {
      step: "STAGE 04",
      title: "Prototype",
      blocks: [
        {
          type: "research",
          heading: "Design System",
          intro: "The visual system carries Festix's dynamic identity across the event discovery, ticket and community pages.",
          findings: [
            { title: "Colour", desc: "Bright yellow as the signature accent, paired with charcoal text and clean white surfaces." },
            { title: "Typography", desc: "Bold, expressive display headings paired with clear sans serif text for event details and booking information." },
            { title: "Reusable components", desc: "Consistent event cards, genre labels, ticket options and community elements across the website." }
          ]
        },
        {
          type: "imageSlot",
          heading: "High-Fidelity Website UI",
          desc: "The high-fidelity design covers the customer's event search and the admin dashboard for managing events and orders.",
          images: [
            { label: "Customer website UI", img: "assets/festix/cust_hifi.webp", placeholder: "Image placeholder: Festix customer website UI" },
            { label: "Admin dashboard UI", img: "assets/festix/admin_hifi.webp", placeholder: "Image placeholder: Festix admin dashboard UI" }
          ]
        },
        { type: "webMockup", heading: "Website Mockup Preview", desc: "A desktop mockup of the Festix event discovery website.", img: "assets/festix/mockup.webp", alt: "Festix festival ticketing website on a desktop mockup" }
      ]
    },
    {
      step: "STAGE 05",
      title: "Result",
      blocks: [
        {
          type: "research",
          heading: "Project Outcomes",
          intro: "The project delivered one connected festival platform for two kinds of users:",
          findings: [
            { title: "Event discovery for customers", desc: "The customer website shows concerts and festivals with details and ticket options, guiding visitors from search to booking." },
            { title: "Event and order management for admins", desc: "The dashboard gives administrators a dedicated place to manage festival events and customer orders." }
          ]
        }
      ]
    }
  ],
  prototypeCta: {
    heading: "Explore the Festix Prototype",
    desc: "Open the customer experience or admin dashboard prototype in Figma.",
    prototypes: [
      { label: "Customer website prototype", url: "https://www.figma.com/proto/OZxzPEuNTCEUHNlpJ4HCc6/-Macro-Challenge--Prototype-Grup-8B?node-id=455-6990&viewport=-634%2C150%2C0.45&t=bEvY9zifMW7ruGVk-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=455%3A6990&show-proto-sidebar=1&page-id=108%3A384" },
      { label: "Admin dashboard prototype", url: "https://www.figma.com/proto/OZxzPEuNTCEUHNlpJ4HCc6/-Macro-Challenge--Prototype-Grup-8B?node-id=2382-4374&viewport=-5149%2C-687%2C0.27&t=CCT26QAJ4yPTxOgY-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2382%3A4374&page-id=108%3A384" }
    ]
  }
};