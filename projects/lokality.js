export const lokality = {
  id: "lokality",
  title: "Lokality Website Redesign & Redevelopment",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  // Lokality colour theme
  accentColor: "#689F38",
  secondaryColor: "#E65100",

  summary: "A redesign and redevelopment of the website for Lokality, a company that produces and sells gluten-free noodles. The project aimed to make the website more informative about the product's strengths, while clarifying the shopping flow for retail customers and the partnership inquiry flow for prospective B2B partners.",
  tags: ["UI/UX Design", "Web Development", "SEO Optimization"],
  image: "assets/lokality/lokality.webp",
  previewLabel: "Lokality Website Redesign cover",
  link: "project-detail.html?id=lokality",
  liveUrl: "https://lokality.id",

  goal: "Improve how products and website information are presented so Lokality's gluten-free noodles are easier to understand, build a more consistent brand identity across the site, and provide clearer navigation and calls to action for retail customers and B2B partners.",
  howIDidIt: "I applied Design Thinking and SDLC Prototyping, starting with user research and requirements analysis, then moving iteratively through information architecture, wireframes and high-fidelity prototypes. I then built the responsive website with WordPress. The post-launch evaluation is summarised in the results section below.",

  aboutProject: "The lokality.id redesign serves two audiences: retail customers looking for product information and B2B partners exploring collaboration. It covers product information, company information, the purchase flow and partnership inquiries.",

  details: {
    category: "UI/UX Design, Website Development, SEO Optimization",
    industry: "Food & Beverage, Gluten-Free Products",
    duration: "8 months",
    role: "UX Researcher, UI Designer, Web Developer",
    tools: "Figma, Photoshop, Illustrator, WordPress"
  },

  services: ["UX Research", "UI Design", "Information Architecture", "User Flow", "Design System", "Wireframe", "Prototype", "Website Development", "SEO Optimization"],

  designFlow: {
    desc: "The process combines SDLC Prototyping and Design Thinking in six stages: defining Requirements, creating Quick Designs, Building the Prototype, running repeated User Evaluation and Refining the Prototype, and finally Implementing and Maintaining the website.",
    diagramImg: "assets/lokality/sdlc.webp",
    diagramLabel: "Design & development flow diagram (SDLC Prototyping × Design Thinking)"
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Research & Requirements",
      subtitle: "Design Thinking: Empathize & Define",
      blocks: [
        {
          type: "research",
          heading: "Research",
          intro: "I observed the existing website, interviewed internal stakeholders, buyers and resellers (B2B), and analysed competitors to understand what made product information and next steps hard to find. These three methods revealed three recurring problems:",
          findings: [
            { title: "Products are hard to understand", desc: "Visitors had to read long paragraphs to learn the benefits of the gluten-free noodles and how to use them." },
            { title: "The brand feels unfamiliar", desc: "The website visuals did not yet reflect Lokality's identity, and proof of credibility such as certifications was limited." },
            { title: "The next step is unclear", desc: "Buyers and partners struggled to find where to buy or how to contact the team." }
          ]
        },
        {
          type: "problemDef",
          heading: "Problem Definition",
          intro: "This stage turned research findings from retail buyers and B2B partners into clear design challenges. The problem statement captures the difficulty of understanding the products, trusting the brand information and knowing what to do next. The HMW questions helped us decide which information and paths were needed so buyers understand the products and how to buy them, while partners can easily contact the team.",
          statement: "Retail buyers and B2B partners need a clear and trustworthy way to understand Lokality's products, which are made without gluten, and to decide on their next step. The current website relies on dense text, shows little brand identity or proof of trust, and does not explain where to buy or how to contact the team.",
          hmw: [
            "How might we present product information so it is easier to understand and more engaging?",
            "How might we build brand credibility through consistent visuals and documentation?",
            "How might we provide a clear path for customers to buy and partners to contact the team?"
          ],
          conclusion: "These questions set three redesign priorities: make product information easier to understand, strengthen trust in the brand, and make the purchase and partnership paths easy to find."
        },
        {
          type: "imageSlot",
          heading: "User Persona",
          desc: "Two personas represent the target audience: Sari Wulandari (35), a health-conscious retail buyer, and Budi (35), a B2B catering business owner.",
          layout: "side-by-side",
          images: [
            { label: "Retail buyer: Sari", img: "assets/lokality/UX%20Persona%20Sari.png", placeholder: "Persona placeholder: Sari, health-conscious retail buyer" },
            { label: "B2B partner: Budi", img: "assets/lokality/UX%20Persona%20Budi.png", placeholder: "Persona placeholder: Budi, B2B catering business owner" }
          ]
        },
        {
          type: "problemsSolutions",
          heading: "Problems & Solutions",
          items: [
            { num: "01", problemTitle: "Product information is hard to understand", problemDesc: "The website relied too heavily on text to explain Lokality's gluten-free products, making the information less engaging and harder to grasp.", solutionTitle: "Present product information more engagingly", solutionDesc: "I used a clearer information hierarchy, visual content and dedicated information sections to make the products easier to understand." },
            { num: "02", problemTitle: "Weak digital brand presence", problemDesc: "The website did not consistently reflect Lokality's visual identity and lacked authentic visual assets to build credibility.", solutionTitle: "Build a stronger brand experience", solutionDesc: "I developed a consistent Design System and added company documentation, certifications, awards and a profile video to strengthen credibility." },
            { num: "03", problemTitle: "Unorganised information & navigation", problemDesc: "Information had no clear hierarchy, so users struggled to explore products, educational content and company information.", solutionTitle: "Restructure the website experience", solutionDesc: "I grouped the website into six sections: Home, About, Products, Partnership, Blog and Contact. This structure makes information easier to browse." },
            { num: "04", problemTitle: "Unclear conversion flow", problemDesc: "The purchase and partnership flows were confusing, with limited CTAs and not enough direct access to buying or communication channels.", solutionTitle: "Create a clearer action flow", solutionDesc: "I added clearer calls to action, WhatsApp integration, marketplace links and a structured partnership page." }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Information Architecture & Wireframe",
      subtitle: "Design Thinking: Ideate & Prototype",
      blocks: [
        { type: "imageSlot", heading: "Information Architecture", desc: "The sitemap groups the website into six sections: Home, About, Products, Partnership, Blog and Contact. It also provides a dedicated path for B2B partners.", img: "assets/lokality/lokality_information_architecture.webp", placeholder: "Image placeholder: Information Architecture / Sitemap" },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Four user flows map how visitors build trust, learn about Lokality's products, shop as retail customers and connect as prospective B2B partners.",
          images: [
            { label: "Credibility flow", img: "assets/lokality/Flow%201_%20Credibility.png", placeholder: "User flow placeholder: Building brand credibility" },
            { label: "Product information flow", img: "assets/lokality/Flow%202_%20Education.png", placeholder: "User flow placeholder: Exploring product information" },
            { label: "Customer shopping flow", img: "assets/lokality/Flow%203_%20Customer%20Shopping.png", placeholder: "User flow placeholder: Retail customer shopping" },
            { label: "B2B partnership flow", img: "assets/lokality/Flow%204_%20Prospective%20B2B%20Partner.png", placeholder: "User flow placeholder: B2B partnership inquiry" }
          ]
        },
        { type: "imageSlot", heading: "Low-Fidelity Wireframe", desc: "I developed the user flows into low-fidelity wireframes to validate page structure and content hierarchy before visual design.", img: "assets/lokality/lokality_wireframe.webp", placeholder: "Image placeholder: Low-fidelity wireframe" }
      ]
    },
    {
      step: "STAGE 03",
      title: "Visual Design & Prototyping",
      subtitle: "Design System & High-Fidelity UI",
      blocks: [
        { type: "imageSlot", heading: "Design System", desc: "The Design System combines Poppins and Inter typography with the natural greens and earthy tones characteristic of the Lokality brand.", img: "assets/lokality/design_system_lokality.webp", placeholder: "Image placeholder: Design System (typography, colour & components)" },
        { type: "imageSlot", heading: "High-Fidelity Prototype", desc: "The high-fidelity Figma prototype shows the responsive interface on desktop.", img: "assets/lokality/hifi_lokality.webp", placeholder: "Image placeholder: High-fidelity prototype screens" }
      ]
    },
    {
      step: "STAGE 04 & 05",
      title: "Evaluation & Refinement",
      subtitle: "Design Thinking: Test · Iterative Feedback Loop",
      compactImages: true,
      blocks: [
        { type: "textBlock", heading: "Iterative Testing & Refinement", desc: "Feedback from users and stakeholders guided refinements to visual hierarchy, product information, and the WhatsApp and marketplace calls to action before development." },
        {
          type: "research",
          heading: "Iteration 1: High-Fidelity Design Refinement",
          intro: "Based on the revision list agreed from stakeholder feedback, several visual and structural refinements were applied to the high-fidelity prototype and validated through follow-up interviews before development:",
          findings: [
            { title: "1. Global interface elements", desc: "Changed the documentation photo collage into a slider/carousel layout and updated the footer social links by replacing X with TikTok and adding LinkedIn." },
            { title: "2. Partnership", desc: "Added a dedicated section on partnership benefits to the HoReCa (Hotel, Restaurant, and Catering) page and updated the product display with Freemie dish visuals." },
            { title: "3. About Us", desc: "Added a narrative introducing Lokality and Freemie as part of the company, with the Freemie logo at the start of the story section, and changed the target segment from pregnant women to vegan consumers." }
          ]
        },
        {
          type: "imageSlot",
          heading: "Global Refinements (Iteration 1)",
          desc: "Visual updates applied to the documentation gallery and footer social links.",
          images: [
            { label: "1.1 Documentation gallery slider/carousel", desc: "Changed the static documentation photo collage into a slider/carousel layout so the gallery looks tidier and is easier to browse.", img: "assets/lokality/iterations/slider.webp", placeholder: "Image placeholder: Photo collage changed to slider/carousel" },
            { label: "1.2 Footer social icons (TikTok & LinkedIn)", desc: "Updated the footer social links by replacing the X icon with TikTok and adding LinkedIn to reflect Lokality's active platforms.", img: "assets/lokality/iterations/footer.webp", placeholder: "Image placeholder: Updated footer social list (TikTok & LinkedIn)" }
          ]
        },
        {
          type: "imageSlot",
          heading: "Partnership Refinements (Iteration 1)",
          desc: "Added a dedicated HoReCa partnership benefits section and updated product visuals with Freemie dishes.",
          images: [
            { label: "2.1 HoReCa partnership benefits section", desc: "Added a dedicated section on the HoReCa page explaining the main partnership benefits for prospective business clients.", img: "assets/lokality/iterations/horeca_benefits.webp", placeholder: "Image placeholder: HoReCa partnership benefits section added" },
            { label: "2.2 Freemie culinary product visuals", desc: "Updated the product display section with photos of dishes made with Freemie noodle products.", img: "assets/lokality/iterations/culinary_visuals.webp", placeholder: "Image placeholder: Product dishes updated with Freemie visuals" }
          ]
        },
        {
          type: "imageSlot",
          heading: "About Us Refinements (Iteration 1)",
          desc: "Updated the brand architecture narrative with the Freemie logo and redirected the target consumer segment to vegan consumers.",
          images: [
            { label: "3.1 Brand narrative & Freemie logo", desc: "Added a narrative explaining that the company has two brands, Lokality and Freemie, and placed the Freemie logo at the start of the story section.", img: "assets/lokality/iterations/brand_narratives_logo.webp", placeholder: "Image placeholder: Lokality & Freemie brand explanation added" },
            { label: "3.2 Target audience revision (vegan consumers)", desc: "Changed the target market segment from pregnant women to vegan consumers to better match the product positioning.", img: "assets/lokality/iterations/vegan.webp", placeholder: "Image placeholder: Target market changed to vegan consumers" }
          ]
        },
        {
          type: "research",
          heading: "Iteration 2: Extreme Prototype Visual Refinement",
          intro: "After black-box testing confirmed that all system functions worked properly, final visual refinements were applied to the WordPress extreme prototype before public release:",
          findings: [
            { title: "1. Home", desc: "Updated the Lokality logo in the brand introduction section and changed the Best Seller headline from left-aligned to centred." },
            { title: "2. About Us", desc: "Updated the Lokality logo in the “Our Company” section of the “Our Story” subpage to keep the visuals consistent." },
            { title: "3. Partnership", desc: "Added a product serving video link to the HoReCa page to show how the product is used in dishes." }
          ]
        },
        {
          type: "imageSlot",
          heading: "Extreme Prototype Visual Refinements (Iteration 2)",
          desc: "Final logo updates, headline alignment adjustment and HoReCa video link before launch.",
          images: [
            { label: "1.1 Brand introduction logo update on Home", desc: "Updated the Lokality logo in the home page brand introduction section to keep the visuals consistent.", img: "assets/lokality/iterations/brand_introduction_logo.webp", placeholder: "Image placeholder: Extreme prototype logo revision on Home" },
            { label: "1.2 Centred Best Seller headline", desc: "Changed the Best Seller headline on the home page from left-aligned to centred for a more balanced look.", img: "assets/lokality/iterations/centered_best_seller.webp", placeholder: "Image placeholder: Best Seller headline centred" },
            { label: "2.1 Logo update on the Our Story subpage", desc: "Updated the Lokality logo in the “Our Company” section of the “Our Story” subpage to match the latest brand assets.", img: "assets/lokality/iterations/our_story_logo_update.webp", placeholder: "Image placeholder: Logo revision on Our Story subpage" },
            { label: "3.1 HoReCa product serving video link", desc: "Added a video link showing dishes made with the product to the HoReCa page to enrich the culinary presentation.", img: "assets/lokality/iterations/serving_video.webp", placeholder: "Image placeholder: Dish video link added to HoReCa page" }
          ]
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Implementation & Post-Launch Evaluation",
      subtitle: "WordPress Development & Post-Launch Evaluation",
      blocks: [
        { type: "imageSlot", heading: "Live Website", desc: "The WordPress website has a responsive layout, bilingual support and SEO optimisation on every article.", img: "assets/lokality/live_lokality.webp", placeholder: "Image placeholder: Live website (lokality.id)" },
        {
          type: "result",
          heading: "Usability Testing Results",
          intro: "After publishing the redesigned website on WordPress, I evaluated it with 30 respondents on three aspects: product information, ease of use and brand recognition.",
          stats: [
            { value: "88%", label: "“Very Good” rating" },
            { value: "30", label: "Respondents" },
            { value: "3", label: "Aspects evaluated" }
          ],
          outcomes: [
            { num: "1", title: "Clearer product information", desc: "Visual content and structured sections make the gluten-free product range easier to understand." },
            { num: "2", title: "Easier to navigate", desc: "A reorganised sitemap and clearer CTAs help visitors find products, information and contact options faster." },
            { num: "3", title: "Stronger brand recognition", desc: "A consistent Design System, documentation and certifications build credibility with B2C and B2B audiences." }
          ]
        }
      ]
    }
  ],
  prototypeCta: {
    heading: "Explore the Desktop Prototype",
    desc: "View the interactive desktop prototype of the Lokality website.",
    figmaUrl: "https://www.figma.com/proto/Ac8PaadMbEa9BaMkdu2bku/Lokality-Web-Prototype-Design?node-id=2138-10221&viewport=-210%2C333%2C0.34&t=KpWxE7iCDv64uVdz-1&scaling=contain&content-scaling=fixed&starting-point-node-id=2138%3A10221&show-proto-sidebar=1&page-id=2138%3A10220",
    buttonLabel: "Open the Desktop Prototype in Figma ↗"
  }
};