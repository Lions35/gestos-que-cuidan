# Project memory

## Product intent & audience

- Web project built with Vite + React, deployed via an automated pipeline; user relies on deployment logs to diagnose failures.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred.

## Decisions, constraints & rationale

- Stack: vite-react; originally used `@lovable.dev/vite-tanstack-config` in `vite.config.ts`, since replaced with the inline plugins the wrapper assembled (removed the package from dependencies after `ERR_MODULE_NOT_FOUND` on deploy servers).
- Second deployment blocker: an `overrides` pin in package.json forced `rolldown` to an older version, conflicting with the toolchain and crashing the deploy-side dependency installer — every package then appeared unresolved (including `vite` itself). Fix: removed the pin; installer completed, production build + 5 passing tests confirmed.
- Environment constraint: `node_modules` is not persisted between sessions; npm failed here earlier on peer-set resolution while bun worked in this WebContainer.
- Verification habit: run production build and test suite (5 tests) before declaring fixes.
- WASI `ExperimentalWarning` noise and `@rolldown/binding-wasm32-wasi` "1.4.0 available" notices in deploy logs are benign, not errors.

## Open questions & assumptions

- Assumption: inline plugin setup fully replicates the original wrapper's behavior on the deploy target; confirm on next deployment.
- Assumption: removing the rolldown override is safe with the current toolchain versions; verify no unrelated peer conflicts reappear on deploy.