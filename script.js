// Edit this array to add, remove or update portfolio projects.
const projects = [
  { number: "01", category: "WEB DEVELOPMENT", title: "Money Management System",
    description: "A web-based project concept for tracking income and expenses, organizing transactions and helping users understand their spending.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"], github: "", label: "MONEY / TRACKER" },
  { number: "02", category: "DATABASE MANAGEMENT", title: "Online Quiz System",
    description: "An academic DBMS project concept for conducting online quizzes, managing questions and recording participant responses.",
    technologies: ["Database Management", "SQL", "Web Technologies"], github: "", label: "QUIZ / PLATFORM" }
];

document.querySelector("#projects-grid").innerHTML = projects.map(p => `
  <article class="project-card reveal">
    <div class="project-art"><span>${p.label}</span></div>
    <div class="project-body">
      <div class="project-top"><span class="project-category">${p.category}</span><span class="project-number">${p.number}</span></div>
      <h3>${p.title}</h3><p>${p.description}</p>
      <div class="tech-list">${p.technologies.map(t => `<span>${t}</span>`).join("")}</div>
      ${p.github ? `<a class="project-link" href="${p.github}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>` : `<span class="coming-soon">GITHUB LINK TO BE ADDED</span>`}
    </div>
  </article>`).join("");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

const roles = ["Aspiring Full Stack Developer", "Web Development Learner", "Future Software Developer"];
let i = 0; const roleEl = document.querySelector("#typed-role"); roleEl.style.transition = "opacity .22s";
setInterval(() => { i = (i + 1) % roles.length; roleEl.style.opacity = 0; setTimeout(() => { roleEl.textContent = roles[i]; roleEl.style.opacity = 1; }, 220); }, 2600);

document.querySelector("#year").textContent = new Date().getFullYear();

// Contact form uses mailto so it works without a server. Replace the address below with your own email.
const OWNER_EMAIL = "your-email@example.com";
document.querySelector("#contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.currentTarget; if (!f.reportValidity()) return;
  const n = f.elements.name.value.trim(), m = f.elements.email.value.trim(), msg = f.elements.message.value.trim();
  document.querySelector("#form-note").textContent = "Opening your email app…";
  window.location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent("Portfolio enquiry from " + n)}&body=${encodeURIComponent(`Name: ${n}\nEmail: ${m}\n\n${msg}`)}`;
});
