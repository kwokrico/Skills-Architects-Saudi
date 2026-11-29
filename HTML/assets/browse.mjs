
const body = document.body;
const root = new URL(body.dataset.root, location.href);
const originKey = "saudi-atlas-origin";

function readOrigin() {
  try { return JSON.parse(sessionStorage.getItem(originKey)); }
  catch { return null; }
}

document.addEventListener("click", event => {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest("a[data-lesson-link], .topic-list a, .stage-card a");
  if (!link) return;
  try {
    sessionStorage.setItem(originKey, JSON.stringify({
      from: location.href,
      to: link.href,
      id: link.id,
    }));
  } catch {
    // Ordinary links and the browser Back button still work.
  }
});

const returnLink = document.querySelector("[data-return]");
const origin = readOrigin();
if (returnLink && origin?.to === location.href
    && typeof origin.from === "string" && origin.from.startsWith(root.href)
    && document.referrer === origin.from.split("#", 1)[0]) {
  returnLink.href = origin.from;
  returnLink.hidden = false;
}

function restoreRow() {
  const context = readOrigin();
  if (context?.from === location.href) {
    const item = document.getElementById(context.id);
    if (item && !item.closest("[hidden]")) item.focus({ preventScroll: true });
  }
}
window.addEventListener("pageshow", restoreRow);
document.addEventListener("atlas:results", restoreRow);

const coverage = document.querySelector("[data-topic-filter]");
if (coverage) {
  const items = [...document.querySelectorAll("[data-topic-coverage]")];
  const applyCoverage = () => {
    for (const item of items) {
      item.hidden = Boolean(coverage.value && item.dataset.topicCoverage !== coverage.value);
    }
    document.querySelector("[data-topic-empty]").hidden = items.some(item => !item.hidden);
  };
  const readCoverage = () => {
    coverage.value = new URL(location.href).searchParams.get("coverage") || "";
    applyCoverage();
  };
  coverage.addEventListener("change", () => {
    const url = new URL(location.href);
    if (coverage.value) url.searchParams.set("coverage", coverage.value);
    else url.searchParams.delete("coverage");
    history.replaceState(null, "", url);
    applyCoverage();
  });
  window.addEventListener("popstate", readCoverage);
  readCoverage();
}

export function initSourceInspection(scope) {
  let sources;
  scope.addEventListener("click", async event => {
    const opener = event.target.closest("a[data-source]");
    if (!opener || event.defaultPrevented || event.button !== 0
        || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const dialog = document.createElement("dialog");
    if (!dialog.showModal) return;
    event.preventDefault();
    dialog.className = "source-dialog";
    dialog.setAttribute("aria-label", "Inspect source");
    const bar = document.createElement("div");
    bar.className = "dialog-bar";
    const close = Object.assign(document.createElement("button"), {
      type: "button", textContent: "Close", className: "button secondary",
    });
    close.addEventListener("click", () => dialog.close());
    bar.append(close);
    const heading = Object.assign(document.createElement("h2"), { textContent: opener.textContent });
    const summary = Object.assign(document.createElement("p"), { textContent: "Loading source…" });
    const full = Object.assign(document.createElement("a"), {
      href: opener.href, textContent: "Open the full source page in a new tab", target: "_blank", rel: "noopener",
    });
    dialog.append(bar, heading, summary, full);
    document.body.append(dialog);
    dialog.addEventListener("close", () => {
      dialog.remove();
      opener.focus({ preventScroll: true });
    }, { once: true });
    dialog.showModal();
    close.focus();
    try {
      sources ??= fetch(new URL("data/sources.json", root)).then(response => {
        if (!response.ok) throw new Error("Source preview unavailable");
        return response.json();
      });
      const source = (await sources)[opener.dataset.source];
      summary.textContent = source.summary;
      const detail = Object.assign(document.createElement("p"), {
        textContent: [source.issuer, source.section, "reviewed " + source.reviewedOn].join(" · "),
        className: "metadata",
      });
      summary.after(detail);
    } catch {
      sources = null;
      summary.textContent = "The preview is unavailable. The full source page is linked below.";
    }
  });
}

if (["practice", "atlas-map"].includes(body.dataset.page)) initSourceInspection(document);
