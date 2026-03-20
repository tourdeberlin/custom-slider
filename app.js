const sliderTrack = document.querySelector("#slider-track");
const nextBtn = document.querySelector("#next-btn");
const prevBtn = document.querySelector("#prev-btn");
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];

let currentIndex = 0;
const totalSlides = slides.length;

function updateSilder() {
  slides.forEach((slide, index) => {
    if (index === currentIndex) {
      slide.classList.add("active");
    } else {
      slide.classList.remove("active");
    }
  });

  dots.forEach((dot, index) => {
    if (index === currentIndex) {
      dot.classList.add("active");
    } else {
      dot.classList.remove("active");
    }
  });
}

function toNextSlide() {
  if (currentIndex < totalSlides - 2) {
    currentIndex++;
    updateSilder();
    
    sliderTrack.scrollBy({ left: 144, behavior: "smooth" });
  }
}

function toPrevSlide() {
  if (currentIndex > 0) {
    currentIndex--;
    updateSilder();

    sliderTrack.scrollBy({ left: -144, behavior: "smooth" });
  }
}

nextBtn.addEventListener("click", toNextSlide);
prevBtn.addEventListener("click", toPrevSlide);
