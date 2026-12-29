const mobileMenu = document.querySelector(".mobile-nav");

if (mobileMenu) {
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.open = false;
    });
  });

  document.addEventListener("click", (event) => {
    if (mobileMenu.open && !mobileMenu.contains(event.target)) {
      mobileMenu.open = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.open) {
      mobileMenu.open = false;
      mobileMenu.querySelector("summary").focus();
    }
  });
}

// Evening timeline: progress rail follows scroll on desktop only.
const scheduleGrid = document.querySelector(".schedule-grid");
if (scheduleGrid) {
  const progress = document.createElement("span");
  progress.className = "schedule-progress";
  progress.setAttribute("aria-hidden", "true");
  scheduleGrid.appendChild(progress);
  const items = [...scheduleGrid.querySelectorAll("li")];
  const desktop = window.matchMedia("(min-width: 801px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  function updateSchedule() {
    frame = 0;
    if (!desktop.matches) {
      items.forEach((item) => item.classList.remove("step-active"));
      scheduleGrid.style.setProperty("--rail-filled", "0px");
      return;
    }
    const rail = scheduleGrid.getBoundingClientRect();
    const centers = items.map((item) => {
      const dot = item.getBoundingClientRect();
      return dot.top + 32 - rail.top;
    });
    const start = 28;
    const length = Math.max(0, centers[centers.length - 1] - start);
    const focus = window.innerHeight * 0.68 - rail.top;
    const filled = reducedMotion.matches ? length : Math.max(0, Math.min(length, focus - start));
    scheduleGrid.style.setProperty("--rail-filled", filled + "px");
    items.forEach((item, index) => {
      item.classList.toggle("step-active", reducedMotion.matches || centers[index] <= focus);
    });
  }
  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateSchedule);
  }
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate);
  desktop.addEventListener("change", scheduleUpdate);
  scheduleUpdate();
}
