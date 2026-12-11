
# Saudi Architecture Revision Atlas

A static study site with 43 dedicated lessons, 43 recall cards, 124 scored scenarios and five maps. Each interactive map and each statutory view links to its own practice set. The eight project stages have sets that draw on decisions from across the lessons. Topic pages list their own lesson first, followed by related lessons where available. The [specification](SPEC.md) describes the learner journeys. The [implementation plan](IMPLEMENTATION-PLAN.md) records the original pilot.

Open the [public Saudi Architecture Revision Atlas](https://saudi-architecture-revision-atlas.aedas-hk-1316.chatgpt.site/).

The [lesson review](LESSON-REVIEW.md) records which source sections were checked and what changed in each lesson.

## Build and preview

From the repository root, use Python 3.10+ and Node 20+. The build renders the four statutory Mermaid figures to local SVG files. Set `$AtlasPython` to a working interpreter if Python is installed outside your PATH.

~~~powershell
Set-Location HTML
npm ci
$AtlasPython = (Get-Command python).Source
& $AtlasPython build_site.py --output public --release
& $AtlasPython -m http.server 8767 --bind 127.0.0.1 --directory public
~~~

Open [the local atlas](http://127.0.0.1:8767/). Serve the site over HTTP so search and practice can load their data. Bookmarks, study marks and practice outcomes stay with the browser profile and site address, including its port. Use the same address to return to saved revision.

Publish the contents of the generated public directory on a static host. Links also work when the atlas lives in a project subdirectory.

## Check the Atlas

Use Node 20 or newer for the browser tooling. After building the release export, run these commands from HTML.

~~~powershell
& $AtlasPython -m unittest discover -s tests
npx playwright install chromium
node --test tests/search.test.mjs tests/progress.test.mjs tests/maps.test.mjs tests/browser.test.mjs
~~~

To use an existing Chrome installation, set CHROME_BINARY to its executable instead of installing Playwright Chromium. PLAYWRIGHT_MODULE can point to a bundled installation of Playwright. The browser tests open local fixture servers on loopback and close them when the tests finish.

## Update a lesson or source

Practice questions inherit their lesson’s project stages. Set `stageIds` on an individual question when its decision belongs to a different set of stages.

For a statutory change, edit the skill’s [canonical graph](../saudi-architect-master/references/statutory/statutory-relationships.canonical.json) and review its official sources. Regenerate the [Markdown diagrams](../saudi-architect-master/references/statutory/statutory-relationships.md) with `python ../saudi-architect-master/scripts/render_statutory.py` from this directory. Refresh both statutory source fingerprints in `content/reference.json` after review. The build checks their agreement and renders the SVGs from the reviewed relationships. The four statutory pages and their citations work without client-side JavaScript.

Authoring records live in content. Study and search pages are generated from the reviewed records. The build checks topic and stage mappings, unique IDs, question coverage, source locators, and the source file fingerprint. A mismatch reports the source and dependent records. Read the changed Saudi skill file, check the explanations and related answers, update what changed, then record the new review date and SHA-256. Compute that hash with CRLF line endings converted to LF, as in catalogue.py. Increase a question’s revision when its meaning, options or scoring changes. Historical results keep their original outcome, and review queues use the current published revision.

The site records the suite’s reviewed educational summaries. For an exact regulatory claim, retain the official source, edition, context and locator. Recheck authority and fire examples when their cited sources change, and ask a first-time reader to try the starter lesson and handover case before public release.
