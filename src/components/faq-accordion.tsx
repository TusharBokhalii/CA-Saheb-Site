"use client";

import { useId, useState } from "react";

export function FaqAccordionItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panelId = `faq-panel-${id}`;
  const questionId = `faq-question-${id}`;

  return (
    <article className={`faq-item${open ? " faq-item-open" : ""}`}>
      <h3 className="faq-item-heading">
        <button
          className="faq-question"
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          id={questionId}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{question}</span>
          <span className="faq-toggle-icon" aria-hidden="true">+</span>
        </button>
      </h3>
      <div
        className="faq-panel"
        id={panelId}
        role="region"
        aria-labelledby={questionId}
        aria-hidden={!open}
      >
        <div className="faq-panel-inner"><p>{answer}</p></div>
      </div>
    </article>
  );
}
