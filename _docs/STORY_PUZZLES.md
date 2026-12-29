# Optional puzzles before stories

`story-puzzles.js` and `story-puzzles.css` provide a small, local-only puzzle gate. No new image, audio, analytics or server API requests are needed. Picture questions use built-in emoji with translated accessible labels.

Three randomized types are available: addition with totals up to 20, matching pictures, and finding the different picture. Questions avoid the last eighteen questions and the immediately previous type. Wrong answers offer encouragement, hints remain available, and children can always skip. Correct answers reveal an explicit Open the story button. Escape also skips.

Text and classic readers call the gate before opening. Dedicated animated readers gate on their own page, so the root card redirect does not produce a second puzzle. Both English and Greek are supported.

New standalone `storyN.html` pages should include the versioned puzzle script and stylesheet, as the existing animated readers do. Their story number is recognized automatically.

Approval is shared between reading and watching the same story in the current tab session, using `sessionStorage` key `orfeas-puzzles-passed-v1`. Reloading, language changes and resuming do not ask again. A new tab session can offer fresh puzzles. If session storage is unavailable, the gate fails open so stories stay accessible. Browser Back cancels a pending gate without opening the abandoned story.

Parents can turn puzzles off in the main menu or the story options. The switch is also available within a puzzle; disabling it opens the story. The setting is stored as `orfeas-story-puzzles` in local storage. Recent question identifiers, not personal information, are stored in `orfeas-puzzles-recent-v1`.

Run `node --test scripts/story-puzzles.test.js scripts/build-site.test.js scripts/animation-player.test.js`. Browser validation should cover all question types, incorrect attempts, hints, skip, parent controls, Greek, narrow phone layouts, storage failure, classic/text/animated entry points, and no duplicate prompt on resume. Existing narration, animation playback and cue times must remain unchanged.
