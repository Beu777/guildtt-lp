// Mobile navbar toggle
const navbarToggle = document.getElementById("navbarToggle");
const navbarMobile = document.getElementById("navbarMobile");

if (navbarToggle && navbarMobile) {
  navbarToggle.addEventListener("click", () => {
    navbarMobile.classList.toggle("open");
  });

  navbarMobile.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navbarMobile.classList.remove("open");
    });
  });
}

// Smooth scroll for internal links (fallback for browsers without CSS smooth scroll)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 72;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  });
});

// Structure slider
const structureImages = [
  "./assets/images/structure/slider1.jpg",
  "./assets/images/structure/slider2.jpg",
  "./assets/images/structure/slider3.jpg",
  "./assets/images/structure/slider4.jpg",
];

const structureImageEl = document.getElementById("structureImage");
const prevBtn = document.getElementById("structurePrev");
const nextBtn = document.getElementById("structureNext");
const dotsContainer = document.getElementById("structureDots");

let currentIndex = 0;

function renderDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = "";
  structureImages.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "slider-dot" + (i === currentIndex ? " active" : "");
    dot.addEventListener("click", () => {
      currentIndex = i;
      updateSlider();
    });
    dotsContainer.appendChild(dot);
  });
}

function updateSlider() {
  if (!structureImageEl) return;
  structureImageEl.src = structureImages[currentIndex];
  renderDots();
}

if (structureImageEl && prevBtn && nextBtn && dotsContainer) {
  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + structureImages.length) % structureImages.length;
    updateSlider();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % structureImages.length;
    updateSlider();
  });

  // Initial render
  updateSlider();
}

// Contact form feedback
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name") || "Atleta";
    alert(`Mensagem enviada por ${name}! Em breve entraremos em contato.`);
    contactForm.reset();
  });
}

