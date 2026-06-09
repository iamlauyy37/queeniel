const root = document.documentElement;
const aura = document.querySelector(".cursor-aura");
const magneticItems = document.querySelectorAll(".magnetic");
const revealItems = document.querySelectorAll(".reveal");

let auraX = window.innerWidth / 2;
let auraY = window.innerHeight / 2;
let targetX = auraX;
let targetY = auraY;

const updatePointer = (event) => {
  targetX = event.clientX;
  targetY = event.clientY;
  root.style.setProperty("--mx", `${targetX}px`);
  root.style.setProperty("--my", `${targetY}px`);
  aura?.classList.add("is-visible");
};

const renderAura = () => {
  auraX += (targetX - auraX) * 0.18;
  auraY += (targetY - auraY) * 0.18;
  if (aura) {
    aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%)`;
  }
  requestAnimationFrame(renderAura);
};

window.addEventListener("pointermove", updatePointer, { passive: true });
window.addEventListener("pointerleave", () => aura?.classList.remove("is-visible"));
renderAura();

magneticItems.forEach((item) => {
  item.addEventListener("pointerenter", () => aura?.classList.add("is-active"));
  item.addEventListener("pointerleave", () => {
    aura?.classList.remove("is-active");
    item.style.transform = "";
  });
  item.addEventListener("pointermove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.05}px, ${y * 0.08}px)`;
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
);

revealItems.forEach((item) => observer.observe(item));

const showVisibleItems = () => {
  revealItems.forEach((item) => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      item.classList.add("is-visible");
      observer.unobserve(item);
    }
  });
};

requestAnimationFrame(showVisibleItems);
window.addEventListener("load", showVisibleItems, { once: true });
