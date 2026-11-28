# Evaluate film search and tracking

## Full-possession tracking

Choose a new possession before looking at tracker outputs. Record the clip hash, start/end, frame rate, and annotation interval. Label every on-court player's identity at every frame, including visible, occluded, out-of-frame, and uncertain states. Never infer an identity from a track number. Obtain a second review and resolve disagreements. Keep uncertain labels explicit.

Match predictions to ground-truth boxes using a fixed IoU threshold and one-to-one assignment. Report detection precision/recall, identity switches, fragments, missed frames, and annotation coverage separately. Do not mix the current torso-point sampled audit with standard box-based MOT metrics. Its counts are a different diagnostic.

A dense assistant-reviewed two-jersey diagnostic now accompanies the original sampled audit. It covers every frame of the existing featured clip. Independent second review and full-team box labels remain pending.

## Independent ReplayGPT questions

Have a reviewer watch the published clips and provide a JSON array with `query` and `relevant` (an array of moment IDs from `demo/replay-core.mjs`, empty for unsupported requests). Freeze the file before running `node scripts/evaluate_search.mjs path/to/queries.json`. The report separates supported hit@3 and unsupported abstention. Do not tune on the evaluation file and continue to call it held out.

The current seven notes cover a small library. A successful lookup only retrieves a relevant note; users still need to inspect the linked film. Semantic-model loading and retrieval need their own evaluation, independent of keyword results.
