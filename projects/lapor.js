export const lapor = {
  id: "lapor",
  title: "LAPOR App Design (Lab Monitoring & Issue Reporting)",
  categories: ["uiux", "mobile"],
  tint: "tint-blue",

  // Exclusive LAPOR theme (Calm Teal & Warm Coral Orange)
  accentColor: "#329999",
  secondaryColor: "#FF8144",

  summary:
    "An Android app for managing computer lab maintenance at the Faculty of Economics and Business, Universitas Negeri Surabaya. It streamlines issue reporting, monitoring, and follow-up.",
  tags: ["UI/UX Design", "Mobile App Design", "Design System", "Prototyping"],
  image: "assets/lapor/lapor.webp",
  previewLabel: "LAPOR app cover",
  link: "project-detail.html?id=lapor",

  aboutProject:
    "LAPOR (Lab Pemantauan & Operasi Rekam) is a mobile app created for the Mobile Application Programming course (2024) to help students, lab staff, and administrators report, monitor, and follow up on computer lab equipment issues in one shared system. Replacing scattered manual reports with structured issue tracking, visible equipment status, and clear resolution steps, it was built in a three-person team where I worked as UI/UX Designer while supporting two developers with front-end implementation and database setup.",

  details: {
    category: "UI/UX Design, Mobile App Design (Android)",
    industry: "Higher Education & Campus Facility Management",
    duration: "3 Months (Course Project, 2024)",
    role: "UI/UX Designer & Front-end Support",
    tools: "Figma, Android Studio, Photoshop, Illustrator"
  },

  services: [
    "User Research",
    "Problem Definition",
    "Information Architecture",
    "User Flow",
    "Wireframing",
    "Design System",
    "Interactive Prototyping",
    "Front-end Support"
  ],

  // Goal integrated cleanly here to avoid redundancy with top-level `goal`
  challengeGoal: {
    challenge:
      "Students, lab staff, and administrators are all involved when issues arise in computer labs. However, reporting problems, checking equipment status, and tracking repairs lacked a single, simple digital channel.",
    goals: [
      "Let students quickly report damaged lab equipment with photos and short descriptions",
      "Provide lab staff with an organized inbox to review, confirm, and resolve reports",
      "Give administrators a clear overview of lab conditions and ongoing maintenance",
      "Deliver an intuitive, high-contrast Android interface ready for implementation"
    ]
  },

  // `howIDidIt` integrated into `desc` to match the portfolio pattern without repetition
  designFlow: {
    title: "Design Process",
    desc:
      "As part of this collaborative Mobile Application Programming (2024) project, I translated the needs of students, lab staff, and administrators into flowcharts, wireframes, a Design System, and an interactive prototype in Figma before Android development. The process covered eight stages: research, definition, information architecture and user flow, wireframing, Design System, prototyping, Android implementation, and project outcomes.",
    steps: [
      "Research",
      "Define",
      "Information Architecture & User Flow",
      "Wireframe",
      "Design System",
      "Prototype",
      "Android Implementation",
      "Result"
    ]
  },

  // 8 separate stages following the design process flow
  phases: [
    {
      step: "STAGE 01",
      title: "Research",
      subtitle: "Understanding reporting and monitoring needs across three campus roles.",
      blocks: [
        {
          type: "research",
          heading: "Exploration & User Perspectives",
          intro:
            "To understand how students, lab staff, and administrators report and track lab issues, I examined communication bottlenecks when devices broke down. This exploration combined user interviews, a review of existing manual workflows, and direct observation in the labs:",
          findings: [
            {
              title: "Reporting students",
              desc: "Need a quick, easy-to-find way to report broken computers or peripherals with a short description and photo, plus confirmation that the report was received."
            },
            {
              title: "Lab staff",
              desc: "Need an organized inbox showing lab location, report time, and photos for context so repairs can be verified and marked as handled."
            },
            {
              title: "Administrators",
              desc: "Need a centralized summary across computer labs to monitor device conditions and see which equipment is currently under maintenance."
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Define",
      subtitle: "Turning multi-role pain points into shared design priorities.",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          intro:
            "This stage translated the needs of students, lab staff, and administrators into shared design challenges. The problem statement highlights the friction of reporting and following up on equipment issues across scattered manual channels. The HMW questions defined the support each role needed, from the report form and staff inbox to equipment and maintenance tracking.",
          statement:
            "Students, lab staff, and administrators need one clear way to report computer lab issues, check equipment status, and follow every report through to resolution without relying on scattered manual channels.",
          hmw: [
            "How might we help students submit a complete lab issue report in just a few taps?",
            "How might we provide lab staff with an organized inbox and clear confirmation and resolution actions?",
            "How might we display lab equipment conditions and maintenance lists transparently for everyone involved?"
          ],
          conclusion:
            "These questions set three priorities for the app: make submitting issue reports effortless, give staff clear tools to review and resolve reports, and help administrators monitor equipment and maintenance across labs."
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Information Architecture & User Flow",
      subtitle: "Structuring app areas and the core user journeys.",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "Organized into four main areas: Home (Report an issue, Search labs, Account actions), Labs (Lab list, Equipment per lab, Maintenance list), Reports (Inbox, Report detail, Confirm or delete), and Equipment (Condition status, Edit or delete).",
          img: "assets/lapor/ia_lapor.webp",
          placeholder: "Image placeholder: LAPOR Information Architecture"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Three flows cover signing in, reporting and resolving a problem, and managing labs and equipment.",
          images: [
            {
              img: "assets/lapor/userflow_authentication_lapor.webp",
              label: "1. Authentication",
              desc: "Signing in before using the app.",
              placeholder: "Image placeholder: Authentication Flow"
            },
            {
              img: "assets/lapor/userflow_maintain_lapor.webp",
              label: "2. Reporting a Problem",
              desc: "Report issue → Fill form with lab, issue & photo → Submit → Staff reviews inbox → Confirm or delete.",
              placeholder: "Image placeholder: Reporting a Problem Flow"
            },
            {
              img: "assets/lapor/userflow_reporting_lapor.webp",
              label: "3. Manage Labs and Equipment",
              desc: "Browse labs → View equipment per lab → Check condition and maintenance list → Edit or delete equipment.",
              placeholder: "Image placeholder: Manage Labs and Equipment Flow"
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Wireframe",
      subtitle: "Validating mobile layouts before visual styling.",
      blocks: [
        {
          type: "imageSlot",
          heading: "Low-Fidelity Mobile Wireframes",
          desc: "Connects the Home, Report Form, Inbox, and Report Detail screens. The layout focuses on quick access when creating a report, compact and scannable inbox items, and clear confirm and delete actions on every report.",
          img: "assets/lapor/lofi.webp",
          placeholder: "Image placeholder: Low-Fidelity Wireframes (Home, Report Form, Inbox, Detail)"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Design System",
      subtitle: "Typography, color palette, and reusable Android components.",
      blocks: [
        {
          type: "imageSlot",
          heading: "Typography, Color Palette & UI Components",
          desc: "Pairs Neue Plak Wide display headings with clean Poppins UI text. The palette uses Teal (#329999), Warm Orange (#FAA839), Coral (#FF8144), Off White (#F5F5F5), and Ink (#232323), along with reusable action buttons, form inputs, and lab tiles.",
          img: "assets/lapor/design_system.webp",
          placeholder: "Image placeholder: LAPOR Design System (Typography, Colors & Components)"
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype",
      subtitle: "High-fidelity screens and interactive Figma prototype.",
      blocks: [
        {
          type: "imageSlot",
          heading: "High-Fidelity UI & Prototype",
          desc: "High-fidelity screens in the interactive Figma prototype bring together practical issue reporting, inbox follow-up, and lab equipment monitoring.",
          img: "assets/lapor/hifi.webp",
          placeholder: "Image placeholder: LAPOR High-Fidelity Mobile Screens"
        }
      ]
    },
    {
      step: "STAGE 07",
      title: "Android Implementation",
      subtitle: "Translating the interface into a working Android app.",
      blocks: [
        {
          type: "imageSlot",
          heading: "Functional Android App",
          desc: "In the final stage, the team implemented the LAPOR user interface as a functional Android app featuring reporting, lab search, and maintenance flows.",
          img: "assets/lapor/implementation.webp",
          placeholder: "Image placeholder: LAPOR Android Implementation",
          alt: "LAPOR Android implementation screens inside device mockups"
        }
      ]
    },
    {
      step: "STAGE 08",
      title: "Result",
      subtitle: "How the app unifies lab reporting and maintenance.",
      blocks: [
        {
          type: "research",
          heading: "Project Outcomes",
          intro:
            "This project delivered lab reporting and maintenance inside an Android app connecting students, lab staff, and administrators in one shared system:",
          findings: [
            {
              title: "Structured issue reporting",
              desc: "Students can submit lab issue reports including location, description, and photos."
            },
            {
              title: "Clear staff follow-up",
              desc: "A dedicated inbox helps staff review reports, confirm details, and track issues through to resolution."
            },
            {
              title: "Shared maintenance visibility",
              desc: "Administrator views bring together lab conditions, equipment status, and ongoing maintenance."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Interactive Prototype",
    desc: "Try the LAPOR reporting flow, lab equipment directory, and staff inbox directly in Figma.",
    prototypes: [
      {
        label: "Open Interactive Prototype in Figma",
        url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1462-159&viewport=-2258%2C91%2C0.38&t=5vcuWnDYxweklTTW-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1462%3A150&page-id=160%3A201"
      }
    ]
  }
};