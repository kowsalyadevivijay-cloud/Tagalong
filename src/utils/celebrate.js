
const COLORS = ["#e6d19a", "#f08a3c", "#e0a77c", "#b5304f", "#8f7bff", "#1d5a52"];

function randomColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function sparkle(element) {
  if (!element || reducedMotion()) return;

  const box = element.getBoundingClientRect();
  const centerX = box.left + box.width / 2;
  const centerY = box.top + box.height / 2;
  const total = 14;

  for (let i = 0; i < total; i++) {
    const dot = document.createElement("span");
    const size = 5 + Math.random() * 6;
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = `position:fixed;left:${centerX}px;top:${centerY}px;width:${size}px;height:${size}px;border-radius:50%;background:${randomColor()};pointer-events:none;z-index:9999;`;
    document.body.appendChild(dot);

    const angle = (Math.PI * 2 * i) / total + Math.random() * 0.4;
    const distance = 35 + Math.random() * 45;
    const animation = dot.animate(
      [
        { transform: "translate(0, 0) scale(1)", opacity: 1 },
        { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`, opacity: 0 },
      ],
      { duration: 600 + Math.random() * 250, easing: "ease-out" }
    );
    animation.onfinish = () => dot.remove();
  }
}

export function confetti() {
  if (reducedMotion()) return;

  for (let i = 0; i < 100; i++) {
    const piece = document.createElement("span");
    const width = 6 + Math.random() * 6;
    piece.setAttribute("aria-hidden", "true");
    piece.style.cssText = `position:fixed;left:${Math.random() * 100}vw;top:-20px;width:${width}px;height:${width * 1.6}px;background:${randomColor()};border-radius:2px;pointer-events:none;z-index:9999;`;
    document.body.appendChild(piece);

    const sideMove = (Math.random() - 0.5) * 240;
    const spin = (Math.random() - 0.5) * 900;
    const animation = piece.animate(
      [
        { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${sideMove}px, ${window.innerHeight + 40}px) rotate(${spin}deg)`, opacity: 1 },
      ],
      { duration: 1800 + Math.random() * 1400, delay: Math.random() * 350, easing: "cubic-bezier(0.2, 0.6, 0.4, 1)", fill: "backwards" }
    );
    animation.onfinish = () => piece.remove();
  }
}
