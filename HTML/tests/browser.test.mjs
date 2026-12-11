
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, isAbsolute, relative, resolve } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const output = fileURLToPath(new URL("../public", import.meta.url));
const types = { ".svg": "image/svg+xml", ".html": "text/html", ".css": "text/css", ".mjs": "text/javascript", ".json": "application/json" };
const learner = { viewport: { width: 1280, height: 900 } };
const phone = { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true };
let server;
let browser;
let origin;

before(async () => {
  server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, "http://127.0.0.1").pathname);
      let path = pathname.replace(/^\/(?:atlas-preview\/)?/, "");
      if (!path || path.endsWith("/")) path += "index.html";
      const file = resolve(output, path);
      const scope = relative(output, file);
      if (scope.startsWith("..") || isAbsolute(scope)) throw new Error("Outside test fixture");
      const body = await readFile(file);
      response.writeHead(200, { "Content-Type": (types[extname(file)] || "application/octet-stream") + "; charset=utf-8" });
      response.end(body);
    } catch {
      response.writeHead(404);
      response.end();
    }
  });
  await new Promise((ready, reject) => server.listen(0, "127.0.0.1", ready).once("error", reject));
  origin = "http://127.0.0.1:" + server.address().port;
  browser = await chromium.launch({
    executablePath: process.env.CHROME_BINARY || undefined,
    headless: true,
    args: ["--disable-breakpad", "--disable-crash-reporter"],
  });
});

after(async () => {
  await browser?.close();
  if (server?.listening) await new Promise(resolveClose => server.close(resolveClose));
});

async function withPage(options, journey) {
  const context = await browser.newContext(options);
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(5_000);
    await journey(page);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
}

const main = page => page.getByRole("main");
const title = (page, name) => page.getByRole("heading", { level: 1, name, exact: true });
const nav = (page, name) => page.getByRole("navigation", { name: "Main" }).getByRole("link", { name, exact: true });
const lesson = "What Technical Design produces";
const technicalDesignBookmark = page => page.locator('[data-saved="what-technical-design-produces"]');
const mapNames = ["from-brief-to-use", "who-reviews-what", "how-the-facade-deals-with-climate", "what-evidence-supports-handover"];

test("phone resumes the same unfinished case ahead of newer lesson practice", async () => withPage(phone, async page => {
  await page.goto(origin);
  assert.equal(await page.locator("[data-resume]").isVisible(), false);
  await page.getByRole("link", { name: "Start with a project brief" }).tap();
  await nav(page, "Practise").tap();
  await page.getByRole("link", { name: "Start the hotel handover case" }).tap();
  const question = page.getByRole("heading", { name: "What should the team do before saying the hotel is ready to open?" });
  await question.waitFor();
  const caseUrl = page.url();

  await page.goto(origin + "/lessons/reading-a-project-brief/");
  await page.getByRole("link", { name: "Practise this lesson" }).tap();
  await page.getByRole("button", { name: "Reveal answer" }).waitFor();
  const newerUrl = page.url();

  for (const route of ["/", "/revision/"]) {
    await page.goto(origin + route);
    const resume = page.getByRole("link", { name: "Resume hotel handover practice" });
    await resume.waitFor();
    const bounds = await resume.boundingBox();
    assert.ok(bounds.y >= 0 && bounds.y + bounds.height <= phone.viewport.height);
    assert.ok(bounds.height >= 44);
    assert.equal(await resume.getAttribute("href"), caseUrl);
    assert.equal(await main(page).locator("a.button").first().getAttribute("href"), caseUrl);
    await page.getByRole("link", { name: "Reopen the project brief lesson" }).waitFor();
    if (route === "/revision/") assert.equal(await main(page).locator("a").filter({ hasText: "Resume Reading a project brief" }).getAttribute("href"), newerUrl);
    await resume.tap();
    await question.waitFor();
    assert.equal(page.url(), caseUrl);
  }
  await page.getByRole("button", { name: "Skip question" }).tap();
  await page.getByRole("heading", { name: "Session results" }).waitFor();
  await page.goto(origin);
  const next = page.locator("[data-resume] a.button");
  await next.waitFor();
  assert.equal(await next.getAttribute("href"), newerUrl);
}));

test("phone starts the lesson scenario from the primary action after recall", async () => withPage(phone, async page => {
  await page.goto(origin + "/lessons/reading-a-project-brief/");
  await page.getByRole("link", { name: "Jump to quick recall" }).tap();
  await page.getByText("Reveal answer", { exact: true }).tap();
  const practice = page.getByRole("link", { name: "Practise this lesson" });
  const onward = page.getByRole("link", { name: "Read what handover means" });
  const bounds = await practice.boundingBox();
  assert.ok(bounds.height >= 44 && bounds.y >= 0 && bounds.y + bounds.height <= phone.viewport.height);
  const background = link => link.evaluate(node => getComputedStyle(node).backgroundColor);
  assert.equal(await background(practice), "rgb(23, 60, 50)");
  assert.equal(await background(onward), "rgba(0, 0, 0, 0)");
  await practice.tap();
  await page.getByRole("heading", { name: /delivery path crosses the waiting queue/ }).waitFor();
  await page.getByRole("radio", { name: /Trace a delivery/ }).tap();
  await page.getByRole("button", { name: "Submit answer" }).tap();
  await page.getByRole("heading", { name: "Correct", exact: true }).waitFor();
}));

test("both routes open the same lesson and share its bookmark", async () => withPage(learner, async page => {
  await page.goto(origin);
  await nav(page, "Topics").click();
  await main(page).getByRole("link", { name: "Deliverables by Workstage", exact: true }).click();
  await main(page).getByRole("link", { name: lesson, exact: true }).click();
  await title(page, lesson).waitFor();
  const url = page.url();
  await page.getByRole("button", { name: "Bookmark lesson" }).click();
  await page.getByRole("link", { name: "Back to your list" }).click();
  await technicalDesignBookmark(page).waitFor();

  await nav(page, "Project Stages").click();
  await main(page).getByRole("link", { name: "Technical Design", exact: true }).click();
  await technicalDesignBookmark(page).waitFor();
  await main(page).getByRole("link", { name: lesson, exact: true }).click();
  assert.equal(page.url(), url);
  await page.getByRole("button", { name: "Bookmarked" }).waitFor();
}));

test("shared nested pages load their stylesheet and related reading", async () => withPage(learner, async page => {
  const base = origin + "/atlas-preview/";
  const path = "lessons/reading-a-project-brief/index.html";
  await page.goto(base + path);
  await title(page, "Reading a project brief").waitFor();
  assert.equal(await page.locator('link[rel="stylesheet"]').evaluate(link => link.href), base + "assets/site.css");
  assert.match(await page.locator("body").evaluate(body => getComputedStyle(body).backgroundColor), /^rgb\(244, 241, 231\)$/);
  assert.equal(await page.getByRole("link", { name: "Back to your list" }).isVisible(), false);
  await main(page).getByRole("link", { name: "Building Programming", exact: true }).first().click();
  assert.ok(page.url().startsWith(base + "topics/"));
}));

test("search variants, filter reset and return to the invoking result", async () => withPage(learner, async page => {
  await page.goto(origin + "/search/index.html");
  const query = page.getByRole("searchbox", { name: "Search the atlas" });
  for (const [value, result] of [
    ["SCD NOC", "Saudi Civil Defence and No Objection Certificate"],
    ["SBC601", "SBC 601"], ["SBC 601", "SBC 601"], ["Is'har", "Is’har"], ["Is’har", "Is’har"],
    ["SBC602", "SBC 602"], ["SBC 602", "SBC 602"],
  ]) {
    await query.fill(value);
    await page.locator("[data-search-results]").getByRole("link", { name: result, exact: true }).waitFor();
  }
  await query.fill("Is’har");
  await page.locator('select[name="stage"]').selectOption("0");
  await page.getByText("No results. Clear filters or try another term.").waitFor();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.locator("[data-search-results]").getByRole("link", { name: "Is’har", exact: true }).waitFor();

  await query.fill("Technical Design");
  await page.locator('select[name="stage"]').selectOption("4");
  const row = page.getByRole("link", { name: lesson, exact: true });
  await row.click();
  await page.goBack();
  await row.waitFor();
  assert.equal(await query.inputValue(), "Technical Design");
  assert.equal(await page.locator('select[name="stage"]').inputValue(), "4");
  await page.waitForFunction(() => document.activeElement.id === "result-lesson-what-technical-design-produces");
}));

test("four maps support keyboard, deep links and source inspection", async () => withPage(learner, async page => {
  for (const name of mapNames) {
    await page.goto(origin + "/atlas/" + name + "/index.html");
    const first = page.locator(".map-visual [data-select]:visible").first();
    await first.focus();
    const chosen = await first.getAttribute("data-select");
    await page.keyboard.press("Enter");
    assert.equal(new URL(page.url()).hash, "#" + chosen);
    const panel = page.locator("#" + chosen);
    await panel.waitFor();
    const opener = panel.locator("[data-source]").first();
    await opener.focus();
    await page.keyboard.press("Enter");
    await page.getByRole("dialog").getByRole("link", { name: /Open the full source page/ }).waitFor();
    await page.keyboard.press("Escape");
    await page.getByRole("dialog").waitFor({ state: "detached" });
    assert.equal(await opener.evaluate(node => node === document.activeElement), true);
    await page.reload();
    await panel.waitFor();
    assert.equal(await panel.evaluate(node => node.classList.contains("is-selected")), true);
  }

  await page.goto(origin + "/atlas/who-reviews-what/index.html?context=municipal-example#municipal-permit");
  await page.locator("#municipal-permit").waitFor();
  await page.getByRole("link", { name: "Special-authority example", exact: true }).click();
  await page.locator("#special-channel").waitFor();
  assert.equal(await page.locator("#municipal-permit").isVisible(), false);
  await page.getByRole("link", { name: "Authority unknown", exact: true }).click();
  await page.getByText("What to confirm", { exact: true }).waitFor();
  assert.equal(await page.locator("#special-channel").isVisible(), false);
  assert.equal(new URL(page.url()).hash, "");
}));

test("all four maps can be selected by touch at phone width", async () => withPage(phone, async page => {
  for (const name of mapNames) {
    await page.goto(origin + "/atlas/" + name + "/index.html");
    const option = page.locator(".map-visual [data-select]:visible").first();
    const fragment = "#" + await option.getAttribute("data-select");
    await option.tap();
    assert.equal(new URL(page.url()).hash, fragment);
    await page.locator(fragment + ".is-selected").waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
}));

test("phone façade markers and labels select the same drawn part and exposure note", async () => withPage(phone, async page => {
  const parts = [
    ["shading", "External shading"], ["joint", "Movement joint"],
    ["air-intake", "Air intake"], ["fixing", "Panel fixing"],
  ];
  await page.goto(origin + "/atlas/how-the-facade-deals-with-climate/");
  await page.locator("#joint-inland.is-selected").waitFor();
  const drawing = page.locator(".facade-drawing");
  await drawing.scrollIntoViewIfNeeded();
  const endpoints = await drawing.locator("[data-line] circle").evaluateAll(circles => circles.map(circle => {
    const point = new DOMPoint(circle.cx.baseVal.value, circle.cy.baseVal.value).matrixTransform(circle.getScreenCTM());
    const hit = document.elementsFromPoint(point.x, point.y).find(element => element.closest("[data-part]"));
    return [circle.parentElement.dataset.line, hit?.closest("[data-part]").dataset.part];
  }));
  assert.deepEqual(endpoints.sort(), parts.map(([feature]) => [feature, feature]).sort());

  for (const exposure of ["inland", "coastal"]) {
    if (exposure === "coastal") {
      await page.locator('[data-map-context="coastal"]').tap();
      await page.locator("#fixing-coastal.is-selected").waitFor();
    }
    const pins = page.locator(".facade-pins a:visible");
    const labels = page.locator(".facade-key a:visible");
    assert.equal(await pins.count(), parts.length);
    assert.equal(await labels.count(), parts.length);
    const board = await drawing.boundingBox();
    assert.ok((await labels.first().boundingBox()).y >= board.y + board.height);
    for (const group of [pins, labels]) {
      for (const [i, [feature, name]] of parts.entries()) {
        const id = feature + "-" + exposure;
        const control = group.nth(i);
        const bounds = await control.boundingBox();
        assert.ok(bounds.width >= 44 && bounds.height >= 44);
        assert.equal(await control.locator(".facade-number").textContent(), String(i + 1));
        assert.equal(await pins.nth(i).getAttribute("aria-label"), `Marker ${i + 1}, ${name}`);
        await control.tap();
        assert.equal(new URL(page.url()).search + new URL(page.url()).hash, "?context=" + exposure + "#" + id);
        for (const selector of [".facade-pins", ".facade-key"]) {
          assert.equal(await page.locator(selector + " a[aria-current]").getAttribute("aria-controls"), id);
        }
        assert.equal(await drawing.locator("[data-part].is-selected").getAttribute("data-part"), feature);
        assert.equal(await drawing.locator("[data-line].is-selected").getAttribute("data-line"), feature);
        const note = page.locator("[data-selection-panel]:visible");
        assert.equal(await note.getAttribute("id"), id);
        assert.equal(await note.locator("h3").innerText(), name);
        assert.ok(await note.locator("[data-source]").count() > 0);
        assert.equal(await control.evaluate(link => link === document.activeElement), true);
      }
    }
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  await page.reload();
  await page.locator("#fixing-coastal.is-selected").waitFor();
  await page.goBack();
  await page.locator("#air-intake-coastal.is-selected").waitFor();
}));

test("return from a map lesson restores its specific tile", async () => withPage(learner, async page => {
  const mapUrl = origin + "/atlas/from-brief-to-use/index.html?context=overview#stage-4";
  await page.goto(mapUrl);
  await page.locator("#stage-4").getByRole("link", { name: lesson, exact: true }).click();
  await title(page, lesson).waitFor();
  const back = page.getByRole("link", { name: "Back to your list" });
  assert.equal(await back.getAttribute("href"), mapUrl);
  await back.click();
  await page.locator("#stage-4.is-selected").waitFor();
}));

test("practice reload, sourced feedback and retry preserve the original result", async () => withPage(learner, async page => {
  await page.goto(origin + "/practice/index.html?set=lesson%3Athree-questions-at-handover");
  await page.getByRole("button", { name: "Reveal answer" }).click();
  await page.getByRole("button", { name: "Review again" }).click();
  await page.getByText("What should the team do before saying the hotel is ready to open?").waitFor();
  await page.reload();
  await page.getByText("What should the team do before saying the hotel is ready to open?").waitFor();
  await page.getByText("Changed escape route", { exact: true }).click();
  await page.getByRole("radio", { name: /signed snag list/ }).check();
  await page.getByRole("button", { name: "Submit answer" }).click();
  await page.getByRole("heading", { name: "Incorrect" }).waitFor();
  const original = page.url();
  await page.getByText(/Keep the opening on hold/).waitFor();
  const cite = page.locator(".feedback a[data-source]").first();
  await cite.click();
  const dialog = page.getByRole("dialog");
  const fullSource = dialog.getByRole("link", { name: /Open the full source page/ });
  assert.equal(await fullSource.getAttribute("target"), "_blank");
  await dialog.getByRole("button", { name: "Close" }).click();
  assert.equal(await cite.evaluate(node => node === document.activeElement), true);
  assert.equal(page.url(), original);
  await page.getByRole("button", { name: "Next question" }).click();
  const study = JSON.parse(await readFile(resolve(output, "data/study.json"), "utf8"));
  const remaining = Object.values(study.questions).filter(q => q.lessonId === "three-questions-at-handover"
    && q.type === "scenario" && q.id !== "three-questions-at-handover-scenario");
  for (const question of remaining) {
    await page.getByRole("heading", { name: question.prompt, exact: true }).waitFor();
    await page.getByRole("button", { name: "Skip question" }).click();
  }
  await page.getByText("0 / 1", { exact: true }).waitFor();
  await nav(page, "My Revision").click();
  await main(page).getByRole("link", { name: "Review recall cards (1)" }).waitFor();
  await main(page).getByRole("link", { name: "Retry missed questions (1)" }).click();
  await page.getByRole("radio", { name: /Check the contract, confirm fire approval/ }).check();
  await page.getByRole("button", { name: "Submit answer" }).click();
  await page.getByRole("button", { name: "See results" }).click();
  await page.getByText("1 / 1", { exact: true }).waitFor();
  await nav(page, "My Revision").click();
  await main(page).getByRole("link", { name: /Three questions at handover · 0\/1 scored/ }).waitFor();
  assert.equal(await main(page).getByRole("link", { name: /Retry missed/ }).count(), 0);
}));

test("blocked storage leaves a usable phone-sized practice session", async () => withPage(phone, async page => {
  await page.addInitScript(() => Object.defineProperty(window, "localStorage", {
    get() { throw new Error("storage disabled for this journey"); },
  }));
  await page.goto(origin + "/practice/index.html?set=case%3Ahandover");
  await page.getByText(/Progress is temporary/).waitFor();
  await page.getByRole("button", { name: "Skip question" }).click();
  await page.getByRole("heading", { name: "Session results" }).waitFor();
  assert.equal(await page.locator(".score-grid div", { hasText: "Skipped" }).locator("dd").textContent(), "1");
  await page.getByText("0 / 0", { exact: true }).waitFor();
}));

test("all published lessons keep recall optional and vary the cues to the scored answer", async () => withPage(learner, async page => {
  const study = JSON.parse(await readFile(resolve(output, "data/study.json"), "utf8"));
  const positions = new Set();
  const lengthRanks = new Set();
  for (const id of Object.keys(study.lessons)) {
    const lesson = origin + "/lessons/" + id + "/index.html";
    const questions = Object.values(study.questions).filter(question => question.lessonId === id);
    const [first, ...others] = questions.filter(question => question.type === "scenario");
    const recall = questions.find(question => question.type === "recall");
    await page.goto(lesson);
    await page.getByRole("link", { name: "Practise this lesson" }).click();
    await page.getByRole("button", { name: "Reveal answer" }).waitFor();

    await page.goto(lesson);
    await page.getByText("Reveal answer", { exact: true }).click();
    await page.getByRole("link", { name: "Practise this lesson" }).click();
    const sequence = [first, recall, ...others];
    for (const [i, question] of sequence.entries()) {
      await page.getByRole("heading", { name: question.prompt, exact: true }).waitFor();
      if (question.type === "recall") {
        await page.getByRole("button", { name: "Reveal answer" }).click();
        await page.getByRole("button", { name: "Review again" }).click();
        continue;
      }
      const choices = await page.getByRole("radio").evaluateAll(inputs => inputs.map(input => ({
        id: input.value, length: input.parentElement.textContent.length,
      })));
      const index = choices.findIndex(choice => choice.id === question.correctChoiceId);
      assert.ok(index >= 0);
      positions.add(index);
      lengthRanks.add(choices.filter(choice => choice.length < choices[index].length).length);
      await page.reload();
      await page.getByRole("heading", { name: question.prompt, exact: true }).waitFor();
      await page.getByRole("radio").nth(index).check();
      await page.getByRole("button", { name: "Submit answer" }).click();
      const next = i === sequence.length - 1 ? "See results" : "Next question";
      await page.getByRole("button", { name: next }).click();
    }
    const scored = 1 + others.length;
    await page.getByText(scored + " / " + scored, { exact: true }).waitFor();
  }
  assert.equal(positions.size, 3);
  assert.equal(lengthRanks.size, 3);
  await nav(page, "My Revision").click();
  await main(page).getByRole("link", { name: "Review recall cards (" + Object.keys(study.lessons).length + ")" }).waitFor();
}));

for (const order of ["correct first", "incorrect first", "simultaneous"]) {
  test("two tabs share the saved answer and feedback · " + order, async () => withPage(learner, async first => {
    await first.goto(origin + "/practice/index.html?set=case%3Ahandover");
    await first.getByRole("radio").first().waitFor();
    const second = await first.context().newPage();
    second.setDefaultTimeout(5_000);
    await second.goto(first.url());
    const correct = /Check the contract, confirm fire approval/;
    const wrong = /signed snag list/;
    await first.getByRole("radio", { name: order === "incorrect first" ? wrong : correct }).check();
    await second.getByRole("radio", { name: order === "incorrect first" ? correct : wrong }).check();
    const submit = page => page.getByRole("button", { name: "Submit answer" }).click();
    if (order === "simultaneous") await Promise.all([submit(first), submit(second)]);
    else {
      await submit(first);
      await first.getByRole("button", { name: "See results" }).waitFor();
      await submit(second);
    }
    for (const page of [first, second]) await page.getByRole("button", { name: "See results" }).waitFor();
    const stale = await first.getByText(/already answered/).count() ? first : second;
    await stale.getByText(/already answered this question in another tab/).waitFor();
    const outcome = await first.locator(".feedback h3").textContent();
    assert.equal(await second.locator(".feedback h3").textContent(), outcome);
    if (order !== "simultaneous") assert.equal(outcome, order === "correct first" ? "Correct" : "Incorrect");
    assert.match(await stale.getByText(/^Saved answer:/).textContent(), outcome === "Correct" ? correct : wrong);
    await stale.getByRole("button", { name: "See results" }).click();
    await stale.getByText(outcome === "Correct" ? "1 / 1" : "0 / 1", { exact: true }).waitFor();
  }));
}

test("returning learner can recover missing Home revision links after a catalogue failure", async () => withPage(learner, async page => {
  const pattern = "**/data/study.json";
  await page.route(pattern, route => route.fulfill({ status: 503, body: "Unavailable" }));
  await page.goto(origin);
  assert.equal(await page.locator("[data-resume]").isVisible(), false);
  await page.getByRole("link", { name: "Start with a project brief" }).click();
  await page.getByRole("button", { name: "Bookmark lesson" }).click();
  await page.getByRole("button", { name: "Bookmarked" }).waitFor();
  await page.goto(origin);
  await page.getByText("Your revision links couldn’t load.").waitFor();
  assert.equal(await page.getByRole("link", { name: "Start with a project brief" }).isVisible(), true);
  await page.unroute(pattern);
  await page.getByRole("button", { name: "Reload page" }).click();
  await page.locator("[data-resume]").getByRole("link", { name: "Reading a project brief" }).waitFor();
}));

test("single-tab practice still saves an answer when IndexedDB is unavailable", async () => withPage(learner, async page => {
  await page.addInitScript(() => Object.defineProperty(window, "indexedDB", {
    get() { throw new DOMException("Storage disabled", "SecurityError"); },
  }));
  await page.goto(origin + "/practice/?set=case%3Ahandover");
  await page.getByRole("radio", { name: /Check the contract, confirm fire approval/ }).check();
  await page.getByRole("button", { name: "Submit answer" }).click();
  await page.getByText(/Use one tab for this practice session/).waitFor();
  await page.reload();
  await page.getByText("1 / 1", { exact: true }).waitFor();
}));

test("unreadable progress survives navigation, temporary answers and a cancelled reset", async () => withPage(phone, async page => {
  const key = "saudi-atlas-progress";
  const original = "{incomplete";
  await page.goto(origin);
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [key, original]);
  for (const url of ["/lessons/reading-a-project-brief/", "/revision/", "/practice/?set=case%3Ahandover"]) {
    await page.goto(origin + url);
    await page.getByRole("button", { name: "Reset unreadable progress" }).waitFor();
    assert.equal(await page.evaluate(k => localStorage.getItem(k), key), original);
  }
  await page.getByRole("button", { name: "Skip question" }).click();
  await page.getByRole("heading", { name: "Session results" }).waitFor();
  page.once("dialog", dialog => dialog.dismiss());
  await page.getByRole("button", { name: "Reset unreadable progress" }).click();
  assert.equal(await page.evaluate(k => localStorage.getItem(k), key), original);
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Reset unreadable progress" }).click();
  await page.getByText("This session is unavailable in this browser.").waitFor();
  assert.equal(await page.evaluate(k => localStorage.getItem(k), key), null);
  await page.goto(origin + "/lessons/reading-a-project-brief/");
  await page.getByRole("button", { name: "Bookmark lesson" }).click();
  await page.reload();
  await page.getByRole("button", { name: "Bookmarked" }).waitFor();
}));

test("Home and My Revision refresh when another tab saves progress", async () => withPage(learner, async page => {
  await page.goto(origin);
  const revision = await page.context().newPage();
  await revision.goto(origin + "/revision/index.html");
  await revision.getByText("No bookmarked lessons yet.").waitFor();
  const lessonTab = await page.context().newPage();
  await lessonTab.goto(origin + "/lessons/reading-a-project-brief/index.html");
  await lessonTab.getByRole("button", { name: "Bookmark lesson" }).click();
  await page.locator("[data-resume]").getByRole("link", { name: "Reading a project brief" }).waitFor({ timeout: 3000 });
  await revision.getByRole("link", { name: "Reading a project brief", exact: true }).waitFor({ timeout: 3000 });
}));

test("a new reader can open the starter and inspect a source without scripts", async () => withPage({
  ...phone, javaScriptEnabled: false,
}, async page => {
  await page.goto(origin + "/atlas-preview/");
  await main(page).getByRole("link", { name: "Start with a project brief" }).click();
  await title(page, "Reading a project brief").waitFor();
  await page.getByText("A neighbourhood visitor centre", { exact: true }).waitFor();
  await page.getByRole("link", { name: "Building programming", exact: true }).last().click();
  await title(page, "Building programming").waitFor();
  await page.getByText("Suite locator", { exact: true }).waitFor();
}));

for (const [device, options] of [["desktop", learner], ["phone", phone]]) {
  test("first-time reader follows the project brief through the hotel case on " + device, async () =>
    withPage(options, async page => {
      const activate = locator => options.hasTouch ? locator.tap() : locator.click();
      const within = main(page);
      await page.goto(origin);
      await activate(within.getByRole("link", { name: "Start with a project brief" }));
      await title(page, "Reading a project brief").waitFor();
      await activate(within.getByText("Reveal answer", { exact: true }));
      await within.getByText(/Add people and activities/).waitFor();
      await activate(within.getByRole("link", { name: "Read what handover means", exact: true }));
      await title(page, "Three questions at handover").waitFor();
      await within.getByText(/Handover is when/).waitFor();
      await activate(within.getByRole("link", { name: "Start the hotel handover case", exact: true }));
      const card = within.locator(".practice-card");
      await card.getByText(/The hotel owner wants to welcome guests next week/).waitFor();
      for (const [label, fact] of [
        ["Signed list of unfinished work", /snag list/],
        ["Changed escape route", /approved drawing/],
        ["Fire approval and smoke-control tests", /no test record/],
      ]) {
        await activate(card.getByText(label, { exact: true }));
        await card.locator("details[open]").getByText(fact).waitFor();
      }
      await activate(card.getByRole("radio", { name: /Check the contract, confirm fire approval/ }));
      await activate(card.getByRole("button", { name: "Submit answer" }));
      const feedback = card.locator(".feedback");
      await feedback.getByRole("heading", { name: "Correct", exact: true }).waitFor();
      const checks = feedback.locator("dt");
      assert.deepEqual(await checks.allTextContents(),
        ["Contract handover", "Fire safety", "Permission to open"]);
      const source = feedback.getByRole("link", { name: "Saudi suite compliance rules" });
      await activate(source);
      const dialog = page.getByRole("dialog");
      await dialog.getByRole("heading", { name: "Saudi suite compliance rules" }).waitFor();
      await activate(dialog.getByRole("button", { name: "Close" }));
      await dialog.waitFor({ state: "detached" });
      assert.equal(await source.evaluate(link => document.activeElement === link), true);
      await activate(feedback.getByRole("button", { name: "See results" }));
      await within.getByText("1 / 1", { exact: true }).waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }));
}

const statutoryViews = [
  ["Code law and volumes", "code-law-and-volumes"],
  ["Municipal building permits", "municipal-building-permits"],
  ["Other project approvals", "other-project-approvals"],
  ["How to resolve conflicting texts", "how-to-resolve-conflicting-texts"],
];

test("statutory views link from the authority map and open evidence by keyboard", async () => withPage(learner, async page => {
  await page.goto(origin + "/atlas-preview/atlas/who-reviews-what/");
  const route = page.getByRole("link", { name: "Legal basis for municipal building permits" });
  await route.focus();
  await page.keyboard.press("Enter");
  await page.getByRole("heading", { name: "Municipal building permits" }).waitFor();
  const citation = page.locator("#scd-permit [data-source]").first();
  await citation.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await dialog.getByText("Municipal licensing executive regulation", { exact: true }).waitFor();
  const [sourcePage] = await Promise.all([
    page.waitForEvent("popup"),
    dialog.getByRole("link", { name: /Open the full source page/ }).click(),
  ]);
  assert.equal(await sourcePage.getByRole("link", { name: "Official publication" }).getAttribute("href"),
    "https://www.uqn.gov.sa/details?p=24611");
}));

test("every map and statutory view opens its scored set from the diagram and practice index", async () => withPage(learner, async page => {
  const study = JSON.parse(await readFile(resolve(output, "data/study.json"), "utf8"));
  const routes = [
    ...Object.entries(study.mapSets).map(([slug, set]) => [slug, set, "Choose an Atlas map", "Practise this map"]),
    ...statutoryViews.map(([, slug]) => ["statutory-relationships/" + slug, study.statutoryViews[slug],
      "Choose a statutory view", "Practise this view"]),
  ];
  assert.equal(routes.length, 8);
  for (const [path, set, picker, label] of routes) {
    await page.goto(origin + "/atlas-preview/practice/");
    await page.getByText(picker, { exact: true }).click();
    const target = await page.getByRole("link", { name: set.title, exact: true }).evaluate(link => link.href);
    await page.goto(origin + "/atlas-preview/atlas/" + path + "/");
    const practice = page.getByRole("link", { name: label });
    assert.equal(await practice.evaluate(link => link.href), target);
    await practice.click();
    for (const id of set.questionIds) {
      await page.getByRole("heading", { name: study.questions[id].prompt, exact: true }).waitFor();
      await page.getByRole("button", { name: "Skip question" }).click();
    }
    await page.getByRole("heading", { name: "Session results" }).waitFor();
  }
}));

test("all four statutory figures, source rows and enlargement work on a phone without scripts", async () => withPage(
  { ...phone, javaScriptEnabled: false }, async page => {
    const base = origin + "/atlas-preview/atlas/statutory-relationships/";
    await page.goto(origin + "/atlas-preview/atlas/");
    await page.getByRole("link", { name: "Statutory relationships", exact: true }).tap();
    for (const [title, slug] of statutoryViews) {
      await page.getByRole("link", { name: title, exact: true }).tap();
      await page.waitForURL(base + slug + "/index.html");
      const img = page.getByRole("img").last();
      assert.equal(await img.evaluate(node => node.complete && node.naturalWidth > 0 && !!node.alt), true);
      await page.getByLabel("Enlarge diagram").check();
      assert.ok(await page.locator(".diagram-window").evaluate(el => el.scrollWidth > el.clientWidth));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.getByRole("link", { name: "Read relationships and sources" }).tap();
      await page.waitForURL(base + slug + "/index.html#relationships");
      const ref = page.locator(".relationship-sources a").first();
      await ref.tap();
      await page.getByRole("link", { name: "Official publication" }).waitFor();
      await page.goto(base);
    }
  }));
