const after = location.pathname.startsWith("/after/");
const lesson = document.querySelector("[data-lesson]");
const recall = lesson?.querySelector("[data-lesson-recall]");

if (recall) {
  const title = recall.previousElementSibling.previousElementSibling;
  title.id = "quick-recall";
  title.style.scrollMarginTop = "18px";
  if (location.hash === "#quick-recall") title.scrollIntoView();
}

function observePanel(panel, decorate) {
  if (!panel) return;
  const apply = () => {
    observer.disconnect();
    decorate(panel);
    observer.observe(panel, { childList: true });
  };
  const observer = new MutationObserver(apply);
  apply();
}

function lastLessonLabel(link) {
  return link.pathname.includes("/reading-a-project-brief/")
    ? "Reopen the project brief lesson"
    : "Reopen lesson · " + link.textContent.replace(/^Resume /, "");
}

function styleResume(action) {
  if (action.textContent.includes("Fictional hotel handover")) {
    action.textContent = "Resume hotel handover practice";
  }
  action.className = "button resume-case";
}

if (after) {
  observePanel(document.querySelector("[data-resume]"), panel => {
    const active = panel.querySelector('a[href*="session="]');
    const cover = document.querySelector(".hero");
    cover.classList.toggle("returning-cover", Boolean(active));
    if (!active) {
      document.querySelector(".guide-grid").after(panel);
      panel.classList.remove("returning");
      return;
    }
    const last = panel.querySelector('a[href*="/lessons/"]');
    styleResume(active);
    panel.classList.add("returning");
    cover.before(panel);
    if (last) {
      last.textContent = lastLessonLabel(last);
      panel.append(last);
    }
  });

  observePanel(document.querySelector("[data-revision]"), panel => {
    const active = panel.querySelector('a[href*="session="]');
    const section = active?.closest("section");
    if (section?.querySelector("h2")?.textContent !== "Unfinished practice") return;
    const last = panel.querySelector(':scope > a[href*="/lessons/"]');
    section.classList.add("returning");
    section.querySelector("h2").textContent = "Continue revision";
    styleResume(active);
    if (last) {
      last.className = "";
      last.textContent = lastLessonLabel(last);
      section.append(last);
    }
  });

  if (recall) {
    observePanel(lesson.querySelector("[data-lesson-practice]"), panel => {
      const practice = panel.querySelector("a");
      if (practice) practice.className = "button lesson-practice";
    });
    const onward = lesson.querySelector(".lesson-next a");
    if (lesson.dataset.lesson === "reading-a-project-brief" && onward) onward.className = "onward";
    const jump = document.createElement("a");
    jump.href = "#quick-recall";
    jump.textContent = "Jump to quick recall";
    jump.className = "recall-jump";
    lesson.querySelector(".intro").after(jump);
  }
}
