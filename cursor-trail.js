(() => {
  const enabled = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  const layer = document.createElement("div");
  layer.className = "cursor-trail";
  layer.setAttribute("aria-hidden", "true");
  layer.hidden = true;
  const dot = document.createElement("span");
  dot.className = "cursor-dot";
  layer.append(dot);
  document.body.append(layer);

  let x = 0, y = 0, targetX = 0, targetY = 0;
  let lastFrame = 0, lastMark = 0, frame = 0;

  function clearTrail() {
    cancelAnimationFrame(frame);
    frame = 0;
    layer.hidden = true;
    layer.replaceChildren(dot);
  }

  function draw(now) {
    frame = 0;
    const dx = targetX - x;
    const dy = targetY - y;
    const distance = Math.hypot(dx, dy);
    if (distance > 3 && now - lastMark >= 22) {
      const mark = document.createElement("span");
      mark.className = "cursor-mark";
      mark.style.left = x + "px";
      mark.style.top = y + "px";
      layer.prepend(mark);
      lastMark = now;
    }

    const fraction = distance < 0.35 ? 1 : 1 - Math.exp(-Math.max(0, now - lastFrame) / 25);
    x += dx * fraction;
    y += dy * fraction;
    lastFrame = now;
    dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    if (fraction < 1) frame = requestAnimationFrame(draw);
  }

  function track(event) {
    if (!enabled.matches || event.pointerType !== "mouse") return;
    targetX = event.clientX;
    targetY = event.clientY;
    if (layer.hidden) {
      x = targetX;
      y = targetY;
      lastMark = performance.now();
      layer.hidden = false;
    }
    if (!frame) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(draw);
    }
  }

  layer.addEventListener("animationend", event => {
    if (event.target.classList.contains("cursor-mark")) event.target.remove();
  });
  document.addEventListener("pointermove", track, { passive: true });
  document.addEventListener("pointerout", event => {
    if (!event.relatedTarget) clearTrail();
  });
  document.addEventListener("pointerdown", event => {
    if (event.pointerType !== "mouse") clearTrail();
  }, { passive: true });
  window.addEventListener("blur", clearTrail);
  document.addEventListener("visibilitychange", clearTrail);
  enabled.addEventListener("change", clearTrail);
})();
