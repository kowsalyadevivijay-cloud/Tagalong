import { useState, useEffect, useRef } from "react";
import logoGif from "../assets/logo.gif";

export default function LogoGif({ className = "" }) {
  const [src, setSrc] = useState("");
  const blobRef = useRef(null);
  const urlRef = useRef("");

  function play() {
    if (!blobRef.current) return;
    const oldUrl = urlRef.current;
    const newUrl = URL.createObjectURL(blobRef.current);
    urlRef.current = newUrl;
    setSrc(newUrl);
    if (oldUrl) setTimeout(() => URL.revokeObjectURL(oldUrl), 1000);
  }

  useEffect(() => {
    let stopped = false;

    fetch(logoGif)
      .then((response) => response.blob())
      .then((blob) => {
        if (stopped) return;
        blobRef.current = blob;
        play();
      })
      .catch(() => {
        if (!stopped) setSrc(logoGif);
      });

    return () => {
      stopped = true;
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const shape = { aspectRatio: "480 / 171" };

  if (!src) {
    return <span className={`inline-block bg-cocoa-deep ${className}`} style={shape} aria-hidden="true" />;
  }

  return <img src={src} alt="Tagalong" onClick={play} className={className} style={shape} />;
}
