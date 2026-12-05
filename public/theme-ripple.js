(function () {
// Theme switch as a drop on water (Ildar, 2026-12-04, a trial in this app:
// "a ripple effect should switch the theme / only 1 'wave' comes out of the
// button to the edge of the screen, not 3-D effect, use 2D"). The new theme
// spreads as one circle from the button's centre to the farthest screen
// corner (View Transitions: the new page is clipped by a growing circle), and
// one thin ring rides its edge, fading over the last third. Reduced motion or
// no View Transitions: the theme switches at once, as before.

// The wave is born visibly at the bulb (2026-12-05: Ildar saw it "come from a
// corner"). The old front-loaded curve (.2,.7,.2,1) covered a third of the
// radius in the first 70 ms, so the start at the bulb was never seen. An
// ease-in-out start lets the eye catch the small circle around the bulb first.
const DURATION_MS = 900;
const EASING = "cubic-bezier(.4,0,.2,1)";

let current = null; // the running transition, so a fast second click wins

// origin: the clicked button. apply(): switches the theme (sync).
function rippleThemeSwitch(origin, apply) {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof document.startViewTransition !== "function" || !origin) {
    apply();
    return;
  }
  // A click while a wave is still running: finish that one now (its theme is
  // already applied), then start this one — the last click wins.
  current?.skipTransition();
  document.querySelectorAll(".theme-ripple-ring").forEach((el) => el.remove());

  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  // The ring belongs to the new page, so it shows inside the new (live)
  // view, just inside the circle's edge.
  const ring = document.createElement("div");
  ring.className = "theme-ripple-ring";
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  ring.style.width = ring.style.height = "0px";

  const transition = document.startViewTransition(() => {
    apply();
    document.body.appendChild(ring);
  });
  current = transition;
  const timing = { duration: DURATION_MS, easing: EASING };
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { ...timing, pseudoElement: "::view-transition-new(root)" }
      );
      // Size on the same curve as the circle (two keyframes, so the easing
      // spans the whole run); the fade is separate, over the last third.
      ring.animate({ width: ["0px", `${radius * 2}px`], height: ["0px", `${radius * 2}px`] }, timing);
      ring.animate({ opacity: [1, 0] }, { duration: DURATION_MS / 3, delay: (DURATION_MS * 2) / 3, easing: "linear", fill: "backwards" });
    })
    .catch(() => {});
  transition.finished.finally(() => {
    ring.remove();
    if (current === transition) current = null;
  });
}

window.rippleThemeSwitch = rippleThemeSwitch;
})();
