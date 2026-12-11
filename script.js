let activeSlideshow = null;

document.querySelectorAll('.slideshow-wrapper').forEach((wrapper) => {
  const trigger = wrapper.querySelector('.slideshowtrigger');
  const container = wrapper.querySelector('.slideshow-container');
  const prevButton = container.querySelector('.prev');
  const nextButton = container.querySelector('.next');
  const closeButton = container.querySelector('.close-slideshow');
  const slides = container.getElementsByClassName('mySlides');
  
  const theSlideShow = document.getElementById('open_the_slideshow'); // Attach to the first photo.
  const theslideshowContainer = document.getElementById('slideshowVisible');

  let slideIndex = 1;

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
  
document.addEventListener('keydown', (event) => {
  console.log('Event Listener recorded a keydown event:', event);
  // Ignore key presses if the user is typing inside a form field
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    return;
  }
  if (event.key === 'ArrowRight') {
    nextButton?.click();
  } else if (event.key === 'ArrowLeft') {
    prevButton?.click();
  } else if (event.key === 'Escape') {
    closeBryceSlideshow();
  }
  console.log('Event Listener failed to act on keydown event:', event);
});

  // Next control
  function plusSlides(n) {
    showSlides(slideIndex += n);
  }
  
// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}


  function closeAnySlideshow() {
    slideIndex = 1;
    showSlides(slideIndex);
    container.style.setProperty('--slideshow-visibility', 'none');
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

    // Set the CSS variable on THIS container instead of :root
    container.style.setProperty('--slideshow-visibility', 'flex');
    activeSlideshow = { nextButton, prevButton, close: closeAnySlideshow };

    container.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'center'
    });
  }

  
  // Event Listeners scoped to this specific slideshow
  trigger?.addEventListener('click', openAnySlideshow);
  prevButton?.addEventListener('click', () => plusSlides(-1));
  nextButton?.addEventListener('click', () => plusSlides(1));
  closeButton?.addEventListener('click', closeAnySlideshow);



  
/*  Pure AI below...
            let activeSlideshow = null;

              document.querySelectorAll('.slideshow-wrapper').forEach((wrapper) => {
                  const trigger = wrapper.querySelector('.slideshowtrigger');
                  const container = wrapper.querySelector('.slideshow-container');
                  const prevButton = container.querySelector('.prev');
                  const nextButton = container.querySelector('.next');
                  const closeButton = container.querySelector('.close-slideshow');
                  const slides = container.getElementsByClassName('mySlides');

              let slideIndex = 1;
            
              function showSlides(n) {
                if (slides.length === 0) return;
                if (n > slides.length) slideIndex = 1;
                if (n < 1) slideIndex = slides.length;
            
                for (let i = 0; i < slides.length; i++) {
                  slides[i].style.display = 'none';
                }
                slides[slideIndex - 1].style.display = 'block';
              }
            
              function plusSlides(n) {
                showSlides(slideIndex += n);
              }

              function openSlideshow() {
                // If another slideshow is already open, close it first
                if (activeSlideshow && activeSlideshow.close !== closeSlideshow) {
                  activeSlideshow.close();
                }

                // Set the CSS variable on THIS container instead of :root
                container.style.setProperty('--slideshow-visibility', 'flex');
                activeSlideshow = { nextButton, prevButton, close: closeSlideshow };
            
                container.scrollIntoView({
                  behavior: 'smooth',
                  block: 'center',
                  inline: 'center'
                });
              }

  function closeSlideshow() {
    slideIndex = 1;
    showSlides(slideIndex);
    container.style.setProperty('--slideshow-visibility', 'none');
    if (activeSlideshow?.close === closeSlideshow) {
      activeSlideshow = null;
    }
  }

  // Event Listeners scoped to this specific slideshow
  trigger?.addEventListener('click', openSlideshow);
  prevButton?.addEventListener('click', () => plusSlides(-1));
  nextButton?.addEventListener('click', () => plusSlides(1));
  closeButton?.addEventListener('click', closeSlideshow);

  // Initialize first slide
  showSlides(slideIndex);
});

// Global keyboard listener routes keys ONLY to the currently open slideshow
document.addEventListener('keydown', (event) => {
  if (!activeSlideshow) return;
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

  if (event.key === 'ArrowRight') {
    activeSlideshow.nextButton?.click();
  } else if (event.key === 'ArrowLeft') {
    activeSlideshow.prevButton?.click();
  } else if (event.key === 'Escape') {
    activeSlideshow.close();
  }
});
*/
