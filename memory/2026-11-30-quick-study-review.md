# Saudi Architecture Revision Atlas · quick-study review

30 November 2026 · Hold scope · Local release from `955de1d`

## Decision

Keep the static lesson, practice and retry flow. First, revise the 12 scored scenarios so they test whether the learner can apply the lesson. Then remove immediate repetition after a lesson reveal and make a second tab display the result already saved for that attempt. All three recommendations were accepted during review. Website implementation is outside this review.

## Findings in priority order

| Priority | What the learner experiences | Recommendation and acceptance check |
|---|---|---|
| 1 · Scenario answers | In the rendered practice form, the second option was correct in 12 of 12 scenarios. It was also the uniquely longest option every time. In the starter question, tracing visitor and delivery routes competes with increasing every room size and requesting a permit review. A reader can get every scored question right using position or length alone. | Vary correct positions across the bank and write comparably detailed, plausible actions. For the starter, use three credible ways a team might respond to a delivery crossing a visitor queue. Ask a new reader to explain which fact makes their choice the best first step. Check position and length across the full bank after editing. Update question revisions when options change. |
| 2 · Lesson to practice | On each of the 12 lessons, I revealed Quick recall and followed **Practise this lesson**. The first card had exactly the same prompt and answer. Self-rating that card immediately gives little evidence of unaided recall and adds steps before the decision. | When a reader has just revealed the answer, lead with the existing scenario. Keep the recall card available for later revision. Preserve the current entry for someone who skipped the reveal. Check both paths and confirm that lesson reading alone never records a practice outcome. |
| 3 · Conflicting feedback | I opened the same hotel session in two tabs, submitted an incorrect choice in the first, then the correct choice in the second. The second tab displayed **Correct**, followed by **0 / 1** on its results page. The stored first result survived. | Keep the first saved outcome. Explain that the question was answered in another tab and show that outcome and its feedback. A separate retry should create its own result. Verify this with both submission orders. |

Evidence locations are [the authored scenarios](../HTML/content/lessons.json), [lesson reveal](../HTML/render_pages.py#L277), [practice submission](../HTML/assets/practice.mjs#L214), and [the saved-answer guard](../HTML/assets/progress.mjs#L35).

### Two lower-priority recommendations accepted during review

- **Explain a failed return visit.** If Home has saved progress and cannot load its study catalogue, keep browsing available and show “Continue revision couldn’t load” with a reload action. Verify by returning with a saved lesson, forcing a catalogue 503, then restoring the response and reloading. [Home error handler](../HTML/assets/practice.mjs#L319)
- **Protect unreadable progress.** Distinguish an absent record from malformed or unsupported saved data. Keep the original record until the learner explicitly chooses to reset it. Verify that opening a lesson, Practise or My Revision with unreadable data shows a warning and preserves the original. [Progress reader](../HTML/assets/progress.mjs#L113)

## Existing study flow

```mermaid
flowchart LR
    Home --> Lesson[Starter lesson]
    Lesson --> Reveal[Optional recall reveal]
    Reveal --> Practice[Practise this lesson]
    Lesson --> Practice
    Practice --> Recall[Self-rated recall]
    Recall --> Scenario[Scored scenario]
    Lesson --> Handover[Handover lesson]
    Handover --> Hotel[Hotel scenario]
    Hotel --> Feedback
    Scenario --> Feedback
    Feedback --> Source[Source preview]
    Source --> Feedback
    Feedback --> Results
    Results --> Revision[My Revision]
    Revision --> Retry[Retry a missed question]
    Retry --> Feedback
    Home -->|Saved unfinished set| PracticeSession[Resume at next unanswered item]
```

## Review by area

1. **Architecture.** Reviewed JSON records feed a Python static generator. Lessons and citations ship as HTML. Practice reads a shared question catalogue and stores session outcomes in the browser. Static links keep the starter and sources readable when scripting is off. The current architecture supports the proposed changes. The local release validated internal links before publishing its 128 pages. Production rollback was outside the walkthrough.
2. **Error and recovery.** An empty set offers another set, and an unknown session offers the practice index. A rejected storage write switches to in-memory progress and shows a temporary-progress notice. A failed source preview retains a link to the full source. A failed study-catalogue fetch gives a reload message on Practise and My Revision. With existing progress and an HTTP 503 on Home, the resume panel disappeared without an explanation. Malformed saved JSON takes the empty-progress path, discussed under state.
3. **Security and trust.** The reviewed flow serves public study material and stores practice history per browser origin. The answer key ships to the client, which is appropriate for personal practice. Source inspection uses text nodes for catalogue text and the new-tab source link uses `noopener`. Generated lesson text is escaped. No account, submission service or authorization change is needed for the recommendations. Scope was the local study flow.
4. **Data and interaction.** Starting a nonempty set produces a session URL. Submitting writes the outcome and advances the cursor. A reload resumes at the next unanswered item. A successful retry clears the queue and preserves the earlier score. No prior history gives an empty revision view. Changed or withdrawn question revisions are reconciled against the published bank. An overlapping second-tab submission exposes the feedback conflict above. The source dialog returns focus to its opener.
5. **Code quality.** The disagreement originates at a specific boundary. The state update can decline a stale answer, but the feedback heading and explanation still use the attempted answer. Derive both from the committed session item. Lesson recall and practice already use the same authored record, so the sequence can change without duplicating content.
6. **Tests.** The release build passed, as did 16 Python tests, 11 JavaScript unit tests and 12 Chromium browser journeys. Existing tests cover reload, source return, retry history, blocked storage, no-script reading, and desktop and phone navigation. Additional browser probes reproduced all three priority findings and the Home failure. The existing green suite does not measure comprehension. Add narrow regression coverage for the accepted flows and use a first-time reader for the editorial check.
7. **Observability.** For most practice failures the learner sees a recovery message. Home omits the resume failure entirely. A targeted check that injects a failed catalogue response on a return visit would make this regression visible before release. No usage dashboard is needed to verify that condition.
8. **State management.** The versioned local record holds question IDs, revisions, bookmarks, queues and session history. Recall, skips and unavailable items stay outside the scored denominator. On malformed saved JSON, a store probe returned empty sessions with persistence still enabled. A subsequent save can overwrite the unreadable record. A missing record and an unreadable record currently look alike. The two-tab finding concerns rendering an already-recorded answer, not loss of that first answer in the reproduced sequence.
9. **API and data contracts.** The browser consumes generated JSON and session links under the same site origin. There is no learner-facing server write endpoint. Scenario options already have IDs, so published order can change independently of scoring. The generator checks the correct choice and feedback mapping, and the revision mechanism preserves past outcomes when content changes. Keep those contracts when editing.
10. **Performance and scale.** The pilot study payload was 28,181 uncompressed bytes. Static assets serve each reader independently. Local history is the part that grows with repeated use, because the client serializes and reconciles the saved record. Synthetic histories of 10, 100 and 1,000 two-item sessions occupied roughly 2.5 KB, 24 KB and 240 KB of serialized JSON. Those are size measurements. Hosting capacity and low-end-device latency were not measured.
11. **Design and UX.** The starter gives the reader a concrete decision about visitors and deliveries. The hotel case gives three inspectable records and explains its decision in separate contract, fire and opening-permission terms. The existing 375 px and 1280 px browser journeys both passed. Preserve the examples, explanatory feedback and source return. The highest-value change is to make the first independent decision arrive sooner and make its score meaningful.

## Verification boundary

This was a review of the local generated release. The public deployment, Saudi regulatory accuracy, real-device assistive technology, and time-to-comprehension with a first-time learner were outside the verification performed. A short observed session remains the appropriate check for whether a novice can explain the decision and find its source. Additional lessons, accounts, synchronization and a platform redesign are outside the accepted scope.
