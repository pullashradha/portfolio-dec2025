// -----------------------
// AUTO IMAGE LOADER + CAROUSEL + LIGHTBOX
// -----------------------

document.addEventListener("DOMContentLoaded", async () => {

  // Detect current HTML file
  const page = window.location.pathname.split("/").pop();

  // Map pages → image folders (absolute paths)
  // Github Pages Version
  const folderMap = {
    "page1.html": "../project1_kotlinhsk_pics/",
    "page2.html": "../project2_hsk_semantics/",
    "page3.html": "../project3_dailywords_widget/"
  };

  // Local Version
  // const folderMap = {
  //   "page1.html": "/project1_kotlinhsk_pics/",
  //   "page2.html": "/project2_hsk_semantics/",
  //   "page3.html": "/project3_dailywords_widget/"
  // };

  if (!folderMap[page]) return;

  const imgFolder = folderMap[page];
  const slidesContainer = document.getElementById("slides-container");
  if (!slidesContainer) return;

  // -------- Auto-load images --------
  let index = 1;

  async function imageExists(path) {
    try {
      const response = await fetch(path); //Github Pages Version
      // const response = await fetch(path, { method: "HEAD" }); //Local Version
      return response.ok;
    } catch {
      return false;
    }
  }

  while (true) {
    const png = `${imgFolder}pic${index}.png`;
    const jpg = `${imgFolder}pic${index}.jpg`;

    let chosen = null;

    if (await imageExists(png)) chosen = png;
    else if (await imageExists(jpg)) chosen = jpg;
    else break;

    const img = document.createElement("img");
    img.src = chosen;
    img.alt = `Image ${index}`;
    if (index === 1) img.classList.add("active");
    slidesContainer.appendChild(img);

    index++;
  }

  // Get all carousel elements
  const slides = document.querySelectorAll(".slides img");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  if (!slides.length) return;

  let currentSlide = 0;

  function showSlide(i) {
    slides.forEach(img => img.classList.remove("active"));
    slides[i].classList.add("active");
  }

  function changeSlide(dir) {
    currentSlide = (currentSlide + dir + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  prevBtn?.addEventListener("click", () => changeSlide(-1));
  nextBtn?.addEventListener("click", () => changeSlide(1));


  // -------------------------
  // LIGHTBOX FUNCTIONALITY
  // -------------------------

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".close");
  const lbPrev = document.querySelector(".lightbox-prev");
  const lbNext = document.querySelector(".lightbox-next");

  // Open lightbox when clicking a slide
  slides.forEach((img, idx) => {
    img.addEventListener("click", () => {
      currentSlide = idx;
      lightboxImg.src = img.src;
      lightbox.style.display = "flex";
    });
  });

  // Close
  closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  // Lightbox navigation
  lbPrev.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    lightboxImg.src = slides[currentSlide].src;
  });

  lbNext.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    lightboxImg.src = slides[currentSlide].src;
  });

  // ESC key closes
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") lightbox.style.display = "none";
  });

  // Close when clicking on dark background (but NOT when clicking the image or arrows)
  lightbox.addEventListener("click", (e) => {
    // if user clicked directly on the background, not the image or buttons
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });

});
