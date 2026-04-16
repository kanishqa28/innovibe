// === HERO TOGGLE ===
function switchHeroPanel(tab, btn) {
  // pills
  document
    .querySelectorAll(".toggle-pill")
    .forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  // panels — animate out current
  const panels = document.querySelectorAll(".hero-panel");
  panels.forEach((p) => {
    if (p.classList.contains("active")) {
      p.style.opacity = "0";
      p.style.transform = "translateY(-10px)";
      setTimeout(() => {
        p.classList.remove("active");
        p.style.opacity = "";
        p.style.transform = "";
      }, 300);
    }
  });
  setTimeout(() => {
    const target = document.getElementById("panel-" + tab);
    target.classList.add("active");
    target.style.opacity = "0";
    target.style.transform = "translateY(16px)";
    requestAnimationFrame(() => {
      target.style.opacity = "1";
      target.style.transform = "translateY(0)";
    });
  }, 200);
  // also sync the services section tab
  switchSvcTabBtn(tab);
}

// === SERVICES TAB ===
function switchSvcTabBtn(tab) {
  ["it", "mkt"].forEach((t) => {
    document
      .getElementById("svcTab" + (t === "it" ? "It" : "Mkt"))
      .classList.toggle("active", t === tab);
    document
      .getElementById("svcPanel" + (t === "it" ? "It" : "Mkt"))
      .classList.toggle("active", t === tab);
  });
}

function switchSvcTab(e, tab) {
  if (e && e.preventDefault) e.preventDefault();
  switchSvcTabBtn(tab);
  setTimeout(() => {
    document
      .getElementById("services")
      .scrollIntoView({ behavior: "smooth" });
  }, 50);
}

// === THEME TOGGLE ===
function toggleTheme() {
  const body = document.body;
  const isDarkMode = body.classList.contains("day-mode");
  const themeIcon = document.getElementById("themeIcon");

  if (isDarkMode) {
    body.classList.remove("day-mode");
    themeIcon.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.add("day-mode");
    themeIcon.textContent = "☀️";
    localStorage.setItem("theme", "light");
  }
}

// Initialize theme from localStorage
window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "dark";
  const body = document.body;
  const themeIcon = document.getElementById("themeIcon");

  if (savedTheme === "light") {
    body.classList.add("day-mode");
    themeIcon.textContent = "☀️";
  } else {
    body.classList.remove("day-mode");
    themeIcon.textContent = "🌙";
  }
});

// === CURSOR ===
const cursor = document.getElementById("cursor");
const ring = document.getElementById("cursorRing");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;
document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
});

function animCursor() {
  cursor.style.left = mx + "px";
  cursor.style.top = my + "px";
  rx += (mx - rx) * 0.15;
  ry += (my - ry) * 0.15;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animCursor);
}

animCursor();

// === STARS ===
const starsEl = document.getElementById("stars");
for (let i = 0; i < 120; i++) {
  const s = document.createElement("div");
  s.className = "star";
  const size = Math.random() * 2.5 + 0.5;
  s.style.cssText = `width:${size}px;height:${size}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;--dur:${2 + Math.random() * 4}s;--del:${Math.random() * 5}s;`;
  starsEl.appendChild(s);
}

// === NAVBAR SCROLL ===
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// === REVEAL ON SCROLL ===
const revEls = document.querySelectorAll(".reveal");
const obs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);
revEls.forEach((el) => obs.observe(el));

// === COUNTER ===
const counters = document.querySelectorAll(".count-num");
const cObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const target = +e.target.dataset.target;
        let cur = 0;
        const step = target / 60;
        const t = setInterval(() => {
          cur = Math.min(cur + step, target);
          e.target.textContent = Math.floor(cur);
          if (cur >= target) clearInterval(t);
        }, 20);
        cObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 },
);
counters.forEach((c) => cObs.observe(c));

// === CLIENT TABS ===
function switchTab(btn, tab) {
  document
    .querySelectorAll(".client-tab")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  document.getElementById("tab-tech").style.display =
    tab === "tech" ? "block" : "none";
  document.getElementById("tab-marketing").style.display =
    tab === "marketing" ? "block" : "none";
}

// === FORM SUBMIT ===
function handleSubmit() {
  document.getElementById("formInner").style.display = "none";
  document.getElementById("formSuccess").style.display = "block";
}

// === MOBILE NAV ===
function closeMobileNav() {
  document.getElementById("mobileNav").classList.remove("open");
}

// Close mobile nav on escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMobileNav();
});
