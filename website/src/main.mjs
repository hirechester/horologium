import { cities, cityTime, previewInstant } from "./time.mjs";

// Progressive enhancement: screenshots, content, and download links need no JS.
const demo = document.querySelector("[data-demo]");
const slider = document.querySelector("#time-slider");
const nowButton = document.querySelector("[data-now]");
const output = document.querySelector("#preview-description");
const reference = document.querySelector("[data-reference-time]");
let base = new Date();

function updateDemo() {
  const steps = Number(slider.value);
  const instant = previewInstant(base, steps);
  const formatter = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
  reference.textContent = formatter.format(instant);
  reference.dateTime = instant.toISOString();
  output.textContent =
    steps === 0
      ? "Live time"
      : `${Math.abs(steps / 2)} ${Math.abs(steps) === 2 ? "hour" : "hours"} ${steps < 0 ? "earlier" : "later"}`;
  slider.setAttribute(
    "aria-valuetext",
    `${output.textContent}. ${formatter.format(instant)}`,
  );
  slider.style.setProperty("--progress", `${((steps + 24) / 48) * 100}%`);
  cities.forEach((city, index) => {
    const value = cityTime(instant, city.zone);
    const card = demo.querySelectorAll("[data-city]")[index];
    const time = card.querySelector("time");
    time.textContent = value.time;
    time.dateTime = instant.toISOString();
    card.querySelector("[data-date]").textContent = value.date;
    card.querySelector("[data-zone]").textContent = value.zone;
  });
}

if (demo && slider && nowButton && output && reference) {
  demo.hidden = false;
  slider.addEventListener("input", updateDemo);
  nowButton.addEventListener("click", () => {
    base = new Date();
    slider.value = "0";
    updateDemo();
  });
  updateDemo();
  setInterval(() => {
    if (Number(slider.value) === 0) {
      base = new Date();
      updateDemo();
    }
  }, 30_000);
}

// Native dialog provides focus containment, Escape, and focus restoration.
const dialog = document.querySelector("#ios-dialog");
document.querySelectorAll("[data-ios]").forEach((button) => {
  button.hidden = false;
  button.addEventListener("click", () => dialog.showModal());
});
dialog?.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    dialog.close();
});

// Dismiss the native mobile menu after choosing a section.
document.querySelectorAll(".mobile-menu a").forEach((link) =>
  link.addEventListener("click", () => {
    document.querySelector(".mobile-menu").open = false;
  }),
);

const appearance = document.querySelector("[data-appearance]");
const appearanceImage = document.querySelector("#appearance-image");
const appearanceCaption = document.querySelector("#appearance-caption");
const appearances = {
  dark: {
    src: "/assets/app-dark.png",
    alt: "Horologium in dark mode with the system blue accent.",
    caption: "Dark appearance. Right at home after hours.",
  },
  light: {
    src: "/assets/app-light.png",
    alt: "Horologium in light mode with the system blue accent.",
    caption: "Light appearance. A clear view of your day.",
  },
  custom: {
    src: "/assets/app-accent.png",
    alt: "Horologium in dark mode with a custom purple accent.",
    caption: "Your own accent. A little more you.",
  },
};
if (appearance && appearanceImage && appearanceCaption) {
  appearance.hidden = false;
  appearance.addEventListener("click", (event) => {
    const button = event.target.closest("[data-look]");
    if (!button) return;
    const look = appearances[button.dataset.look];
    appearance
      .querySelectorAll("button")
      .forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
    appearanceImage.src = look.src;
    appearanceImage.alt = look.alt;
    appearanceCaption.textContent = look.caption;
  });
}
