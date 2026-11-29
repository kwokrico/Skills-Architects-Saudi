
const kinds = { lesson: "Lessons", topic: "Topics", term: "Terms", reference: "Documents and sources" };
const fields = ["q", "topic", "stage", "coverage"];

function normalize(text) {
  return text.normalize("NFKC").toLowerCase()
    .replace(/['’]/g, "")
    .replace(/\bsbc\s+(\d+)/g, "sbc$1")
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ").trim();
}

export function searchEntries(entries, { q = "", topic = "", stage = "", coverage = "" } = {}) {
  const query = normalize(q).split(" ").filter(Boolean);
  const grouped = Object.fromEntries(Object.keys(kinds).map(kind => [kind, []]));
  for (const entry of entries) {
    if (topic && !entry.topicIds.includes(topic)) continue;
    if (stage !== "" && !entry.stageIds.includes(Number(stage))) continue;
    if (coverage && entry.coverage !== coverage) continue;
    const text = normalize([entry.title, ...entry.aliases, entry.excerpt || ""].join(" "));
    if (query.every(word => text.includes(word))) {
      const group = entry.kind === "document" || entry.kind === "source" ? "reference" : entry.kind;
      grouped[group].push(entry);
    }
  }
  return grouped;
}

async function initSearch(form) {
  const result = document.querySelector("[data-search-results]");
  const count = document.querySelector("[data-search-count]");
  const root = new URL(document.body.dataset.root, location.href);
  let entries;
  try {
    const response = await fetch(new URL("search/index.json", root));
    if (!response.ok) throw new Error("Search data unavailable");
    entries = await response.json();
  } catch {
    count.textContent = "Search could not load. Browse Topics or Reference to find material.";
    return;
  }

  const read = () => Object.fromEntries(fields.map(key => [key, form.elements[key].value]));
  function render() {
    const grouped = searchEntries(entries, read());
    const found = Object.values(grouped).reduce((total, items) => total + items.length, 0);
    count.textContent = found ? (found === 1 ? "1 result" : found + " results") : "No results. Clear filters or try another term.";
    result.replaceChildren();
    for (const [kind, items] of Object.entries(grouped)) {
      if (!items.length) continue;
      const section = document.createElement("section");
      section.append(Object.assign(document.createElement("h2"), { textContent: kinds[kind] }));
      const list = document.createElement("ul");
      list.className = "search-list";
      for (const entry of items) {
        const row = document.createElement("li");
        const link = Object.assign(document.createElement("a"), {
          textContent: entry.title,
          href: new URL(entry.route, root).href,
          id: "result-" + entry.kind + "-" + entry.id,
        });
        if (kind === "lesson") link.dataset.lessonLink = "";
        row.append(link, Object.assign(document.createElement("p"), { textContent: entry.excerpt }));
        list.append(row);
      }
      section.append(list);
      result.append(section);
    }
    document.dispatchEvent(new Event("atlas:results"));
  }

  function restore() {
    const url = new URL(location.href);
    for (const field of fields) form.elements[field].value = url.searchParams.get(field) || "";
    render();
  }

  function update() {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries(read())) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, "", url);
    render();
  }

  form.addEventListener("submit", event => { event.preventDefault(); update(); });
  form.addEventListener("input", update);
  form.querySelector("[data-clear-filters]").addEventListener("click", () => {
    for (const key of fields.slice(1)) form.elements[key].value = "";
    update();
    form.elements.q.focus();
  });
  window.addEventListener("popstate", restore);
  restore();
}

if (typeof document !== "undefined") {
  const form = document.querySelector("[data-search]");
  if (form) initSearch(form);
}
