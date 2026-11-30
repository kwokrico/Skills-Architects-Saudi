
export function resolveMapSelection(map, { contextId, selectionId }) {
  const context = map.contexts.some(item => item.id === contextId) ? contextId : map.defaultContextId;
  const visible = map.selections.filter(item => item.contextIds.includes(context));
  let selected = visible.find(item => item.id === selectionId);
  if (!selected && map.defaultFeature) {
    const feature = map.selections.find(item => item.id === selectionId)?.feature || map.defaultFeature;
    selected = visible.find(item => item.feature === feature);
  }
  return {
    contextId: context,
    selectionId: selected?.id || null,
    visibleSelectionIds: visible.map(item => item.id),
  };
}

function initMap(container) {
  const map = JSON.parse(container.querySelector("[data-map-json]").textContent);
  const contextControls = [...container.querySelectorAll("[data-map-context]")];
  const controls = [...container.querySelectorAll("[data-select]")];
  const panels = [...container.querySelectorAll("[data-selection-panel]")];
  const descriptions = [...container.querySelectorAll("[data-context-description]")];
  const lanes = [...container.querySelectorAll("[data-map-lane]")];
  const drawing = container.querySelector(".facade-drawing");
  let current;

  function readUrl() {
    const url = new URL(location.href);
    return { contextId: url.searchParams.get("context"), selectionId: url.hash.slice(1) };
  }

  function render(params, { push = false, focus = false } = {}) {
    current = resolveMapSelection(map, params);
    const visible = new Set(current.visibleSelectionIds);
    for (const control of contextControls) {
      if (control.dataset.mapContext === current.contextId) control.setAttribute("aria-current", "true");
      else control.removeAttribute("aria-current");
    }
    for (const description of descriptions) {
      description.hidden = description.dataset.contextDescription !== current.contextId;
    }
    for (const control of controls) {
      const id = control.dataset.select;
      control.closest("li").hidden = !visible.has(id);
      control.href = "?context=" + current.contextId + "#" + id;
      if (id === current.selectionId) control.setAttribute("aria-current", "location");
      else control.removeAttribute("aria-current");
    }
    for (const lane of lanes) lane.hidden = !lane.querySelector("li:not([hidden])");
    for (const panel of panels) {
      panel.hidden = drawing ? panel.id !== current.selectionId : !visible.has(panel.id);
      panel.classList.toggle("is-selected", panel.id === current.selectionId);
    }
    if (drawing) {
      const feature = map.selections.find(item => item.id === current.selectionId)?.feature;
      for (const element of drawing.querySelectorAll("[data-part], [data-line]")) {
        element.classList.toggle("is-selected", (element.dataset.part || element.dataset.line) === feature);
      }
    }
    if (push) {
      const target = new URL(location.href);
      target.searchParams.set("context", current.contextId);
      target.hash = current.selectionId || "";
      if (target.href !== location.href) history.pushState(null, "", target);
    }
    if (focus && current.selectionId) {
      container.querySelector("#" + current.selectionId + " h3")?.focus();
    }
  }

  container.addEventListener("click", event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const context = event.target.closest("[data-map-context]");
    const control = event.target.closest("[data-select]");
    if (context) {
      event.preventDefault();
      render({ contextId: context.dataset.mapContext, selectionId: current.selectionId }, { push: true });
    } else if (control) {
      event.preventDefault();
      render({ contextId: current.contextId, selectionId: control.dataset.select }, { push: true, focus: !drawing });
    }
  });
  const restore = () => render(readUrl());
  window.addEventListener("popstate", restore);
  window.addEventListener("hashchange", restore);
  restore();
}

if (typeof document !== "undefined") {
  const container = document.querySelector("[data-atlas-map]");
  if (container) initMap(container);
}
