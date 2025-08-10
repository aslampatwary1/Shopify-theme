function initLogoCarousel(selector) {
  const gallery = document.querySelector(selector);
  if (gallery && window.innerWidth <= 768) {
    let scrollAmount = 0;
    setInterval(() => {
      gallery.scrollBy({ left: 1, behavior: 'smooth' });
      scrollAmount += 1;
      if (scrollAmount >= gallery.scrollWidth - gallery.clientWidth) {
        gallery.scrollTo({ left: 0, behavior: 'smooth' });
        scrollAmount = 0;
      }
    }, 30);
  }
}
