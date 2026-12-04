"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const MINIMUM_DISPLAY_TIME = 320;

export default function PageLoader() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const startedAt = performance.now();
    let timeoutId;

    function finishLoading() {
      const remaining = Math.max(
        0,
        MINIMUM_DISPLAY_TIME - (performance.now() - startedAt),
      );
      timeoutId = window.setTimeout(() => setLoaded(true), remaining);
    }

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div
      className="page-preloader"
      data-visible={loaded ? "false" : "true"}
      aria-hidden={loaded}
    >
      <div className="page-preloader-content" role="status" aria-live="polite">
        <Image
          className="page-preloader-logo"
          src="/images/talbot-logo.png"
          alt=""
          width={520}
          height={119}
          priority
        />
        <span className="page-preloader-label">Loading Talbot Family Dental</span>
        <span className="page-preloader-track" aria-hidden="true">
          <span />
        </span>
      </div>
    </div>
  );
}
