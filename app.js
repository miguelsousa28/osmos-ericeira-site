const progress = document.querySelector(".page-progress");
const cursor = document.querySelector(".cursor-orb");
const revealItems = document.querySelectorAll(".reveal");
const menuRows = document.querySelectorAll(".menu-row");
const menuImages = document.querySelectorAll(".menu-image");

const updateProgress = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progress.style.width = `${percent}%`;
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
  revealObserver.observe(item);
});

menuRows.forEach((row) => {
  row.addEventListener("mouseenter", () => {
    const selected = Number(row.dataset.menu);
    menuRows.forEach((item) => item.classList.toggle("active", item === row));
    menuImages.forEach((image, index) => image.classList.toggle("active", index === selected));
  });

  row.addEventListener("focus", () => {
    const selected = Number(row.dataset.menu);
    menuRows.forEach((item) => item.classList.toggle("active", item === row));
    menuImages.forEach((image, index) => image.classList.toggle("active", index === selected));
  });
});

if (window.matchMedia("(pointer: fine)").matches && cursor) {
  let cursorX = -40;
  let cursorY = -40;
  let targetX = -40;
  let targetY = -40;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
  });

  document.querySelectorAll("a, button, .magnetic").forEach((element) => {
    element.addEventListener("mouseenter", () => cursor.classList.add("is-hot"));
    element.addEventListener("mouseleave", () => cursor.classList.remove("is-hot"));
  });

  const renderCursor = () => {
    cursorX += (targetX - cursorX) * 0.18;
    cursorY += (targetY - cursorY) * 0.18;
    cursor.style.transform = `translate3d(${cursorX - cursor.offsetWidth / 2}px, ${cursorY - cursor.offsetHeight / 2}px, 0)`;
    requestAnimationFrame(renderCursor);
  };

  renderCursor();
}

document.querySelectorAll(".magnetic").forEach((element) => {
  element.addEventListener("pointermove", (event) => {
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.08}px, ${y * 0.16}px)`;
  });

  element.addEventListener("pointerleave", () => {
    element.style.transform = "";
  });
});

updateProgress();
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
