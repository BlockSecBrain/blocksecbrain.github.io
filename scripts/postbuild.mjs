// Post-build hook, run by `bun run build` after `next build`.
//
// WS0 ships this file as a no-op so the hook exists from the start
// (docs/upgrade/03-master-upgrade-plan.md §2.6). WS1-E replaces the body with
// the CSP inline-script hashing step and the copy of
// out/.well-known/security.txt to out/security.txt.

console.log("postbuild: no post-build steps configured yet");
