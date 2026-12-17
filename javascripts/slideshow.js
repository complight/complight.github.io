function modulo(number, mod) {
  let result = number % mod;
  if (result < 0) {
    result += mod;
  }
  return result;
}

function setUpCarousel(carousel) {
  const slidesContainer = carousel.querySelector('[data-carousel-slides-container]');
  const numSlides = slidesContainer.children.length;

  // Initialize currentSlide here so it's accessible to all functions
  let currentSlide = 0;

  function changeSlide(slideNumber) {
    carousel.style.setProperty('--current-slide', slideNumber);
  }

  function handleNext() {
    currentSlide = modulo(currentSlide + 1, numSlides);
    changeSlide(currentSlide);
  }

  function handlePrevious() {
    currentSlide = modulo(currentSlide - 1, numSlides);
    changeSlide(currentSlide);
  }

  function autoAdvance() {
    // Increment the slide index
    let newSlideIndex = (currentSlide + 1) % numSlides;
    if (newSlideIndex === 0 && currentSlide !== 0) {
      // When wrapping around to the first element, reset and start again
      changeSlide(0);
    } else {
      changeSlide(newSlideIndex);
    }
    
    currentSlide = newSlideIndex;
  }

  const buttonPrevious = carousel.querySelector('[data-carousel-button-previous]');
  const buttonNext = carousel.querySelector('[data-carousel-button-next]');

  // Set up events for buttons
  buttonPrevious.addEventListener('click', handlePrevious);
  buttonNext.addEventListener('click', handleNext);

  // Start automatic advancement every second (2000 milliseconds)
  let autoInterval = setInterval(autoAdvance, 2000);

  // Add mouseover and mouseout event listeners to the carousel
  carousel.addEventListener('mouseover', () => {
    clearInterval(autoInterval);
  });

  carousel.addEventListener('mouseout', () => {
    autoInterval = setInterval(autoAdvance, 1000);
  });

  return () => clearInterval(autoInterval);
}

const activeCarousels = new Map();

function syncCarousels() {
  for (const [carousel, stop] of activeCarousels) {
    if (!carousel.isConnected) {
      stop();
      activeCarousels.delete(carousel);
    }
  }

  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    if (!activeCarousels.has(carousel)) {
      activeCarousels.set(carousel, setUpCarousel(carousel));
    }
  });
}

// Instant navigation replaces the page container directly under <body>.
syncCarousels();
new MutationObserver(syncCarousels).observe(document.body, { childList: true });
