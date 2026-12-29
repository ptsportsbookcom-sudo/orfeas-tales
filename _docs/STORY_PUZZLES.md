# Fresh puzzles before story openings

Every fresh opening of a story, including reloads and stories previously unlocked by v1, offers a new optional puzzle. There are no persistent story unlocks. Pause, resume and language changes within the current reader do not interrupt narration. Parents can still disable puzzles, and children can use hints or skip.

Classic readers retain the story number in their URL and initialize that story on reload or history navigation, so reopening an older reader also reaches the fresh puzzle gate.

The model provides six types: existing addition with totals up to 20, 33 original bilingual clue riddles, repeating picture patterns, counting boards, category-based odd-one-out questions, and picture matching. There are 65 translated picture symbols across animals, fruit, vehicles, instruments, sky, nature and everyday objects. Questions avoid the last 24 questions, the previous type and recently featured pictures. Category questions use three different pictures from one category and one from another, instead of duplicating the same icon.

`story-puzzle-model.js` contains the question bank and pure generation logic. `story-puzzles.js` renders the interface and handles the entry gate. A synchronous continuation flag allows the same opening callback to finish without recursively asking another question; it is cleared immediately afterward. The old session unlock key is ignored. Recent questions use `orfeas-puzzles-recent-v2`; the parent setting retains `orfeas-story-puzzles`. Puzzles also work in memory when storage is unavailable.

`story-puzzle-boot.js` runs in the head before story content can paint. It covers direct reader entries while the interface loads, and the modal has an opaque backdrop. A ten-second fallback reveals the site if the interface cannot load. JavaScript-disabled browsers are never covered. The cover is removed after the selected reader is opened. New standalone `storyN.html` readers should include the boot, model, UI and CSS assets in the same order as existing animated readers.

Existing narration, audio paths, cue times and the animation controller are unchanged. The feature adds no image downloads, music, narration or server APIs; pictures use built-in emoji fonts.

Run `node --test scripts/story-puzzles.test.js scripts/build-site.test.js scripts/animation-player.test.js`. Browser checks must cover all six types in both languages, reopening and reloading, ignoring v1 unlocks, classic/text/animated readers, pause and language changes, parent controls, blocked storage, narrow layouts and a delayed UI script proving the story stays covered before the puzzle appears.
