import { useState } from 'react';
import type { FaqItem } from '../config/siteData';

interface FaqProps {
  items: FaqItem[];
}

export default function Faq({ items }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div className="faq-item" key={i}>
          <button
            className="faq-question"
            onClick={() => toggle(i)}
            aria-expanded={openIndex === i}
            id={`faq-q-${i}`}
            aria-controls={`faq-a-${i}`}
          >
            <span>{item.question}</span>
            <span className={`faq-toggle${openIndex === i ? ' open' : ''}`} aria-hidden="true">+</span>
          </button>
          <div
            className={`faq-answer${openIndex === i ? ' open' : ''}`}
            id={`faq-a-${i}`}
            role="region"
            aria-labelledby={`faq-q-${i}`}
          >
            <p className="faq-answer-text">{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
