// EmailJS keys (public key is safe to ship in front-end code)
const EMAILJS_SERVICE_ID = "service_3wyzj2h";
const EMAILJS_TEMPLATE_ID = "template_hs55b8";
const EMAILJS_PUBLIC_KEY = "user_hEvFFvKV8WJkG9qTY";

const scaleFactor = 1 / 20;

if (window.emailjs) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

/* ---------- Floating hero shapes follow the mouse ---------- */
function moveBackground(event) {
  const shapes = document.querySelectorAll(".shape");
  const x = event.clientX * scaleFactor;
  const y = event.clientY * scaleFactor;

  shapes.forEach((shape, i) => {
    const direction = i % 2 !== 0 ? -1 : 1;
    shape.style.transform = `translate(${x * direction}px, ${y * direction}px) rotate(${x * direction * 10}deg)`;
  });
}

/* ---------- Light / dark switch (dark is default, choice is remembered) ---------- */
function syncThemeSwitch() {
  const isLight = document.documentElement.classList.contains("light");
  const sw = document.getElementById("themeSwitch");
  if (sw) sw.setAttribute("aria-checked", String(isLight));
}

function toggleTheme() {
  const isLight = document.documentElement.classList.toggle("light");
  try {
    localStorage.setItem("theme", isLight ? "light" : "dark");
  } catch (e) {}
  syncThemeSwitch();
}
syncThemeSwitch();

/* ---------- Scrolling tech strip under the hero ---------- */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
const marqueeTech = [
  ["React", "react/react-original"],
  ["Next.js", "nextjs/nextjs-original", true],
  ["TypeScript", "typescript/typescript-original"],
  ["JavaScript", "javascript/javascript-original"],
  ["Tailwind CSS", "tailwindcss/tailwindcss-original"],
  ["Redux", "redux/redux-original"],
  ["Node.js", "nodejs/nodejs-original"],
  ["Express", "express/express-original", true],
  ["Firebase", "firebase/firebase-plain"],
  ["HTML5", "html5/html5-original"],
  ["CSS3", "css3/css3-original"],
  ["Vite", "vitejs/vitejs-original"],
  ["Git", "git/git-original"],
  ["GitHub", "github/github-original", true],
  ["VS Code", "vscode/vscode-original"],
  ["Figma", "figma/figma-original"],
  ["Vercel", "vercel/vercel-original", true],
  ["Vue.js", "vuejs/vuejs-original"],
];
const marquee = document.getElementById("marquee");
if (marquee) {
  const items = marqueeTech
    .map(
      ([name, path, mono]) =>
        `<span class="marquee__item"><img src="${DEVICON}${path}.svg" alt=""${mono ? ' class="icon--mono"' : ""}>${name}</span>`
    )
    .join("");
  // doubled so the loop is seamless
  marquee.innerHTML = items + items;
}

/* ---------- Mobile menu ---------- */
function toggleMenu(forceClose) {
  const links = document.getElementById("navLinks");
  const burger = document.querySelector(".nav__burger");
  const open = forceClose ? false : !links.classList.contains("open");
  links.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.innerHTML = open ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
}

document.querySelectorAll(".nav__link").forEach((link) =>
  link.addEventListener("click", () => toggleMenu(true))
);

/* ---------- Nav background + active link on scroll ---------- */
const nav = document.getElementById("nav");
const sections = document.querySelectorAll("main section[id]");

function onScroll() {
  nav.classList.toggle("nav--scrolled", window.scrollY > 20);

  let current = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });
  document.querySelectorAll(".nav__link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Reveal sections as they scroll into view ---------- */
const revealTargets = document.querySelectorAll(
  ".section__title, .section__sub, .about__text, .about__card, .skill-group, .timeline__item, .project, .more__card, .contact__intro, .form"
);
revealTargets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("visible"));
}

/* ---------- Contact form ---------- */
function contact(event) {
  event.preventDefault();
  const form = event.target;
  const loading = document.querySelector(".form__overlay--loading");
  const success = document.querySelector(".form__overlay--success");

  loading.classList.add("form__overlay--visible");

  emailjs
    .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
    .then(() => {
      loading.classList.remove("form__overlay--visible");
      success.classList.add("form__overlay--visible");
      form.reset();
    })
    .catch(() => {
      loading.classList.remove("form__overlay--visible");
      alert(
        "The email service is currently unavailable. Please contact me directly at joshuakaufman3827@gmail.com"
      );
    });
}

document.getElementById("year").textContent = new Date().getFullYear();
