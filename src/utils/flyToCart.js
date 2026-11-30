export default function flyToCart(fromElement, imageSrc) {
  const target = document.querySelector("[data-cart-target]");
  if (!fromElement || !target) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const from = fromElement.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = 56;

  const tag = document.createElement("div");
  tag.className = "fly-tag";
  tag.setAttribute("aria-hidden", "true");
  tag.style.cssText = `position:fixed;left:0;top:0;z-index:9999;pointer-events:none;width:${size}px;height:${size}px;`;

  const img = document.createElement("img");
  img.src = imageSrc;
  img.alt = "";
  tag.appendChild(img);
  document.body.appendChild(tag);

  const startX = from.left + from.width / 2 - size / 2;
  const startY = from.top + from.height / 2 - size / 2;
  const endX = to.left + to.width / 2 - size / 2;
  const endY = to.top + to.height / 2 - size / 2;
  const midX = (startX + endX) / 2;
  const midY = Math.min(startY, endY) - 90;

  const animation = tag.animate(
    [
      { transform: `translate(${startX}px, ${startY}px) scale(1) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${midX}px, ${midY}px) scale(0.85) rotate(-14deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${endX}px, ${endY}px) scale(0.25) rotate(24deg)`, opacity: 0.2 },
    ],
    { duration: 650, easing: "cubic-bezier(0.45, 0.05, 0.55, 0.95)" }
  );
  animation.onfinish = () => tag.remove();
  animation.oncancel = () => tag.remove();
}
