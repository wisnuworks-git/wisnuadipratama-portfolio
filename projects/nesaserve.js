export const nesaserve = {
  id: "nesaserve",
  title: "NesaServe: Student Mobility & Campus Services App",
  categories: ["uiux", "mobile"],
  tint: "tint-blue",

  // Exclusive NesaServe theme (NesaServe Blue & Off White)
  accentColor: "#1D4ED8",
  secondaryColor: "#F5F5F5",

  summary:
    "A campus services app prototype for Universitas Negeri Surabaya students, covering ride-hailing, food delivery, daily errands, and print delivery in one practical, easy-to-use interface.",
  tags: [
    "UI/UX Design",
    "Mobile App Design",
    "Wireframing",
    "Design System",
    "Prototyping"
  ],
  image: "assets/nesaserve/nesaserve.webp",
  previewLabel: "NesaServe Student Mobility & Campus Services App cover",
  link: "project-detail.html?id=nesaserve",

  // Core `goal` context integrated here to avoid redundancy
  aboutProject:
    "NesaServe is a mobile service app prototype created for students by a five-person team in the Design Thinking and Innovation course. It unifies ride-hailing, food ordering and delivery, daily errand assistance, and print delivery inside one accessible campus platform—from early UX research through final UI design.",

  details: {
    category: "UI/UX Design, Mobile App Prototype",
    industry: "Campus Mobility & Daily Services",
    role: "UI Designer with UX Support (Team Project)",
    tools: "Figma"
  },

  services: [
    "UX Research",
    "Problem Definition",
    "Ideation",
    "Information Architecture",
    "Wireframing",
    "User Flow",
    "Design System",
    "UI Design",
    "High-Fidelity Prototyping",
    "Usability Testing Plan"
  ],

  challengeGoal: {
    leftBadge: "Problem",
    leftHeading: "Campus Needs Require More Practical, Student-Focused Services",
    challenge:
      "Existing platforms offer various daily services, but none are specifically designed around students' mobility and everyday routines within a campus environment.",
    rightBadge: "Solution & Goal",
    rightHeading: "Designing an Integrated Campus Service Platform",
    goalText:
      "NesaServe brings together ride-hailing, food ordering and delivery, daily errand assistance, and print delivery into one platform built to support students' day-to-day campus activities."
  },

  // `howIDidIt` integrated cleanly into `desc` without repeating `aboutProject`
  designFlow: {
    title: "Design Thinking Process",
    desc:
      "As my main focus was UI Design using Design Thinking, I handled wireframing, Design System development, and high-fidelity interactive prototyping in Figma while supporting UX ideation and user research. The process covered five main stages: empathizing with students' campus mobility needs, defining problems and opportunities, ideating core services with information architecture, user flows, and wireframes, building the Design System and prototype, and summarizing project outcomes.",
    steps: ["Empathize", "Define", "Ideate", "Prototype", "Result"]
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Empathize",
      subtitle: "Exploring everyday mobility and service friction on campus.",
      blocks: [
        {
          type: "research",
          heading: "Exploring Campus Challenges",
          intro:
            "The NesaServe concept began as a group project in the Design Thinking and Innovation course. During the Empathize stage, we brainstormed together to uncover common obstacles students face around campus:",
          findings: [
            {
              title: "Observation & Campus Problem Brainstorming",
              desc: "Examined students' habits and friction when handling daily needs—from moving between buildings and ordering food to getting documents printed."
            },
            {
              title: "Mapping Student Activities",
              desc: "Traced key activity hubs around campus—classrooms, canteens, print shops, and nearby boarding houses—to identify where support services are needed most."
            },
            {
              title: "Reviewing Existing Services",
              desc: "Compared ride-hailing and food delivery apps on campus coverage, booking convenience, and fare affordability for students."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "User Persona",
          desc:
            "Represents NesaServe's primary audience: an undergraduate student living in a boarding house near campus who commutes between buildings while juggling classes, meals, errands, and printing—needing one unified platform with clear pickup points, ETAs, and pricing.",
          img: "assets/nesaserve/persona_nesaserve.webp",
          placeholder: "Image placeholder: NesaServe User Persona"
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Define",
      subtitle: "Framing scattered campus needs into focused design priorities.",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          intro:
            "This stage turned mobility, food, errand, and printing challenges into a clear design focus. The problem statement highlights how campus services remain split across separate platforms, while the HMW questions guided us toward a single entry point, easy-to-track orders, and transparent merchant and pricing details.",
          statement:
            "Students need one reliable way to get around campus, order food, handle daily errands, and send documents for printing, because existing platforms target general users and split those needs into separate flows.",
          hmw: [
            "How might we help students access multiple campus services from one familiar starting point?",
            "How might we make pickup, delivery, and order status clear enough for students to plan around class schedules?",
            "How might we display pricing and merchant details transparently before students confirm an order?"
          ],
          conclusion:
            "These questions established three priorities: unify campus services on a single home screen, clarify pickup and order status to fit class schedules, and show pricing and merchant info transparently before checkout."
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Ideate",
      subtitle: "Defining the four core services, structure, user flows, and wireframes.",
      blocks: [
        {
          type: "research",
          heading: "Feature Brainstorming: Four Core Services",
          intro:
            "Brainstorming translated student pain points into four focused services. Ideas were grouped by the needs they solve and narrowed into the core flows for the prototype:",
          findings: [
            {
              title: "01 · Ride-hailing",
              desc: "Book trips between campus buildings, boarding houses, and nearby spots with route previews and live status updates."
            },
            {
              title: "02 · Food delivery",
              desc: "Browse nearby merchants by rating, estimated time, and delivery fee, then order directly inside the app."
            },
            {
              title: "03 · Daily errands",
              desc: "Request help for simple tasks like buying or picking up items, with clear descriptions, drop-off points, and cost estimates."
            },
            {
              title: "04 · Print delivery",
              desc: "Submit documents for printing and receive them at a chosen campus location."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc:
            "Groups services, search, active orders, and account details into four main areas: Home (Service shortcuts, NesaServe News, Food recommendations), Search (Find merchants & locations, Recommendations, Merchant detail), Orders (Active orders, Order status & map, Order history), and Account (Profile, Saved locations, Login & settings).",
          img: "assets/nesaserve/ia_nesaserve.webp",
          placeholder: "Image placeholder: NesaServe Information Architecture"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc:
            "Three flows cover the main journey: signing in, choosing a service and ordering, then paying and tracking the order.",
          images: [
            {
              img: "assets/nesaserve/flow_signin.webp",
              label: "1. Sign In to the App",
              desc: "Logging in before choosing a service.",
              placeholder: "Image placeholder: Sign In Flow"
            },
            {
              img: "assets/nesaserve/flow_service.webp",
              label: "2. Choose a Service and Order",
              desc: "Choose service → Set location or merchant → Confirm order, with a fallback when the location is missing.",
              placeholder: "Image placeholder: Choose Service and Order Flow"
            },
            {
              img: "assets/nesaserve/flow_payment_converted.webp",
              label: "3. Pay and Track the Order",
              desc: "Pay → Track driver or merchant progress → Order done.",
              placeholder: "Image placeholder: Pay and Track Order Flow"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Low-Fidelity Wireframes",
          desc:
            "Four connected mobile layouts mirror the final prototype flow: Home, Food List, Order Status, and Orders. They prioritize clear hierarchy, one-tap service access, upfront merchant, route, and pricing details, and order tracking before visual styling.",
          img: "assets/nesaserve/wireframe.webp",
          alt: "NesaServe low-fidelity mobile wireframes",
          placeholder: "Image placeholder: Low-Fidelity Wireframes (Home, Food List, Order Status & Orders)"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Prototype",
      subtitle: "Design System, high-fidelity screens, and mobile mockup preview.",
      blocks: [
        {
          type: "research",
          heading: "Design System",
          intro:
            "Keeps NesaServe usable and consistent across every service flow through crisp typography, a strong blue accent, and reusable mobile components:",
          findings: [
            {
              title: "Color Palette",
              desc: "Uses Blue (#1D4ED8) as the primary accent, paired with Off White (#F5F5F5) as the secondary color, White (#FFFFFF) surfaces, Gray (#C1C7D0) borders, and Dark Grey (#212121) text."
            },
            {
              title: "Typography",
              desc: "Uses Mulish in Regular, Medium, SemiBold, and Bold weights for clear section headings, scannable merchant cards, and readable service information."
            },
            {
              title: "UI Components & Elevation",
              desc: "Applies 8px rounded corners, soft blue-tinted shadows, and consistent top bars, search inputs, service shortcuts, bottom navigation, food cards, and order cards."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "High-Fidelity Mobile UI",
          desc:
            "Built as an interactive prototype in Figma combining login, service shortcuts, food discovery, and live order tracking within NesaServe's blue-and-white interface (app screens are displayed in Indonesian).",
          img: "assets/nesaserve/hifi.webp",
          alt: "NesaServe high-fidelity mobile UI screens",
          placeholder: "Image placeholder: NesaServe High-Fidelity Mobile Screens"
        },
        {
          type: "imageSlot",
          heading: "App Mockup Preview",
          desc:
            "A mobile mockup showcasing NesaServe's login screen, home service shortcuts, food browsing, and live order tracking.",
          img: "assets/nesaserve/mockup.webp",
          alt: "NesaServe student mobility and campus services app inside a mobile mockup",
          placeholder: "Image placeholder: NesaServe App Mockup Preview"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Result",
      subtitle: "Bringing campus mobility and daily services into one prototype.",
      blocks: [
        {
          type: "research",
          heading: "Project Outcomes",
          intro:
            "This project unified daily campus mobility, food ordering and delivery, errands, and printing into one mobile prototype, supported by research hypotheses and a Usability Testing plan:",
          findings: [
            {
              title: "Service discovery",
              desc: "The home screen groups ride-hailing, food, errand, and print shortcuts alongside NesaServe News and food recommendations within a single tap."
            },
            {
              title: "Order tracking",
              desc: "Dedicated map views and order cards show the route, estimated arrival time, driver details, and order progress after confirmation."
            },
            {
              title: "Visual consistency",
              desc: "The N logo, bold blue accent (#1D4ED8), Mulish typography, and off-white surfaces carry consistently across login, home, and order screens."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Mobile Prototype",
    desc: "Try NesaServe's service shortcuts, food browsing, and live order tracking flow directly in Figma.",
    figmaUrl: "https://www.figma.com/proto/vIhGFv45vCYBrLFQYBYEDl/-Remake--NesaServe-Prototype--Copy-?node-id=2734-1479&viewport=-960%2C12135%2C1.16&t=YyrK8r95Wzr6hqM2-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2734%3A1479&page-id=760%3A842",
    buttonLabel: "Open Prototype in Figma"
  }
};