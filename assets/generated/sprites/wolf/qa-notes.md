# wolf sprite QA notes

- Base lock: accepted from `/var/folders/c8/rmdl8p4d1k7btf3_vs30c7k40000gn/T/codex-clipboard-10a2a2de-2193-47b3-8016-207a5ee82e57.png`; full body, final chibi proportions/style, transparent background.
- Chroma: generated raw rows used cyan background; extraction auto-selected cyan and produced transparent frame cells.
- Idle motion verdict: pass; subtle blink/breathing variation, planted feet, loop-safe.
- Walk motion verdict: pass; readable alternating-leg walk poses and tail sway.
- Run motion verdict: pass; stronger gait poses with body lean and tail extension.
- Ouch motion verdict: pass; non-loop flinch, recoil, strongest hit pose, and partial recovery.
- Automated QA: `frames/frames-manifest.json.ok=true`, `sprite-sheet-alpha.report.json.ok=true`, 4 frames per state.
