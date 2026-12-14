let activeSlideshow = null;
const allTriggers = document.querySelectorAll('.triggerWrapper');
const pageHeader = document.querySelector('.page-header'); // 1. Grab the header wrapper

// This script will run before the slide images in the html file are loaded, for total counts
document.addEventListener("DOMContentLoaded", () => {
  const placeholder = document.getElementById("slideshow_two-placeholder");

  fetch("slideshow_two.html")
    .then(response => response.text())
    .then(data => {
      placeholder.outerHTML = data;
      // Now all slides exist in the DOM — run your slideshow setup/numbering here!
      initSlideshows(); 
    })
    .catch(err => console.error("Failed to load slides:", err));
});

document.querySelectorAll('.slideshow-wrapper').forEach((wrapper) => {
  const trigger = wrapper.querySelector('.slideshowtrigger');
  const container = wrapper.querySelector('.slideshow-container');
  const prevButton = container.querySelector('.prev');
  const nextButton = container.querySelector('.next');
  const closeButton = container.querySelector('.close-slideshow');
  const slides = container.getElementsByClassName('mySlides');

  let slideIndex = 1;

  // Automatically create and populate "1 / N" counter badges
  Array.from(slides).forEach((slide, index) => {
    let numberText = slide.querySelector('.numbertext');
    if (!numberText) {
      numberText = document.createElement('div');
      numberText.className = 'numbertext';
      slide.prepend(numberText);
    }
    numberText.textContent = `${index + 1} / ${slides.length}`;
  });

  function showSlides(n) {
    if (slides.length === 0) return;
    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let i = 0; i < slides.length; i++) {
      slides[i].style.display = 'none';
    }
    slides[slideIndex - 1].style.display = 'block';
    console.log('SlideIndex is now:', slideIndex);
  }

  function plusSlides(n) {
    showSlides((slideIndex += n));
  }

function closeAnySlideshow() {
    slideIndex = 1;
    showSlides(slideIndex);
    container.style.setProperty('--slideshow-visibility', 'none');
    container.style.display = 'none';

    document.documentElement.style.setProperty('--slideshow-visibility', 'none');
    document.body.classList.remove('slideshow-active'); // Restores header & triggers

    // Show ALL trigger wrappers and the page header again
    allTriggers.forEach((tw) => {
      tw.style.display = 'block';
    });
    if (pageHeader) pageHeader.style.display = 'block'; // 2. Restore header on exit
    
    if (activeSlideshow?.close === closeAnySlideshow) {
      activeSlideshow = null;
    }
    console.log('After closing the slide show, SlideIndex is now:', slideIndex);
  }

  function openAnySlideshow() {
    // If another slideshow is already open, close it first
    if (activeSlideshow && activeSlideshow.close !== closeAnySlideshow) {
      activeSlideshow.close();
    }

    document.documentElement.style.setProperty('--slideshow-visibility', 'flex');
    document.body.classList.add('slideshow-active'); // Immediately hides header & triggers

    container.style.display = 'block';
    container.style.setProperty('--slideshow-visibility', 'flex');

    allTriggers.forEach((tw) => { // Hide ALL trigger wrappers on the page
      tw.style.display = 'none';
    });
    if (pageHeader) pageHeader.style.display = 'none'; // 3. Hide header while slideshow is open

    container.style.display = 'block';
    container.style.setProperty('--slideshow-visibility', 'flex');

    showSlides(slideIndex);
    activeSlideshow = { nextButton, prevButton, close: closeAnySlideshow };
  }


 function closeAnySlideshow() {
    slideIndex = 1;
    showSlides(slideIndex);
    container.style.setProperty('--slideshow-visibility', 'none');
    container.style.display = 'none';

    document.body.classList.remove('slideshow-active'); // Restores header & triggers

    if (activeSlideshow?.close === closeAnySlideshow) {
      activeSlideshow = null;
    }
  }

  function openAnySlideshow() {
    if (activeSlideshow && activeSlideshow.close !== closeAnySlideshow) {
      activeSlideshow.close();
    }

    document.body.classList.add('slideshow-active'); // Immediately hides header & triggers

    container.style.display = 'block';
    container.style.setProperty('--slideshow-visibility', 'flex');

    showSlides(slideIndex);
    activeSlideshow = { nextButton, prevButton, close: closeAnySlideshow };
  }
  

  // Event Listeners scoped to this specific slideshow
  trigger?.addEventListener('click', openAnySlideshow);
  prevButton?.addEventListener('click', () => plusSlides(-1));
  nextButton?.addEventListener('click', () => plusSlides(1));
  closeButton?.addEventListener('click', closeAnySlideshow);
}); // end .slideshow-wrapper

// Single global keyboard listener targeting only the active slideshow
document.addEventListener('keydown', (event) => {
  if (!activeSlideshow) return;

  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    return;
  }

  if (event.key === 'ArrowRight') {
    activeSlideshow.nextButton?.click();
  } else if (event.key === 'ArrowLeft') {
    activeSlideshow.prevButton?.click();
  } else if (event.key === 'Escape') {
    activeSlideshow.close();
  } else {
  console.log('Event Listener failed to act on keydown event:', event);}
});
