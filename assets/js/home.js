
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll("#slideshow .slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const autoplayBtn = document.getElementById("autoplayBtn");

  let currentIndex = 0;
  let autoplayInterval = null;
  let isAutoplaying = true;
  const AUTOPLAY_DELAY = 5000; // 5 seconds

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  }

  function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, AUTOPLAY_DELAY);
    autoplayBtn.innerHTML = '<i class="fas fa-pause"></i>';
    isAutoplaying = true;
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
    autoplayInterval = null;
    autoplayBtn.innerHTML = '<i class="fas fa-play"></i>';
    isAutoplaying = false;
  }

  // Button events
  nextBtn.addEventListener("click", () => {
    nextSlide();
    if (isAutoplaying) restartAutoplay();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    if (isAutoplaying) restartAutoplay();
  });

  autoplayBtn.addEventListener("click", () => {
    isAutoplaying ? stopAutoplay() : startAutoplay();
  });

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Init
  showSlide(currentIndex);
  startAutoplay();
});
