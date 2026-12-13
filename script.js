

let activeSlideshow = null;
const allTriggers = document.querySelectorAll('.triggerWrapper');

document.querySelectorAll('.slideshow-wrapper').forEach((wrapper) => {
  const trigger = wrapper.querySelector('.slideshowtrigger');
  const triggerWrapper = wrapper.querySelector('.triggerWrapper');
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

    // Show ALL trigger wrappers again
    allTriggers.forEach((tw) => {
      tw.style.display = 'block';
    });
    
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

    allTriggers.forEach((tw) => { // Hide ALL trigger wrappers on the page
      tw.style.display = 'none';
    });

    container.style.display = 'block';
    container.style.setProperty('--slideshow-visibility', 'flex');

    showSlides(slideIndex);
    activeSlideshow = { nextButton, prevButton, close: closeAnySlideshow };

    container.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center'
    });
  } // end function openAnySlideshow()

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
