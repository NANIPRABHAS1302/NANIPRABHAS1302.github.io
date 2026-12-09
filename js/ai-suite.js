/**
 * Applied AI Systems & MLOps Suite — motion governor (vanilla, zero dependencies).
 * The section markup is fully static; this script only pauses/resumes the inline
 * SVG diagram animations (SMIL packets + CSS dash flows + node pulses) when a card
 * is off-screen, when prefers-reduced-motion is set, or when Recruiter View is on.
 * It never reads or writes layout, so it cannot introduce layout shift.
 */
(function () {
  "use strict";

  function init() {
    var section = document.getElementById("ai-suite");
    if (!section) return;

    var cards = Array.prototype.slice.call(section.querySelectorAll(".ais-card"));
    if (!cards.length) return;

    var reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var visible = new WeakMap();

    function motionBlocked() {
      return Boolean(reduceMq && reduceMq.matches) || document.body.classList.contains("recruiter-mode");
    }

    function sync(card) {
      var svg = card.querySelector(".ais-diagram svg");
      var run = !motionBlocked() && visible.get(card) === true;
      card.classList.toggle("is-paused", !run);
      if (svg && typeof svg.pauseAnimations === "function") {
        try {
          if (run) svg.unpauseAnimations();
          else svg.pauseAnimations();
        } catch (_) {
          /* SVG not yet attached to a rendering context */
        }
      }
    }

    function syncAll() {
      cards.forEach(sync);
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            visible.set(entry.target, entry.isIntersecting);
            sync(entry.target);
          });
        },
        { rootMargin: "120px 0px" }
      );
      cards.forEach(function (card) {
        io.observe(card);
      });
    } else {
      cards.forEach(function (card) {
        visible.set(card, true);
      });
      syncAll();
    }

    if (reduceMq) {
      if (typeof reduceMq.addEventListener === "function") reduceMq.addEventListener("change", syncAll);
      else if (typeof reduceMq.addListener === "function") reduceMq.addListener(syncAll);
    }

    if ("MutationObserver" in window) {
      new MutationObserver(syncAll).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
