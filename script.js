/* ===== Edit your projects here ===== */
const projects = [
  {
    shortTitle: "Lokality",
    title: "Lokality Website",
    meta: "PROJECT 1 · WEBSITE · UI/UX & DEV · 2025–2026",
    primaryColor: "#689F38",
    secondaryColor: "#E65100",
    coverCode: "PROJECT 1|WIREFRAMES TO RESPONSIVE BUILD",
    coverTitle: "Lokality\nWebsite",
    origin: "FREELANCE · LOKALITY",
    desc: "A company website designed and built end to end, from wireframes and a design system in Figma to a responsive site.",
    role: "UI/UX Designer & Website Developer",
    tags: ["Figma", "Design System", "HTML", "CSS", "JavaScript"],
    img: "assets/lokality/lokality.webp",
    link: "project-detail.html?id=lokality"
  },
  {
    shortTitle: "Photobooth",
    title: "Photobooth Studio",
    meta: "PROJECT 2 · BOOKING PLATFORM · UI/UX · 2025",
    primaryColor: "#E91E63",
    secondaryColor: "#0844B7",
    coverCode: "PROJECT 2|BOOKING TO ADMIN DASHBOARD",
    coverTitle: "Photobooth\nStudio",
    origin: "INTERNSHIP @ KREAVOKS",
    desc: "A 25+ page responsive booking platform covering customer reservation flows and admin management dashboards designed at Kreavoks.",
    role: "UI/UX Designer Intern",
    tags: ["Figma", "User Flow", "Design System", "Prototyping"],
    img: "assets/photobooth/photobooth.webp",
    link: "project-detail.html?id=photobooth"
  },
  {
    shortTitle: "Rumah Talas",
    title: "Rumah Talas Bogor",
    meta: "PROJECT 3 · E-COMMERCE · UI/UX · 2025",
    primaryColor: "#1E442F",
    secondaryColor: "#4B6959",
    coverCode: "PROJECT 3|BROWSE TO MARKETPLACE ORDER",
    coverTitle: "Rumah Talas\nBogor",
    origin: "INTERNSHIP @ KREAVOKS",
    desc: "A 14+ page e-commerce website designed to streamline product browsing, checkout flow, and brand storytelling.",
    role: "UI/UX Designer Intern",
    tags: ["Figma", "E-Commerce", "Wireframing", "Prototyping"],
    img: "assets/rumahtalas/rumahtalas.webp",
    link: "project-detail.html?id=rumahtalas"
  },
  {
    shortTitle: "Festix",
    title: "Festix",
    meta: "PROJECT 4 · TICKETING · UI/UX & DEV",
    primaryColor: "#B88F00",
    secondaryColor: "#1A1A1A",
    coverCode: "PROJECT 4|DISCOVERY TO TICKET BOOKING",
    coverTitle: "Festix\nTicketing",
    origin: "MSIB INDEPENDENT STUDY @ CELERATES",
    desc: "A concert and festival ticketing website combining event discovery, booking and a music community.",
    role: "UI/UX Designer & Web Developer",
    tags: ["Figma", "HTML", "CSS", "JavaScript", "Node.js"],
    img: "assets/festix/festix.png",
    link: "project-detail.html?id=festix"
  },
  {
    shortTitle: "KickZ",
    title: "KickZ Mobile App",
    meta: "PROJECT 5 · MOBILE APP · UI/UX",
    primaryColor: "#D61F1F",
    secondaryColor: "#D3D3D3",
    coverCode: "PROJECT 5|FILTER TO CLEAR CHECKOUT",
    coverTitle: "KickZ\nMobile App",
    origin: "BOOTCAMP @ MYSKILL",
    desc: "A mobile shoe marketplace designed to streamline catalog browsing, size filtering, and a clear checkout flow.",
    role: "UI/UX Designer",
    tags: ["Figma", "Mobile App", "Design System", "Prototyping"],
    img: "assets/kickz/kickz.png",
    link: "project-detail.html?id=kickz"
  },
  {
    shortTitle: "LAPOR",
    title: "LAPOR Mobile App",
    meta: "PROJECT 6 · MOBILE APP · UI/UX · 2024",
    primaryColor: "#329999",
    secondaryColor: "#FF8144",
    coverCode: "PROJECT 6|LAB REPORTING TO FOLLOW-UP",
    coverTitle: "LAPOR\nMobile App",
    origin: "ACADEMIC PROJECT · UNESA",
    desc: "An Android app for managing computer lab maintenance at FEB UNESA, streamlining issue reporting, monitoring, and follow-up.",
    role: "UI/UX Designer & Front-end Support",
    tags: ["Figma", "Android App", "Design System", "Prototyping"],
    img: "assets/lapor/lapor.png",
    link: "project-detail.html?id=lapor"
  },
    {
    shortTitle: "NesaServe",
    title: "NesaServe Mobile App",
    meta: "PROJECT 7 · MOBILE APP · UI/UX",
    primaryColor: "#1D4ED8",
    secondaryColor: "#F5F5F5",
    coverCode: "PROJECT 7|CAMPUS MOBILITY & DAILY SERVICES",
    coverTitle: "NesaServe\nMobile App",
    origin: "ACADEMIC PROJECT · UNESA",
    desc: "A campus mobility and services app prototype for UNESA students combining ride-hailing, food delivery, daily errands, and print delivery.",
    role: "UI Designer & UX Support",
    tags: ["Figma", "Mobile App", "Design System", "Prototyping"],
    img: "assets/nesaserve/nesaserve.webp",
    link: "project-detail.html?id=nesaserve"
  }
];

/* ===== Header: shadow on scroll + active link ===== */
const header = document.querySelector('.site-header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 8), { passive: true });

const links = [...document.querySelectorAll('.site-header nav a')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['about', 'background', 'projects', 'contact'].forEach((id) => spy.observe(document.getElementById(id)));

/* ===== Closed binder project carousel ===== */
const $ = (id) => document.getElementById(id);
const projectsSection = $('projects');
const projectCarousel = $('projectCarousel');
const projectSlide = $('projectSlide');
const projectCopy = document.querySelector('.project-copy');
const binderItems = [...document.querySelectorAll('.binder-item')];
const quickNavItems = [...document.querySelectorAll('.project-quick-nav [data-project-index]')];
const previewImage = $('p-img');
let current = 0;
previewImage.draggable = false;

function getSlot(index, activeIndex, total) {
  const offset = (index - activeIndex + total) % total;
  if (offset === 0) return 'active';
  if (offset === 1) return 'next';
  if (offset === total - 1) return 'prev';
  return 'hidden';
}

function renderProject(index) {
  const total = projects.length;
  current = (index + total) % total;
  const project = projects[current];

  projectsSection.style.setProperty('--project-color', project.primaryColor);
  projectsSection.style.setProperty('--project-accent', project.secondaryColor);
  projectCarousel.classList.add('is-suede-active');
  $('p-meta').textContent = project.meta;
  $('p-title').textContent = project.title;
  $('p-desc').textContent = project.desc;
  $('p-role-tools').textContent = [`Role: ${project.role}`, ...project.tags].join(' · ');
  $('p-link').href = project.link;

  previewImage.src = project.img;
  previewImage.alt = `${project.title} project preview`;

  binderItems.forEach((binder, index) => {
    const binderProject = projects[index];
    const slot = getSlot(index, current, total);
    binder.dataset.slot = slot;
    binder.setAttribute('aria-label', `Open ${binderProject.title} project`);
    binder.setAttribute('aria-pressed', String(slot === 'active'));
    binder.tabIndex = slot === 'active' ? -1 : 0;
    const suedeCode = binder.querySelector('.suede-folder__code');
    const suedeTitle = binder.querySelector('.suede-folder__title');
    const suedeOrigin = binder.querySelector('.suede-folder__origin');
    if (suedeCode && binderProject.coverCode) {
      const [label, detail] = binderProject.coverCode.split('|', 2);
      const labelElement = suedeCode.querySelector('.suede-folder__code-label');
      const detailElement = suedeCode.querySelector('.suede-folder__code-detail');
      if (labelElement && detailElement) {
        labelElement.textContent = label;
        detailElement.textContent = detail;
      }
    }
    if (suedeTitle && binderProject.coverTitle) suedeTitle.textContent = binderProject.coverTitle;
    if (suedeOrigin) suedeOrigin.textContent = binderProject.origin;
  });

  quickNavItems.forEach((button) => {
    const isActive = Number(button.dataset.projectIndex) === current;
    button.classList.toggle('is-active', isActive);
    if (isActive) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });

  $('projectPagination').textContent = `${String(current + 1).padStart(2, '0')} — ${String(total).padStart(2, '0')}`;
}

const wait = (duration) => new Promise((resolve) => setTimeout(resolve, duration));

async function showProject(index) {
  const target = (index + projects.length) % projects.length;
  if (target === current || projectCarousel.getAttribute('aria-busy') === 'true') return;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    renderProject(target);
    return;
  }

  const animations = [];
  projectCarousel.setAttribute('aria-busy', 'true');
  projectSlide.setAttribute('aria-busy', 'true');

  try {
    const copyOut = projectCopy.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(10px)' }
    ], { duration: 160, easing: 'ease-in', fill: 'both' });
    animations.push(copyOut);

    await copyOut.finished;
    animations.splice(0).forEach((animation) => animation.cancel());
    renderProject(target);

    const copyIn = projectCopy.animate([
      { opacity: 0, transform: 'translateY(10px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 300, delay: 120, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
    animations.push(copyIn);

    await Promise.all([copyIn.finished, wait(720)]);
  } finally {
    animations.splice(0).forEach((animation) => animation.cancel());
    projectSlide.removeAttribute('aria-busy');
    projectCarousel.removeAttribute('aria-busy');
  }
}

$('prev').addEventListener('click', () => showProject(current - 1));
$('next').addEventListener('click', () => showProject(current + 1));
binderItems.forEach((binder) => {
  binder.addEventListener('click', () => showProject(Number(binder.dataset.projectIndex)));
});
quickNavItems.forEach((button) => {
  button.addEventListener('click', () => showProject(Number(button.dataset.projectIndex)));
});
projectsSection.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showProject(current + 1);
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showProject(current - 1);
  }
});

let pointerStart = null;
let suppressedClickTarget = null;
let suppressedClickTimer;
projectCarousel.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  pointerStart = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    target: event.target.closest('button, a')
  };
});
projectCarousel.addEventListener('dragstart', (event) => {
  if (event.target instanceof HTMLImageElement) event.preventDefault();
});

addEventListener('pointerup', (event) => {
  if (!pointerStart || event.pointerId !== pointerStart.id) return;
  const start = pointerStart;
  pointerStart = null;
  const dx = event.clientX - start.x;
  const dy = event.clientY - start.y;
  if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.25) return;

  if (start.target) {
    suppressedClickTarget = start.target;
    clearTimeout(suppressedClickTimer);
    suppressedClickTimer = setTimeout(() => { suppressedClickTarget = null; }, 400);
  }
  showProject(current + (dx < 0 ? 1 : -1));
});

addEventListener('pointercancel', (event) => {
  if (pointerStart?.id === event.pointerId) pointerStart = null;
});

projectCarousel.addEventListener('click', (event) => {
  if (!suppressedClickTarget || event.detail === 0) return;
  const clickedTarget = event.target.closest('button, a');
  if (clickedTarget !== suppressedClickTarget) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  suppressedClickTarget = null;
  clearTimeout(suppressedClickTimer);
}, true);

renderProject(0);

/* ===== Click email = copy ===== */
const toast = $('toast');
document.querySelector('[data-copy]')?.addEventListener('click', async (e) => {
  e.preventDefault();
  try {
    await navigator.clipboard.writeText(e.currentTarget.textContent.trim());
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  } catch { location.href = e.currentTarget.href; }
});

/* ===== ID card follows the cursor slightly ===== */
(() => {
  const lanyard = $('lanyard');
  const hero = document.querySelector('.hero');
  if (!lanyard || !hero || !matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  let ready = false;
  let rect = null;
  let rafId = 0;
  let latestX = 0;
  let latestY = 0;
  const updateRect = () => { rect = hero.getBoundingClientRect(); };
  lanyard.addEventListener('animationend', () => { ready = true; });
  hero.addEventListener('pointerenter', updateRect);
  addEventListener('resize', () => { rect = null; }, { passive: true });
  addEventListener('scroll', () => { rect = null; }, { passive: true });
  hero.addEventListener('pointermove', (e) => {
    if (!ready) return;
    if (!rect) updateRect();
    latestX = (e.clientX - rect.left) / rect.width - 0.5;
    latestY = (e.clientY - rect.top) / rect.height - 0.5;
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = 0;
      lanyard.style.transform = `rotate(${latestX * 3}deg) translate(${latestX * 6}px, ${latestY * 5}px)`;
    });
  });
  hero.addEventListener('pointerleave', () => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    lanyard.style.transform = '';
  });
})();