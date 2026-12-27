# Animated story updates — standing preference, 2026-12-27

Use the animated website setup used by Stories 44–48 when migrating earlier stories. Short standalone movies are a separate task.

Always use the latest approved narration. Check current published audio URLs and verify file hashes against current main before reusing local audio. A local file with the same name can be older. Preserve the approved voice, pitch, speed, title gap and paragraph pauses unless the user requests changes. Do not regenerate or shorten narration as part of an animation migration.

Keep supplied animation clips and new-panel source images unchanged. Derive compact silent web versions and still-image fallbacks. Review scene order and loop only suitable continuous action; one-off actions should finish and hold.

Stage from current remote main because root D: application files and Git can be stale or damaged. The user is saving space on C:. Do not make a full backup there. Story 1 received specific approval for a temporary C: workspace under 40 MB after D: staging files became zero-filled; remove that temporary folder after publication.

Verify the actual Story card → Watch & Listen route, normal direct story URL, EN/GR switching, scene timing, manual navigation, fallback images and returning-visitor cache refresh before calling a release complete.
