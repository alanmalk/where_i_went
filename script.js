let activeSlideshow = null;

document.addEventListener("DOMContentLoaded", () => {
  const placeholderOne   = document.getElementById("slideshow_one-placeholder");
  const placeholderTwo   = document.getElementById("slideshow_two-placeholder");
  const placeholderThree = document.getElementById("slideshow_three-placeholder");
  const placeholderFour = document.getElementById("slideshow_four-placeholder");

  // Wait for ALL external slide files to finish loading before initializing
  const loadOne = placeholderOne
    ? fetch("slideshow_one.html")
        .then((res) => res.text())
        .then((data) => {
          placeholderOne.outerHTML = data;
        })
    : Promise.resolve();

  const loadTwo = placeholderTwo
    ? fetch("slideshow_two.html")
        .then((res) => res.text())
        .then((data) => {
          placeholderTwo.outerHTML = data;
        })
    : Promise.resolve();

    const loadThree = placeholderThree
    ? fetch("slideshow_three.html")
        .then((res) => res.text())
        .then((data) => {
          placeholderThree.outerHTML = data;
        })
    : Promise.resolve();

      const loadFour = placeholderFour
    ? fetch("slideshow_four.html")
        .then((res) => res.text())
        .then((data) => {
          placeholderFour.outerHTML = data;
        })
    : Promise.resolve();

  Promise.all([loadOne, loadTwo, loadThree, loadFour])
    .then(() => {
      console.log("load one, two, three, four:::", loadOne, loadTwo, loadThree, loadFour);
      initSlideshows();
    })
    .catch((err) => console.error("Failed to load slides:", err));
});

function initSlideshows() {
  document.querySelectorAll(".slideshow-wrapper").forEach((wrapper) => {
    const trigger = wrapper.querySelector(".slideshowtrigger");
    const container = wrapper.querySelector(".slideshow-container");
    const prevButton = container.querySelector(".prev");
    const nextButton = container.querySelector(".next");
    const closeButton = container.querySelector(".close-slideshow");
    const slides = container.getElementsByClassName("mySlides");
    console.log("InitSlideshows(), wrapper is:", wrapper);
    let slideIndex = 1;

    // Automatically create and populate "1 / N" counter badges for ALL slides
    Array.from(slides).forEach((slide, index) => {
      let numberText = slide.querySelector(".numbertext");
      if (!numberText) {
        numberText = document.createElement("div");
        numberText.className = "numbertext";
        slide.prepend(numberText);
      }
      numberText.textContent = `${index + 1} / ${slides.length}`;
    });

    function showSlides(n) {
      console.log("showSlides N:", n);
      if (slides.length === 0) return;
      if (n > slides.length) slideIndex = 1;
      if (n < 1) slideIndex = slides.length;

      for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";

        // Pause and reset any video when hiding its slide
        const vid = slides[i].querySelector("video");
        if (vid) {
          vid.pause();
          vid.currentTime = 0;
        }
      }

      const activeSlide = slides[slideIndex - 1];
      activeSlide.style.display = "block";
      const activeVid = activeSlide.querySelector("video");
      if (activeVid) {
        activeVid.play().catch(() => {}); // .catch prevents errors if browser blocks unmuted autoplay
      }
    }

    function plusSlides(n) {
      showSlides((slideIndex += n));
    }

    function closeAnySlideshow() {
      slideIndex = 1;
      showSlides(slideIndex);
      container.style.display = "none";
      document.body.classList.remove("slideshow-active");

      if (activeSlideshow?.close === closeAnySlideshow) {
        activeSlideshow = null;
      }
    }

    function openAnySlideshow() {
      if (activeSlideshow && activeSlideshow.close !== closeAnySlideshow) {
        activeSlideshow.close();
      }

      document.body.classList.add("slideshow-active");
      container.style.display = "block";
      showSlides(slideIndex);
      activeSlideshow = { nextButton, prevButton, close: closeAnySlideshow };
    }

    // Event Listeners scoped to this specific slideshow
    trigger?.addEventListener("click", openAnySlideshow);
    prevButton?.addEventListener("click", () => plusSlides(-1));
    nextButton?.addEventListener("click", () => plusSlides(1));
    closeButton?.addEventListener("click", closeAnySlideshow);
  });
}

// Single global keyboard listener targeting only the active slideshow
document.addEventListener("keydown", (event) => {
  if (!activeSlideshow) return;

  if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    return;
  }

  if (event.key === "ArrowRight") {
    activeSlideshow.nextButton?.click();
  } else if (event.key === "ArrowLeft") {
    activeSlideshow.prevButton?.click();
  } else if (event.key === "Escape") {
    activeSlideshow.close();
  }
});

