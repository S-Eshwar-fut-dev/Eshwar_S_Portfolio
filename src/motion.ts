export function installMotion(root: HTMLElement) {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const events = new AbortController();
  const signal = events.signal;

  const revealTargets = new Set<HTMLElement>();
  const regionTargets = new Set<HTMLElement>();
  const parallaxTargets = new Set<HTMLElement>();

  // Spotlight state
  let activeSpot: HTMLElement | null = null;
  let spotFrame = 0;
  let spotX = 0;
  let spotY = 0;

  // Magnetic CTA state
  let activeMag: HTMLElement | null = null;
  let magFrame = 0;
  let magX = 0;
  let magY = 0;

  // Scroll parallax & visibility sweep state
  let scrollFrame = 0;

  const isMotionActive = () =>
    !preference.matches &&
    !document.hidden &&
    root.dataset.motionPaused !== "true";

  function clearSpotlight() {
    if (activeSpot) {
      delete activeSpot.dataset.hovering;
      activeSpot = null;
    }
    if (spotFrame) {
      cancelAnimationFrame(spotFrame);
      spotFrame = 0;
    }
  }

  function paintSpotlight() {
    spotFrame = 0;
    if (!activeSpot) return;
    const rect = activeSpot.getBoundingClientRect();
    activeSpot.style.setProperty("--mx", `${spotX - rect.left}px`);
    activeSpot.style.setProperty("--my", `${spotY - rect.top}px`);
  }

  function clearMagnetic() {
    if (activeMag) {
      activeMag.style.removeProperty("--mag-x");
      activeMag.style.removeProperty("--mag-y");
      activeMag = null;
    }
    if (magFrame) {
      cancelAnimationFrame(magFrame);
      magFrame = 0;
    }
  }

  function paintMagnetic() {
    magFrame = 0;
    if (!activeMag) return;
    const rect = activeMag.getBoundingClientRect();
    const dx = ((magX - (rect.left + rect.width / 2)) / rect.width) * 10;
    const dy = ((magY - (rect.top + rect.height / 2)) / rect.height) * 8;
    activeMag.style.setProperty(
      "--mag-x",
      `${Math.max(-5, Math.min(5, dx)).toFixed(2)}px`,
    );
    activeMag.style.setProperty(
      "--mag-y",
      `${Math.max(-4, Math.min(4, dy)).toFixed(2)}px`,
    );
  }

  let revealObserver: IntersectionObserver | undefined;
  let regionObserver: IntersectionObserver | undefined;
  let mutationObserver: MutationObserver | undefined;

  const markEntered = (element: HTMLElement) => {
    if (element.dataset.entered === "true") return;
    element.dataset.entered = "true";
    delete element.dataset.revealArmed;
    revealObserver?.unobserve(element);
  };

  // Sweep armed elements so fast scrolling, anchors, or bfcache restore can never leave content invisible.
  function sweepReveals() {
    const vh = window.innerHeight || 900;
    for (const el of revealTargets) {
      if (!el.isConnected) {
        revealTargets.delete(el);
        continue;
      }
      if (el.dataset.entered === "true") continue;
      if (!isMotionActive()) {
        markEntered(el);
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.04 || rect.bottom <= 0) {
        markEntered(el);
      }
    }
  }

  function updateScrollEffects() {
    scrollFrame = 0;
    sweepReveals();
    if (!isMotionActive()) return;

    const vh = window.innerHeight || 900;
    const writes: Array<{ el: HTMLElement; val: string; attr: string }> = [];

    for (const el of parallaxTargets) {
      if (!el.isConnected) {
        parallaxTargets.delete(el);
        continue;
      }
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) continue;
      const mode = el.dataset.parallax || "shift";
      if (mode === "progress") {
        const total = Math.max(1, rect.height - vh * 0.45);
        const progress = Math.max(
          0,
          Math.min(1, (vh * 0.72 - rect.top) / total),
        );
        writes.push({
          el,
          attr: "--scroll-p",
          val: progress.toFixed(4),
        });
      } else {
        const center = (rect.top + rect.height / 2 - vh / 2) / vh;
        const limit = Number(el.dataset.parallaxRange || "14");
        const py = Math.max(-limit, Math.min(limit, -center * limit * 1.4));
        writes.push({ el, attr: "--py", val: `${py.toFixed(2)}px` });
      }
    }

    for (const item of writes) {
      item.el.style.setProperty(item.attr, item.val);
    }
  }

  function scheduleScrollUpdate() {
    if (!scrollFrame) {
      scrollFrame = requestAnimationFrame(updateScrollEffects);
    }
  }

  const syncMotion = () => {
    root.dataset.motionActive = String(isMotionActive());
    if (!isMotionActive()) {
      clearSpotlight();
      clearMagnetic();
    }
    scheduleScrollUpdate();
  };

  const observeReveal = (element: HTMLElement) => {
    if (revealTargets.has(element)) return;
    revealTargets.add(element);
    const order = element.dataset.revealOrder;
    if (order) {
      element.style.setProperty("--reveal-order", order);
    }
    if (element.dataset.entered === "true") return;

    const rect = element.getBoundingClientRect();
    const vh = window.innerHeight || 900;
    if (
      !isMotionActive() ||
      rect.top < vh * 1.02 ||
      rect.bottom <= 0 ||
      !revealObserver
    ) {
      markEntered(element);
      return;
    }
    element.dataset.revealArmed = "true";
    revealObserver.observe(element);
  };

  const observeRegion = (element: HTMLElement) => {
    if (regionTargets.has(element)) return;
    regionTargets.add(element);
    regionObserver?.observe(element);
  };

  const observeParallax = (element: HTMLElement) => {
    if (parallaxTargets.has(element)) return;
    parallaxTargets.add(element);
  };

  const scanSubtree = (scope: ParentNode) => {
    if (scope instanceof HTMLElement) {
      if (scope.matches("[data-reveal]")) observeReveal(scope);
      if (scope.matches("[data-motion-region]")) observeRegion(scope);
      if (scope.matches("[data-parallax]")) observeParallax(scope);
    }
    scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach(observeReveal);
    scope
      .querySelectorAll<HTMLElement>("[data-motion-region]")
      .forEach(observeRegion);
    scope
      .querySelectorAll<HTMLElement>("[data-parallax]")
      .forEach(observeParallax);
  };

  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
            markEntered(entry.target as HTMLElement);
          }
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px 40px 0px",
      },
    );

    regionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          (entry.target as HTMLElement).dataset.inView = String(
            entry.isIntersecting,
          );
        }
      },
      { threshold: 0.02 },
    );
  }

  root.dataset.motionReady = "true";
  syncMotion();
  scanSubtree(root);
  scheduleScrollUpdate();

  const ensureVisibleWhenInactive = () => {
    if (!isMotionActive()) {
      for (const el of revealTargets) {
        if (el.dataset.entered !== "true") markEntered(el);
      }
      for (const el of parallaxTargets) {
        el.style.setProperty("--py", "0px");
      }
    }
  };

  const handleMotionChange = () => {
    syncMotion();
    ensureVisibleWhenInactive();
  };

  preference.addEventListener("change", handleMotionChange, { signal });
  document.addEventListener("visibilitychange", handleMotionChange, { signal });
  root.addEventListener("portfolio:motionchange", handleMotionChange, {
    signal,
  });

  if ("MutationObserver" in window) {
    mutationObserver = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof HTMLElement) scanSubtree(node);
        }
      }
      scheduleScrollUpdate();
    });
    mutationObserver.observe(root, { childList: true, subtree: true });
  }

  root.addEventListener(
    "pointermove",
    (event) => {
      if (!finePointer.matches || !isMotionActive()) {
        clearSpotlight();
        clearMagnetic();
        return;
      }
      const target = event.target;
      if (!(target instanceof Element)) return;

      const nextSpot = target.closest<HTMLElement>("[data-spotlight]");
      if (nextSpot !== activeSpot) {
        clearSpotlight();
        activeSpot = nextSpot;
        if (activeSpot) activeSpot.dataset.hovering = "true";
      }
      if (activeSpot) {
        spotX = event.clientX;
        spotY = event.clientY;
        if (!spotFrame) spotFrame = requestAnimationFrame(paintSpotlight);
      }

      const nextMag = target.closest<HTMLElement>("[data-magnetic]");
      if (nextMag !== activeMag) {
        clearMagnetic();
        activeMag = nextMag;
      }
      if (activeMag) {
        magX = event.clientX;
        magY = event.clientY;
        if (!magFrame) magFrame = requestAnimationFrame(paintMagnetic);
      }
    },
    { passive: true, signal },
  );

  root.addEventListener(
    "pointerout",
    (event) => {
      if (
        activeSpot &&
        (!(event.relatedTarget instanceof Node) ||
          !activeSpot.contains(event.relatedTarget))
      ) {
        clearSpotlight();
      }
      if (
        activeMag &&
        (!(event.relatedTarget instanceof Node) ||
          !activeMag.contains(event.relatedTarget))
      ) {
        clearMagnetic();
      }
    },
    { signal },
  );

  window.addEventListener("scroll", scheduleScrollUpdate, {
    passive: true,
    signal,
  });
  window.addEventListener("resize", scheduleScrollUpdate, {
    passive: true,
    signal,
  });
  window.addEventListener("hashchange", scheduleScrollUpdate, {
    passive: true,
    signal,
  });
  window.addEventListener("popstate", scheduleScrollUpdate, {
    passive: true,
    signal,
  });
  window.addEventListener(
    "pageshow",
    () => {
      sweepReveals();
      scheduleScrollUpdate();
    },
    { passive: true, signal },
  );

  return () => {
    events.abort();
    revealObserver?.disconnect();
    regionObserver?.disconnect();
    mutationObserver?.disconnect();
    clearSpotlight();
    clearMagnetic();
    if (scrollFrame) cancelAnimationFrame(scrollFrame);
    delete root.dataset.motionActive;
    delete root.dataset.motionReady;
  };
}
