import { useState, useEffect, useRef } from "react";
import formatPrice from "../utils/formatPrice";

export default function CountUp({ value }) {
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);

  useEffect(() => {
    const from = shownRef.current;
    if (from === value) return;

    const startTime = performance.now();
    const duration = 500;
    let frame;

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = progress === 1 ? value : from + (value - from) * eased;
      shownRef.current = current;
      setShown(current);
      if (progress < 1) frame = requestAnimationFrame(step);
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return formatPrice(shown);
}
