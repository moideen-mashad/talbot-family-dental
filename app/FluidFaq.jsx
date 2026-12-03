"use client";
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FluidFaq({ question, answer, defaultOpen = false, iconSize = 18 }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="faq-item" data-open={open}>
      <button
        type="button"
        id={buttonId}
        className="faq-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{question}</span>
        <ChevronDown size={iconSize} aria-hidden="true" />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="faq-body"
      >
        <div className="faq-body-inner">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}
