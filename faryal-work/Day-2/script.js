// const slide = document.querySelectorAll(".slidee")
// var counter = 0;

// slide.forEach(
//     (slidee, index) => {
//         slidee.style.left = `${index * 100}%`
//     }
// )

// const goPrev = () => {
//     counter--
//     slideeImage()
// }

// const goNext = () => {
//     counter++
//     slideeImage()
// }

// const slideeImage = () => {
//     slide.forEach(
//         (slide) => {
//             slide.style.transform = `translateX(-${counter * 100}%)`
//         }
//     )
// }





// const slides = document.querySelectorAll(".slide");
// let counter = 0;

// // place slides side-by-side
// slides.forEach((s, i) => {
//   s.style.left = `${i * 100}%`;
// });

// function goPrev() {
//   counter = (counter - 1 + slides.length) % slides.length;
//   slideImage();
// }

// function goNext() {
//   counter = (counter + 1) % slides.length;
//   slideImage();
// }

// function slideImage() {
//   slides.forEach((s) => {
//     s.style.transform = `translateX(-${counter * 100}%)`;
//   });
// }




const slides = document.querySelectorAll(".slide");
let counter = 0;

// Position slides side by side
slides.forEach((slide, index) => {
  slide.style.left = `${index * 100}%`;
});

// Show previous slide
function goPrev() {
  counter = (counter - 1 + slides.length) % slides.length;
  slideImage();
}

// Show next slide
function goNext() {
  counter = (counter + 1) % slides.length;
  slideImage();
}

// Apply slide movement
function slideImage() {
  slides.forEach((slide) => {
    slide.style.transform = `translateX(-${counter * 100}%)`;
  });
}
