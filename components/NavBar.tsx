"use client";

import { useEffect, useState } from "react";

export default function NavBar() {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${isCompact ? "nav-compact" : ""}`}>
      <div className="container nav-inner">
        <div>
          <div className="logo">122 Estates</div>
          <div className="logo-sub">Gurgaon Real Estate</div>
        </div>
        <a className="button button-outline nav-cta" href="https://wa.me/919810036979">
          <span aria-hidden style={{ marginRight: 8 }}>🟢</span>
          WhatsApp +91 98100 36979
        </a>
      </div>
    </header>
  );
}
