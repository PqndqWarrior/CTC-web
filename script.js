const typed = document.querySelector("#typed-phrase");
const phrases = typed ? JSON.parse(typed.dataset.phrases || '["build skills.","spark ideas.","grow confidence.","open doors."]') : [];
let phraseIndex = 0;
let charIndex = phrases[0]?.length || 0;
let deleting = true;

function typeLoop() {
  const phrase = phrases[phraseIndex];
  if (deleting) {
    charIndex--;
    typed.textContent = phrase.slice(0, Math.max(0, charIndex));
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typeLoop, 350);
      return;
    }
    setTimeout(typeLoop, 42);
  } else {
    charIndex++;
    typed.textContent = phrases[phraseIndex].slice(0, charIndex);
    if (charIndex >= phrases[phraseIndex].length) {
      deleting = true;
      setTimeout(typeLoop, 1750);
      return;
    }
    setTimeout(typeLoop, 72);
  }
}
if (typed) setTimeout(typeLoop, 1600);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const duration = 1200;
    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, { threshold: 0.7 });
document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

const menu = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
if (menu && links) menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});

const decaTabs = document.querySelectorAll(".deca-tab");
decaTabs.forEach((tab) => tab.addEventListener("click", () => {
  decaTabs.forEach((item) => item.classList.remove("active"));
  tab.classList.add("active");
  document.querySelector("#deca-title").textContent = tab.dataset.title;
  document.querySelector("#deca-copy").textContent = tab.dataset.copy;
}));
