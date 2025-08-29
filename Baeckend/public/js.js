onchange="document.getElementById('wrapper').classList.toggle('dark')"
 // Optional: remove element from DOM after animation
  setTimeout(() => {
    const flash = document.getElementById('flash-message');
    if (flash) flash.remove();
  }, 6000); // 6 seconds
