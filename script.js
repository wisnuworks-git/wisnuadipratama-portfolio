/* ===== Edit your projects here ===== */
const projects = [
  {
    shortTitle: "Lokality",
    title: "Lokality Website",
    meta: "PROJECT 1 · WEBSITE · UI/UX & DEV · 2025–2026",
    binderMeta: "PROJECT 1 · WEBSITE",
    binderImg: "assets/binder-lokality.png",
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
    binderMeta: "PROJECT 2 · BOOKING",
    binderImg: "assets/binder-photobooth.png",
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
    binderMeta: "PROJECT 3 · E-COMMERCE",
    binderImg: "assets/binder-rumahtalas.png",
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
  binderMeta: "PROJECT 4 · TICKETING",
  binderImg: "assets/binder-lokality.png",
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
    binderMeta: "PROJECT 5 · MOBILE APP",
    binderImg: "assets/binder-lokality.png",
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
    binderMeta: "PROJECT 6 · MOBILE APP",
    binderImg: "assets/binder-lokality.png",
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
    binderMeta: "PROJECT 7 · MOBILE APP",
    binderImg: "assets/binder-lokality.png",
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
const projectPreview = document.querySelector('.project-preview');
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
  projectCarousel.classList.toggle('is-suede-active', current <= 6);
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
    binder.querySelector('.binder-item__label > span')?.replaceChildren(binderProject.shortTitle);
    binder.querySelector('.binder-item__label small')?.replaceChildren(binderProject.binderMeta);
    const suedeCode = binder.querySelector('.suede-folder__code');
    const suedeTitle = binder.querySelector('.suede-folder__title');
    const suedeOrigin = binder.querySelector('.suede-folder__origin');
    if (suedeCode && binderProject.coverCode) {
      const archivalFolder = binder.querySelector('.suede-folder--archival');
      if (archivalFolder) {
        const [label, detail] = binderProject.coverCode.split('|', 2);
        const labelElement = suedeCode.querySelector('.suede-folder__code-label');
        const detailElement = suedeCode.querySelector('.suede-folder__code-detail');
        if (labelElement && detailElement) {
          labelElement.textContent = label;
          detailElement.textContent = detail;
        }
      } else {
        suedeCode.textContent = binderProject.coverCode;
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
  const wasSuede = current <= 6;
  const willBeSuede = target <= 6;
  projectCarousel.setAttribute('aria-busy', 'true');
  projectSlide.setAttribute('aria-busy', 'true');

  try {
    const outAnims = [];
    if (!wasSuede) {
      const previewOut = projectPreview.animate([
        { opacity: 1, transform: 'translate(0, -50%) rotate(3.5deg) scale(1)' },
        { opacity: 0, transform: 'translate(-18px, -50%) rotate(0deg) scale(.95)' }
      ], { duration: 220, easing: 'ease-in', fill: 'both' });
      animations.push(previewOut);
      outAnims.push(previewOut.finished);
    }
    const copyOut = projectCopy.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(10px)' }
    ], { duration: 160, easing: 'ease-in', fill: 'both' });
    animations.push(copyOut);
    outAnims.push(copyOut.finished);

    await Promise.all(outAnims);
    animations.splice(0).forEach((animation) => animation.cancel());
    renderProject(target);

    const copyIn = projectCopy.animate([
      { opacity: 0, transform: 'translateY(10px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], { duration: 300, delay: 120, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
    animations.push(copyIn);

    const inAnims = [copyIn.finished, wait(720)];
    if (!willBeSuede) {
      const previewIn = wait(140).then(() => {
        const animation = projectPreview.animate([
          { opacity: 0, transform: 'translate(-18px, -50%) rotate(0deg) scale(.95)' },
          { opacity: 1, transform: 'translate(0, -50%) rotate(3.5deg) scale(1)' }
        ], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
        animations.push(animation);
        return animation.finished;
      });
      inAnims.push(previewIn);
    }

    await Promise.all(inAnims);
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

(() => {
  const scene = $('scene');
  if (!scene || !matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  scene.addEventListener('pointermove', (e) => {
    const r = scene.getBoundingClientRect();
    scene.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5) * 2);
    scene.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5) * 2);
  });
  scene.addEventListener('pointerleave', () => {
    scene.style.setProperty('--mx', 0);
    scene.style.setProperty('--my', 0);
  });
})();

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
  const lanyard = document.getElementById('lanyard');
  const hero = document.querySelector('.hero');
  if (!lanyard || !matchMedia('(hover:hover)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  let ready = false;
  lanyard.addEventListener('animationend', () => { ready = true; });
  hero.addEventListener('pointermove', (e) => {
    if (!ready) return;
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    lanyard.style.transform = `rotate(${x * 3}deg) translate(${x * 6}px, ${y * 5}px)`;
  });
  hero.addEventListener('pointerleave', () => { lanyard.style.transform = ''; });
})();
/* ===== Keep the project panel the same height for every project ===== */
(function () {
  const body = document.querySelector('.folder__body');
  const section = document.querySelector('.section--projects');
  if (!body || !section) return;

  function equalize() {
    const saved = current;
    body.style.minHeight = '';
    section.style.minHeight = '';
    let maxBodyHeight = 0;
    let maxSectionHeight = 0;
    projects.forEach((_, i) => {
      show(i);
      maxBodyHeight = Math.max(maxBodyHeight, body.offsetHeight);
      maxSectionHeight = Math.max(maxSectionHeight, section.offsetHeight);
    });
    show(saved);
    body.style.minHeight = maxBodyHeight + 'px';
    section.style.minHeight = maxSectionHeight + 'px';
  }

  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(equalize, 150); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(equalize);
})();