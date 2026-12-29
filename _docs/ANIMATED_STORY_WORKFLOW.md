# Animated story updates — standing preference, 2026-12-27

Use the animated website setup used by Stories 44–48 when migrating earlier stories. Short standalone movies are a separate task.

Always use the latest approved narration. Check current published audio URLs and verify file hashes against current main before reusing local audio. A local file with the same name can be older. Preserve the approved voice, pitch, speed, title gap and paragraph pauses unless the user requests changes. Do not regenerate or shorten narration as part of an animation migration.

Keep supplied animation clips and new-panel source images unchanged. Derive compact silent web versions and still-image fallbacks. Review scene order and loop only suitable continuous action; one-off actions should finish and hold.

Stage from current remote main because root D: application files and Git can be stale or damaged. The user is saving space on C:. Do not make a full backup there. Story 1 received specific approval for a temporary C: workspace under 40 MB after D: staging files became zero-filled; remove that temporary folder after publication.

Verify the actual Story card → Watch & Listen route, normal direct story URL, EN/GR switching, scene timing, manual navigation, fallback images and returning-visitor cache refresh before calling a release complete.

## Mobile animation playback

Use the shared `story-animation-player.js` controller for all animated readers. Narration selects scenes; clips run at their native speed, without repeated time-update seeks or stretching to fill narration. A late-loading clip begins at its first frame. Only explicit transport seeks reposition an already selected clip. Interrupted play promises must recover or offer a tap-to-retry control, rather than permanently disabling animation.

Loop ordinary movement, conversation, travel and ambient reactions throughout the scene when repetition makes sense. Keep unique plot actions (falls, rescues, reveals and scored baskets) once, then hold their last frame. Preserve the latest approved narration, paragraphs and cue times.

Validate sustained decoded motion, full loop wraparound, delayed downloads, interrupted play, navigation, both languages, motion-off and still fallback. Include slower CPU/network Android Chrome emulation; physical Android checks remain necessary for device-specific issues.

## Visible Classic reader links — 2026-12-29

The user requested removing the visible Classic reader link from the animated stories (1 and 44–49), with older stories migrated gradually. New animated templates should have no Classic reader link or JavaScript references to its element. Preserve existing legacy comic URLs for compatibility while the older stories still use that reader.
