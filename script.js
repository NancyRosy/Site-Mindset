document.addEventListener("DOMContentLoaded", () => {

  /* ================= BURGER ================= */
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      navLinks.classList.toggle("show");
      burger.classList.toggle("active");
      document.body.classList.toggle("menu-open");
});

  }
 
  /* ================= LOGO SCROLL ================= */
  const logo = document.querySelector(".logo a");

  if (logo) {
    logo.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector("#accueil")?.scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  /* ================= WHATSAPP ================= */
  const whatsappBtn = document.querySelector(".whatsapp-float");
  const contactSection = document.getElementById("contact");

  if (whatsappBtn && contactSection) {
    window.addEventListener("scroll", () => {
      const contactTop = contactSection.offsetTop;
      const scrollY = window.scrollY + window.innerHeight;

      if (scrollY >= contactTop) {
        whatsappBtn.style.opacity = "0";
        whatsappBtn.style.pointerEvents = "none";
      } else {
        whatsappBtn.style.opacity = "1";
        whatsappBtn.style.pointerEvents = "auto";
      }
    });
  }

  /* ================= SCROLL INDICATOR ================= */
  const scrollBtn = document.querySelector(".scroll-indicator");

  if (scrollBtn) {
    scrollBtn.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelector("#apropos")?.scrollIntoView({
        behavior: "smooth"
      });
    });
  }

  /* ================= CAROUSEL ================= */
  let slideIndex = 1;
  let autoSlideTimer;

  showSlide(slideIndex);
  startAutoSlide();

  const wrapper = document.querySelector(".carousel-wrapper");

  if (wrapper) {
    wrapper.addEventListener("mouseenter", () => clearInterval(autoSlideTimer));
    wrapper.addEventListener("mouseleave", () => startAutoSlide());
  }

  function changeSlide(n) {
    clearInterval(autoSlideTimer);
    showSlide(slideIndex += n);
    startAutoSlide();
  }

  function currentSlide(n) {
    clearInterval(autoSlideTimer);
    showSlide(slideIndex = n);
    startAutoSlide();
  }
  
  document.querySelector(".carousel-next").addEventListener("click", () => {
  changeSlide(1);
});

document.querySelector(".carousel-prev").addEventListener("click", () => {
  changeSlide(-1);
});

  function showSlide(n) {

    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".dot");

    if (!slides.length) return;

    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    if (slides[slideIndex - 1]) {
      slides[slideIndex - 1].classList.add("active");
    }

    if (dots[slideIndex - 1]) {
      dots[slideIndex - 1].classList.add("active");
    }
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
      slideIndex++;
      showSlide(slideIndex);
    }, 5000);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") changeSlide(-1);
    if (event.key === "ArrowRight") changeSlide(1);
  });

  /*  SCROLL ANIMATION  */
  const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

sections.forEach(section => {
  observer.observe(section);
});
});

// On récupère les éléments
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('img-full');

// On cible uniquement les images à l'intérieur de .program
const programImages = document.querySelectorAll('.program .image img');

programImages.forEach(image => {
  image.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = image.src; // On prend la source de l'image cliquée
  });
});

// Fermer quand on clique sur le fond noir
lightbox.addEventListener('click', (e) => {
  // Si on clique sur le fond (lightbox) et pas sur l'image elle-même
  if (e.target !== lightboxImg) {
    lightbox.style.display = 'none';
  }
});
