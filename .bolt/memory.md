# Project memory

## Product intent & audience

- Web project built with Vite + React, deployed via an automated pipeline; user relies on deployment logs to diagnose failures.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred.

## Decisions, constraints & rationale

- Stack: vite-react; originally used `@lovable.dev/vite-tanstack-config` in `vite.config.ts`.
- Deployment blocker resolved: `@lovable.dev/vite-tanstack-config` failed to install/resolve on the deploy servers (`ERR_MODULE_NOT_FOUND` during config load). Fix: rewrote `vite.config.ts` to use the standard plugins that the wrapper package assembles internally, and removed the package from dependencies. Verified with production build + 5 passing tests.
- Environment constraint: `node_modules` is not persisted between sessions; bun worked where npm failed on peer-set resolution in this WebContainer.
- Verification habit: run production build and test suite (5 tests) before declaring fixes.
- WASI `ExperimentalWarning` noise in deploy logs is benign (from the bundler runtime), not an error.

## Open questions & assumptions

- Assumption: inline plugin setup fully replicates the wrapper's behavior on the deploy target; confirm on next deployment.
- A runtime version bump notice (`@rolldown/binding-wasm32-wasi` 1.4.0 available) was ignored — may matter later if the bundler misbehaves.