const slides = document.querySelectorAll(".slide");
let counter = 0;

// Slides ko side by side lagao
slides.forEach((slide, index) => {
  slide.style.left = `${index * 100}%`;
});

// Agay le jane wala function
function goNext() {
  counter++;
  if (counter >= slides.length) {
    counter = 0; // last ke baad wapis first
  }
  slideImage();
}

// Slide move karna
function slideImage() {
  slides.forEach((slide) => {
    slide.style.transform = `translateX(-${counter * 100}%)`;
  });
}

// Agar auto chalana ho (har 2s agay)
setInterval(goNext, 2000);
