const parts = [
  { id: "shading", name: "External shading", pin: [28, 87] },
  { id: "joint", name: "Movement joint", pin: [279, 26] },
  { id: "air-intake", name: "Air intake", pin: [29, 193] },
  { id: "fixing", name: "Panel fixing", pin: [288, 156] },
];
const notes = {
  shading: {
    inland: "Study where the screen shades the occupied area and how it affects daylight, glare and cleaning.",
    coastal: "Check wind and salt exposure at the screen and supporting connections, alongside shading and access.",
  },
  joint: {
    inland: "Trace differential movement, sand exposure and air or water continuity at adjacent panels.",
    coastal: "Check movement, drainage and how the joint dries. Check access for renewing seals.",
  },
  "air-intake": {
    inland: "Trace the intake location, dust exposure, filtration and access for cleaning.",
    coastal: "Trace salt and moisture exposure and how the louvre, filter and drainage can be maintained.",
  },
  fixing: {
    inland: "Check repeated temperature movement, substrate connection and inspection before concealment.",
    coastal: "Confirm actual corrosion exposure, compatibility of connected materials and assembly evidence.",
  },
};
const evidence = ["Site exposure and assembly detail", "Product or installed-system evidence", "Maintenance and inspection access"];
const drawing = document.querySelector(".drawing");
const key = document.querySelector(".key");
const detail = document.querySelector("#detail");
let selected, context;

function navigate(id, exposure) {
  const hash = "#" + id + "-" + exposure;
  if (location.hash !== hash) location.hash = hash;
}
for (const [i, part] of parts.entries()) {
  for (const [parent, isPin] of [[drawing, true], [key, false]]) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.select = part.id;
    button.setAttribute("aria-controls", "detail");
    const number = document.createElement("span");
    number.textContent = String(i + 1);
    button.append(number);
    if (isPin) {
      button.className = "pin";
      button.setAttribute("aria-label", "Marker " + (i + 1) + ", " + part.name);
      button.style.left = part.pin[0] / 320 * 100 + "%";
      button.style.top = part.pin[1] / 224 * 100 + "%";
    } else {
      number.className = "num";
      button.append(document.createTextNode(part.name));
    }
    button.addEventListener("click", () => navigate(part.id, context));
    parent.append(button);
  }
}
for (const text of evidence) {
  const item = document.createElement("li");
  item.textContent = text;
  detail.querySelector("ul").append(item);
}
for (const button of document.querySelectorAll("[data-context]")) {
  button.addEventListener("click", () => navigate(selected.id, button.dataset.context));
}
function render() {
  const match = location.hash.match(/^#(shading|joint|air-intake|fixing)-(inland|coastal)$/);
  selected = parts.find(part => part.id === (match?.[1] || "joint"));
  context = match?.[2] || "inland";
  for (const button of document.querySelectorAll("[data-select]")) {
    button.setAttribute("aria-pressed", String(button.dataset.select === selected.id));
  }
  for (const button of document.querySelectorAll("[data-context]")) {
    button.setAttribute("aria-pressed", String(button.dataset.context === context));
  }
  for (const node of drawing.querySelectorAll("[data-part], [data-line]")) {
    node.classList.toggle("active", (node.dataset.part || node.dataset.line) === selected.id);
  }
  detail.querySelector(".context").textContent = context === "inland" ? "Inland exposure" : "Coastal exposure";
  detail.querySelector("h3").textContent = selected.name;
  detail.querySelector(".explanation").textContent = notes[selected.id][context];
  const [source, title] = {
    shading: ["envelope", "Building envelope"], joint: ["envelope", "Building envelope"],
    "air-intake": ["services", "Building services coordination"], fixing: ["materials", "Material selection"],
  }[selected.id];
  const link = detail.querySelector(".source");
  link.textContent = title;
  link.href = "../../HTML/public/reference/sources/" + source + "/index.html";
}
window.addEventListener("hashchange", render);
render();
