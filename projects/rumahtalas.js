export const rumahtalas = {
  id: "rumahtalas",
  title: "Rumah Talas Bogor Website Design",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  // Rumah Talas Bogor theme (Dark Green & Moss)
  accentColor: "#1E432F",
  secondaryColor: "#4B6959",
  surfaceColor: "#F0EBC3", // Cream

  summary: "A responsive e-commerce website design for Rumah Talas Bogor, a souvenir brand known for taro brownies. The project aims to improve online shopping, strengthen brand identity and provide clear product education on desktop and mobile.",
  tags: ["UI/UX Design", "Website Design", "Wireframing", "Design System", "Prototyping"],
  image: "assets/rumahtalas/rumahtalas.webp",
  previewLabel: "Rumah Talas Bogor online store preview",
  link: "project-detail.html?id=rumahtalas",

  aboutProject: "This e-commerce website was created by a two-person UI/UX team during my internship at Kreavoks, a digital agency. It was designed for Rumah Talas Bogor, a local souvenir brand known for its taro brownies.",

  details: {
    category: "UI/UX Design, Web Design, Responsive Design",
    industry: "Food & Beverage, Local Souvenirs",
    duration: "2 months",
    role: "UX Researcher, UI Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: ["UX Research", "Information Architecture", "User Flow", "Design System", "Wireframe", "UI Design", "Prototype"],

  challengeGoal: {
    leftBadge: "Problem",
    leftHeading: "Bringing products, brand identity and taro information into one experience",
    challenge: "Rumah Talas Bogor offers a range of taro treats, including brownies and sponge cakes. The challenge was to present the products clearly, communicate the brand identity and teach visitors about taro while encouraging them to buy.",
    rightBadge: "Solution",
    rightBackground: "#F0EBC3",
    rightTextColor: "#1E442F",
    rightHeading: "A website that showcases the products and tells the taro story",
    goalText: "A website that displays products clearly, strengthens the brand identity and informs customers about taro-based products through an engaging browsing and ordering experience."
  },

  designFlow: {
    title: "Design Process",
    desc: "The process started with research and problem definition, then moved to Information Architecture and User Flows for exploring products, getting to know the brand and ordering. This was developed through a Design System, wireframes and responsive high-fidelity prototypes for desktop and mobile."
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Research",
      blocks: [
        {
          type: "research",
          heading: "Key Findings",
          intro: "To understand how customers find, compare and decide on local food souvenirs, I ran user interviews and a competitor analysis to learn what information they look for before ordering:",
          findings: [
            { title: "Products need to be shown more clearly", desc: "Customers want to see product types, flavours and prices at a glance before deciding to order." },
            { title: "The brand story is hard to find", desc: "Visitors struggle to understand Rumah Talas Bogor's local identity and focus on taro from a product list alone." },
            { title: "Taro is not widely known", desc: "Before buying, users want to know what taro is and why its products make a good Bogor souvenir." }
          ]
        },
        { type: "imageSlot", heading: "User Persona", desc: "Rani (28, office worker and online gift buyer) wants quick mobile browsing and clear pricing. Rizki (34, a visitor to Bogor looking for souvenirs) wants an authentic local story and store locations.", img: "assets/rumahtalas/persona_rumahtalas.webp", placeholder: "Image placeholder: User personas (Rani & Rizki)" }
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
          intro: "This stage turned customer research into focused design challenges. The problem statement highlights the need to understand the taro products and the brand before buying. The HMW questions helped us decide what to show so products are easy to choose, the brand story is better known and taro is more inviting to explore.",
          statement: "Rumah Talas Bogor customers need a clear and engaging way to explore taro products, understand the brand and learn about taro in one place, so they can order with confidence.",
          hmw: [
            "How might we present taro products clearly so customers can choose and order with confidence?",
            "How might we communicate the Rumah Talas Bogor brand identity across the whole website?",
            "How might we share information about taro in a way that encourages customers to explore and buy?"
          ],
          conclusion: "These questions set three design priorities: show the taro products clearly, make the Rumah Talas Bogor story easier to recognise, and explain taro to support a confident purchase."
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Information Architecture & User Flow",
      blocks: [
        { type: "imageSlot", heading: "Information Architecture", desc: "The sitemap groups the website into four main pages: Home, Products (Catalogue, Search & Filter, Product Detail), About Us (Brand Story & Taro Information) and Contact (Store Information & Marketplace Links).", img: "assets/rumahtalas/ia_rumahtalas.webp", placeholder: "Image placeholder: Information Architecture / Sitemap" },
        { type: "imageSlot", heading: "User Flow", desc: "Two main flows were mapped: the purchase flow (Home → Browse Products → Product Detail → Click “Buy Now” → Choose Marketplace → Order Confirmed) and the brand information flow (Home → Brand Story → About Taro → Find the Nearest Store).", img: "assets/rumahtalas/user_flow_rumahtalas.webp", placeholder: "Image placeholder: Customer purchase flow & brand information flow" }
      ]
    },
    {
      step: "STAGE 04",
      title: "Design System",
      blocks: [
        { type: "imageSlot", heading: "Typography, Colour Palette & UI Components", desc: "The palette combines Rumah Talas Bogor's Dark Green (#1E442F), Moss (#4B6959) and Cream (#F0EBC3). Crimson Text serif headings give a warm local feel, paired with clean Inter body text and reusable UI components.", img: "assets/rumahtalas/design_system.webp", placeholder: "Image placeholder: Design System (typography, colour & UI components)" }
      ]
    },
    {
      step: "STAGE 05",
      title: "Wireframe",
      blocks: [
        { type: "imageSlot", heading: "Low-Fidelity Wireframes", desc: "Low-fidelity wireframes set the layout, hero hierarchy, product display and taro information section on desktop and mobile before visual styling.", img: "assets/rumahtalas/wireframe.webp", placeholder: "Image placeholder: Low-fidelity wireframes (desktop & mobile)" }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype & Outcomes",
      blocks: [
        { type: "imageSlot", heading: "High-Fidelity Prototype", desc: "The high-fidelity screens were linked into an interactive prototype so product browsing, taro information and marketplace checkout can be tested on desktop and mobile.", img: "assets/rumahtalas/hifi.webp", placeholder: "Image placeholder: High-fidelity prototype (desktop & mobile)" },
        { type: "webMockup", heading: "Website Mockup Preview", desc: "A preview of the Rumah Talas Bogor website design on desktop and mobile.", img: "assets/rumahtalas/mockup.webp", alt: "Rumah Talas Bogor website on desktop and mobile mockups" },
        {
          type: "research",
          heading: "Outcomes",
          intro: "The project produced a responsive online store design:",
          findings: [
            { title: "Responsive across devices", desc: "Consistent desktop and mobile layouts, adapted for quick ordering on phones and deeper browsing." },
            { title: "Scalable Design System", desc: "Documented typography, colour tokens and reusable components, ready for developer handoff." }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Interactive Prototype",
    desc: "Browse the responsive product catalogue, taro information pages and ordering flow in Figma.",
    figmaUrl: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=86-24599&viewport=3721%2C-3387%2C0.25&t=X14WzISQdyvp0N83-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=86%3A24599&page-id=85%3A18069",
    buttonLabel: "Open Prototype in Figma"
  }
};