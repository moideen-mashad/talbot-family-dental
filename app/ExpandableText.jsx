"use client";

import { useState } from "react";

export default function ExpandableText({
  text,
  lines = 3,
  threshold = 150,
  className = "",
}) {
  const [expanded, setExpanded] = useState(false);

  if (!text || text.length <= threshold) {
    return <p className={className || undefined}>{text}</p>;
  }

  return (
    <div className="expandable-copy" data-expanded={expanded}>
      <p
        className={className || undefined}
        style={!expanded ? { WebkitLineClamp: lines } : undefined}
      >
        {text}
      </p>
      <button
        type="button"
        className="read-more-btn"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        {expanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
}
