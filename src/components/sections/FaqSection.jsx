import React, { useState } from 'react';
import { SITE_SECTIONS_CONTENT } from '../../data/siteContent.js';

export default function FaqSection({ content }) {
  const fallback = SITE_SECTIONS_CONTENT.faqs;
  const eyebrow = fallback.eyebrow;
  const title = content?.faqsTitle || fallback.title;
  const description = content?.faqsDescription || fallback.description;
  const items = Array.isArray(content?.faqs) && content.faqs.length ? content.faqs : fallback.items;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title" id="faq-title">{title}</h2>
          <p className="lead">{description}</p>
        </div>

        <div className="faq-list">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;
            return (
              <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.question}>
                <h3 className="faq-question-heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
