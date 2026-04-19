const quickOptions = [
  {
    icon: "fa-solid fa-bell",
    label: "Notifications",
    url: "",
  },
  {
    icon: "fa-solid fa-gear",
    label: "Settings",
    url: "",
  },
  {
    icon: "fa-solid fa-moon",
    label: "Theme",
    url: "",
  },
];

const fullOptions = [
  {
    icon: "fa-solid fa-house",
    label: "Home",
    url: "",
  },
  {
    icon: "fa-solid fa-user",
    label: "Profile",
    url: "",
  },
  {
    icon: "fa-solid fa-chart-line",
    label: "Dashboard",
    url: "",
  },
  {
    icon: "fa-solid fa-heart",
    label: "Subscriptions",
    url: "",
  },
  {
    icon: "fa-solid fa-wallet",
    label: "Wallet",
    url: "",
  },
];

const menu = document.getElementById("menu");
const menuToggle = document.getElementById("menu-toggle");
const menuIcon = menuToggle.querySelector("i");
const quickOptionsContainer = document.getElementById("menu-quick-options");
const fullOptionsContainer = document.getElementById("menu-full-options");

let toggled = false;

const createMenuOption = (option, index, type) => {
  const link = document.createElement("a");
  link.href = option.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = `menu-${type}-option`;
  link.style.transitionDelay = `${50 * index}ms`;

  const icon = document.createElement("i");
  icon.className = option.icon;

  const label = document.createElement("h3");
  label.className = type === "quick" ? "tooltip" : "label";
  label.textContent = option.label;

  link.append(icon, label);
  return link;
};

const renderOptions = (options, type, container) => {
  options.forEach((option, index) => {
    container.append(createMenuOption(option, index, type));
  });
};

const updateMenuState = () => {
  menu.classList.toggle("toggled", toggled);
  menu.setAttribute("aria-hidden", String(!toggled));
  menuToggle.setAttribute("aria-expanded", String(toggled));
  menuIcon.className = toggled
    ? "fa-solid fa-xmark"
    : "fa-solid fa-bars-staggered";
};

menuToggle.addEventListener("click", () => {
  toggled = !toggled;
  updateMenuState();
});

renderOptions(quickOptions, "quick", quickOptionsContainer);
renderOptions(fullOptions, "full", fullOptionsContainer);

setTimeout(() => {
  toggled = true;
  updateMenuState();
}, 1000);
