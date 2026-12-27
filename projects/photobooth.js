export const photobooth = {
  id: "photobooth",
  title: "Photobooth Studio Website Design",
  categories: ["uiux", "web", "graphic"],
  tint: "tint-blue",

  // Photobooth Studio theme (main pink + blue accent)
  accentColor: "#E91E63",
  secondaryColor: "#0844B7",

  summary: "A photobooth studio website design with a customer booking experience and an admin dashboard for managing studio operations on desktop and mobile.",
  tags: ["UI/UX Design", "Website Design", "Design System", "Dashboard Design"],
  image: "assets/photobooth/photobooth.webp",
  previewLabel: "Photobooth Studio website and dashboard preview",
  link: "project-detail.html?id=photobooth",

  goal: "The main goal was to design a photobooth studio website that gives customers an easy and engaging booking experience, while providing an admin dashboard to manage operations on desktop and mobile.",
  howIDidIt: "I contributed as UX Researcher and UI Designer in a team that produced more than 25 responsive pages. We started from business and user needs, moved on to sitemap planning, wireframing and building a Design System, and finished with high-fidelity prototypes for the customer and admin experiences.",

  aboutProject: "Created as part of a two-person UI/UX design team during my internship at Kreavoks, a digital agency. The photobooth studio website uses a cheerful, dynamic visual concept that reflects a fun photo experience. It includes a dedicated booking flow for customers and an intuitive dashboard for admins to manage bookings and studio operations on desktop and mobile. The team produced more than 25 responsive pages.",

  details: {
    category: "UI/UX Design, Web Design, Admin Interface Design",
    duration: "2 months",
    role: "UX Researcher, UI Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: ["UX Research", "UI Design", "User Flow", "Design System", "Wireframe", "Prototype"],

  challengeGoal: {
    challenge: "The challenge was to balance a playful brand experience with a booking flow customers can easily understand, while giving the studio owner a practical way to manage daily operations.",
    goals: [
      "Create a bright, playful and interactive visual interface",
      "Design a clear and intuitive booking flow",
      "Provide an efficient admin dashboard",
      "Make sure the interface is responsive on desktop and mobile"
    ]
  },

  designFlow: {
    title: "Design Process",
    desc: "The design process ran in six stages: researching the needs of customers and studio managers, defining the problem, structuring the Information Architecture and User Flow, building the Design System, wireframing, and high-fidelity prototyping for the customer booking experience and admin dashboard.",
    steps: ["Research", "Problem Definition", "Information Architecture & User Flow", "Design System", "Wireframe", "Prototype"]
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Research",
      blocks: [
        {
          type: "research",
          heading: "Key Findings",
          intro: "This research looked at the customer booking journey, from comparing packages to choosing a schedule, and at how the studio owner records reservations and payments. By combining interviews, a competitor review and a short survey, I found three obstacles that became the design focus: booking through chat, package information that is hard to compare, and manual admin records.",
          findings: [
            { title: "Booking happens through chat", desc: "Confirming schedules by message leads to repeated conversations and risks double bookings." },
            { title: "Package information is unclear", desc: "Customers struggle to compare the price, duration and features of each package before deciding." },
            { title: "Admins record everything manually", desc: "The studio owner relies on spreadsheets and chat conversations to track bookings and payments." }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Problem Definition",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          intro: "This stage turned research findings into focused design challenges. The problem statement brings together the customer's need to choose a package and book a slot with the admin's need to manage operations. The HMW questions helped us set the direction so customers no longer need to ask repeatedly through chat and admins can monitor schedules and orders more easily.",
          statement: "Photobooth customers need a fast and clear way to choose a package and book a slot, because booking through chat takes time and can cause mistakes. Studio admins need one place to manage bookings, payments and schedules.",
          hmw: [
            "How might we make choosing a package feel easy?",
            "How might we reduce repeated conversations when booking a slot?",
            "How might we give admins a clear summary of today's sessions?"
          ],
          conclusion: "This produced three priorities: make packages easy to compare, reduce repeated conversations during booking, and give admins a clear daily schedule. They guided the customer and admin user flows."
        },
        { type: "imageSlot", heading: "User Persona", desc: "Nadia (22), a student and customer, wants to book on her own. Rendra (31), the studio owner and admin, needs a centralised view of the schedule.", img: "assets/photobooth/persona.webp", placeholder: "Image placeholder: User personas (Nadia & Rendra)" }
      ]
    },
    {
      step: "STAGE 03",
      title: "Information Architecture & User Flow",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "Based on the findings and problem definition, we structured the Information Architecture into two areas to serve each role. The customer area covers Home, Packages, Booking, Gallery and About/Contact. The admin area covers Dashboard, Bookings, Schedule, Packages and Customers/Reports.",
          images: [
            { label: "Customer sitemap", img: "assets/photobooth/ia_cust.webp", placeholder: "Image placeholder: Customer Information Architecture" },
            { label: "Admin sitemap", img: "assets/photobooth/ia_admin.webp", placeholder: "Image placeholder: Admin Information Architecture" }
          ]
        },
        {
          type: "imageSlot",
          heading: "Customer & Admin User Flows",
          desc: "The customer journey starts at the landing page and package selection, continues with choosing a date and time, filling in details and paying a deposit, and ends with confirmation. The admin journey covers booking verification through to completion.",
          images: [
            { label: "Customer booking flow", img: "assets/photobooth/user_flow_cust.webp", placeholder: "Image placeholder: Customer booking flow" },
            { label: "Admin management flow", img: "assets/photobooth/user_flow_admin.webp", placeholder: "Image placeholder: Admin management flow" }
          ]
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Design System",
      blocks: [
        { type: "imageSlot", heading: "Typography, Colour & Components", desc: "The system pairs playful Baloo Bhai 2 display headings with Poppins body text, pink and royal blue accents, and reusable button and card components.", img: "assets/photobooth/design_system.webp", placeholder: "Image placeholder: Design System (Baloo Bhai 2, Poppins, colours & buttons)" }
      ]
    },
    {
      step: "STAGE 05",
      title: "Wireframe",
      blocks: [
        {
          type: "imageSlot",
          heading: "Low-Fidelity Wireframes",
          desc: "I used low-fidelity wireframes to validate page structure, the package comparison hierarchy and admin table layouts before applying visual styling.",
          images: [
            { label: "Customer wireframe", img: "assets/photobooth/customer_wireframe.webp", placeholder: "Image placeholder: Customer wireframe" },
            { label: "Admin wireframe", img: "assets/photobooth/admin_wireframe.webp", placeholder: "Image placeholder: Admin dashboard wireframe" }
          ]
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "High-Fidelity UI & Interactive Prototype",
          desc: "The high-fidelity design covers the customer booking flow and the admin dashboard, with responsive views for desktop and mobile.",
          images: [
            { label: "Customer website UI", img: "assets/photobooth/hifi_customer.webp", placeholder: "Image placeholder: Customer high-fidelity UI" },
            { label: "Admin dashboard UI", img: "assets/photobooth/hifi_admin.webp", placeholder: "Image placeholder: Admin high-fidelity UI" }
          ]
        },
        { type: "webMockup", heading: "Website Mockup Preview", desc: "A preview of the customer website in a browser mockup.", img: "assets/photobooth/mockup.webp", alt: "Photobooth customer website in a browser mockup" }
      ]
    }
  ],
  prototypeCta: {
    heading: "Explore the Interactive Prototype",
    desc: "Choose a prototype to explore the customer booking flow or the admin dashboard.",
    prototypes: [
      { label: "Customer prototype", url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1315-6409&viewport=-11084%2C-2025%2C0.36&t=Y1K7gvHBMa4h7GAP-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1315%3A6409&show-proto-sidebar=1&page-id=57%3A127" },
      { label: "Admin prototype", url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1315-8135&viewport=-6579%2C-597%2C0.15&t=elJY5gA8NeoHr1oN-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1315%3A8135&show-proto-sidebar=1&page-id=57%3A127" }
    ]
  }
};