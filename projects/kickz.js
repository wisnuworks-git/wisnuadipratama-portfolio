export const kickz = {
  id: "kickz",
  title: "KickZ: Online Shoe Store Mobile App Design",
  categories: ["uiux", "mobile"],
  tint: "tint-red",

  // Exclusive KickZ theme (KickZ Red & Light Gray)
  accentColor: "#FF0000",
  secondaryColor: "#D3D3D3",

  summary:
    "A mobile marketplace app for shoe enthusiasts and shoppers. The project streamlines the shopping journey, from browsing the catalog and filtering by size to a clear, practical checkout.",
  tags: ["UI/UX Design", "Mobile App Design", "Design System", "Prototyping"],
  image: "assets/kickz/kickz.webp",
  previewLabel: "KickZ mobile app UI & mockup preview",
  link: "project-detail.html?id=kickz",

  aboutProject:
    "KickZ is a mobile marketplace for shoes focused on effortless product discovery, size selection, and checkout. The interface prioritizes an organized catalog, responsive filtering, and upfront cost transparency on mobile screens.",

  details: {
    category: "UI/UX Design, Mobile App Design, Design System",
    industry: "E-commerce & Footwear Retail",
    duration: "1 Month",
    role: "UI/UX Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: [
    "UX Research",
    "Problem Definition",
    "Information Architecture",
    "User Flow",
    "Design System",
    "Wireframe",
    "UI Design",
    "Prototype"
  ],

  // Problem & Solution (original `goal` integrated cleanly here to avoid redundancy)
  challengeGoal: {
    leftBadge: "Problem",
    leftHeading: "Finding and Buying the Right Pair Can Take Too Long",
    challenge:
      "Shopping for shoes online forces users to sift through many models and compare specifications, making it hard to quickly find the right size, verify stock availability, and complete a purchase.",
    rightBadge: "Solution & Goal",
    rightHeading: "An Intuitive, Efficient Mobile Shoe-Shopping Experience",
    goalText:
      "The goal of KickZ is to give shoe shoppers an intuitive mobile marketplace where they can browse, compare, and buy with ease. Products are organized into a structured catalog with focused filtering, clear size availability, and a simplified checkout flow."
  },

  // 7 Design Process stages (original `howIDidIt` integrated into `desc`)
  designFlow: {
    title: "Design Process",
    desc:
      "Built around core shopping needs, the process started with exploratory research, problem definition, information architecture, and user flow mapping. From there, I created a scalable Design System, low-fidelity wireframes, and an interactive high-fidelity prototype in Figma, then summarized the final outcomes.",
    steps: [
      "Research",
      "Define",
      "Information Architecture & User Flow",
      "UI System",
      "Wireframe",
      "Prototype",
      "Result"
    ]
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Research",
      subtitle: "Exploratory methods and initial shopper profiles.",
      blocks: [
        {
          type: "research",
          heading: "Exploratory Plan & Proposed Methods",
          intro:
            "To understand how shoppers discover shoes, evaluate fit, and decide to buy on mobile, three exploratory methods were outlined to validate assumptions from the project brief:",
          findings: [
            {
              title: "User interviews",
              desc: "Reviewing recent shoe purchases helps uncover how shoppers search for products, compare styles, gain confidence in sizing, and hit friction during checkout."
            },
            {
              title: "Competitor review",
              desc: "Comparing catalog structure, filter controls, size guides, stock indicators, and cost clarity across sneaker marketplaces."
            },
            {
              title: "Task observation",
              desc: "Watching mobile purchase flows to spot navigation hesitation and the key details shoppers double-check before paying."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Proto Personas",
          desc: "Two initial profiles drafted from the brief: Goal-Oriented Shoppers (looking for a specific style within their budget and size without repeated browsing) and Exploratory Shoppers (comparing new releases and needing clear product details with a transparent cart).",
          img: "",
          placeholder: "Image placeholder: Proto Personas (Goal-Oriented & Exploratory Shoppers)"
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Define",
      subtitle: "Framing core shopping pain points into design priorities.",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          intro:
            "This stage turned shopping friction into focused design challenges. The problem statement highlights the difficulty of finding suitable products, confirming fit and stock, and seeing total costs. The HMW questions guided solutions toward focused search, reassuring product details, and transparent checkout pricing.",
          statement:
            "Online shoe shoppers need a clear way to filter products, check fit and availability, and understand total costs before buying so they can choose with confidence.",
          hmw: [
            "How might we help shoppers find shoes that match their style, size, and budget?",
            "How might we reduce uncertainty around fit and stock availability?",
            "How might we make checkout clearer and more predictable from cart to confirmation?"
          ],
          conclusion:
            "These questions established three priorities: helping shoppers find matching shoes faster, making size and stock details more reassuring, and showing every cost clearly before confirming an order."
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Information Architecture & User Flow",
      subtitle: "Structuring app sections and key shopping journeys.",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "The structure covers five main mobile areas: Home (Featured shoes, Collections, Promos), Catalog (Search & filter, Product detail, Size & availability), Wishlist (Saved items), Cart (Item review, Checkout, Order summary), and Account (Profile, Addresses, Order status).",
          img: "assets/kickz/ia.webp",
          alt: "KickZ information architecture diagram",
          placeholder: "KickZ Information Architecture diagram"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Three connected flows cover account access, the shoe-purchasing journey, and supporting tasks such as wishlists and profile management.",
          img: "assets/kickz/user_flow.webp",
          alt: "KickZ user flow diagram",
          placeholder: "KickZ User Flow diagram"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "UI System",
      subtitle: "Typography, color palette, and reusable mobile components.",
      blocks: [
        {
          type: "imageSlot",
          heading: "Typography, Color Palette & UI Components",
          desc: "Pairs Neue Plak display headings with clean Poppins UI text on an 8-point spacing rhythm. The palette uses KickZ Red (#FF0000), Gray (#5B5B5B), and Light Gray (#D3D3D3), with dark text, clear out-of-stock size states, and accessible action buttons.",
          img: "assets/kickz/design_system.webp",
          placeholder: "KickZ Design System (Typography, Colors & Components)"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Wireframe",
      subtitle: "Validating layouts and core flows before visual styling.",
      blocks: [
        {
          type: "imageSlot",
          heading: "Low-Fidelity Mobile Flow",
          desc: "Low-fidelity wireframes validated every page layout and core feature, covering the Catalog, Product Detail, Cart, and Checkout screens.",
          img: "assets/kickz/lofi.webp",
          placeholder: "KickZ Low-Fidelity Wireframes (Catalog, Detail, Cart & Checkout)"
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype",
      subtitle: "High-fidelity screens and interactive mobile mockup.",
      blocks: [
        {
          type: "imageSlot",
          heading: "High-Fidelity UI & Mobile Screens",
          desc: "High-fidelity screens apply KickZ's bold red-and-white visual identity across the mobile shopping prototype, connecting discovery, size selection, and checkout.",
          img: "assets/kickz/hifi.webp",
          placeholder: "KickZ High-Fidelity Mobile UI Screens"
        },
        {
          type: "imageSlot",
          heading: "App Mockup Preview",
          desc: "A preview of the KickZ home screen inside a mobile device mockup.",
          img: "assets/kickz/mockup.webp",
          placeholder: "KickZ mobile home screen in a phone mockup"
        }
      ]
    },
    {
      step: "STAGE 07",
      title: "Result",
      subtitle: "How the final design resolves core shopping friction.",
      blocks: [
        {
          type: "research",
          heading: "Project Outcomes",
          intro:
            "This project turned common online shoe-shopping pain points into a structured mobile app design connecting discovery, size selection, and checkout in one clear flow.",
          findings: [
            {
              title: "More focused product discovery",
              desc: "The catalog structure and filters help shoppers narrow options by style, size, and budget."
            },
            {
              title: "Clearer size and availability info",
              desc: "Product screens make it easy to verify size options and stock status before adding items to the cart."
            },
            {
              title: "More transparent checkout",
              desc: "Cart and checkout flows show order details and total costs upfront as shoppers proceed to payment."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Mobile Prototype",
    desc: "Try the KickZ catalog, size selector, and checkout flow directly in Figma.",
    figmaUrl: "https://www.figma.com/proto/6WkXTSqi0aSZtteUObu2AB/KickZ-E-Commerce-App-UI?node-id=282-784&viewport=340%2C2787%2C0.55&t=nv7RvhtWyHRtcNXk-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=87%3A4449&show-proto-sidebar=1&page-id=0%3A1",
    buttonLabel: "Open Prototype in Figma"
  }
};
