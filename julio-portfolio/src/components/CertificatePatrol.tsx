"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./education.module.css";

export default function CertificatePatrol() {
  const lane = useRef<HTMLDivElement>(null);
  const nextSignal = useRef(0);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const section = lane.current?.closest("section");
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  function signalJulie() {
    if (!active || document.hidden || performance.now() < nextSignal.current) return;
    nextSignal.current = performance.now() + 24000;
    window.dispatchEvent(new Event("portfolio:certificate-spider"));
  }

  return (
    <div ref={lane} className={styles.lane} data-active={active}>
      <svg className={styles.web} viewBox="0 0 800 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 89Q95 7 210 88T410 88Q520 5 630 88T800 89 M0 89Q120 32 210 88T410 88Q515 34 630 88T800 89 M0 89 136 30 210 88 331 56 410 88 541 29 630 88 740 53 800 89" />
      </svg>
      <div className={styles.route} onAnimationIteration={(event) => { if (event.target === event.currentTarget) signalJulie(); }}>
        <div className={styles.drop}>
          <button type="button" className={styles.actor} aria-label="Acionar o sentido-aranha e chamar Julie" onClick={signalJulie}>
            <svg viewBox="0 0 80 80" aria-hidden="true">
              <path d="M29 41 15 36 6 46m24 4-16 4-4 14m41-27 14-5 9 10M50 50l16 4 4 14" fill="none" stroke="#77aefe" strokeWidth="5" strokeLinecap="round" />
              <path d="m40 34 16 12-5 20-11 7-11-7-5-20z" fill="#142e5f" stroke="#a0c5ff" strokeWidth="2" />
              <path d="M20 26 28 11h24l8 15-7 17H27z" fill="#b12849" stroke="#f9899b" strokeWidth="2" />
              <path d="m26 25 11 4-3 7-6-3zm28 0-11 4 3 7 6-3z" fill="#eff7ff" />
              <path d="M35 52h10m-8 6h6" stroke="#ff8fa0" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
