import React from 'react';
import { SITE_SECTIONS_CONTENT } from '../../data/siteContent.js';

export default function SpeakersSection() {
  const { eyebrow, title, description } = SITE_SECTIONS_CONTENT.speakers;

  return (
    <section className="section speakers-section" id="speakers" aria-labelledby="speakers-title">
      <div className="container">
        <div className="speakers-soon-banner">
          <div className="stack">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title" id="speakers-title">{title}</h2>
            <p className="lead">{description}</p>
          </div>
          <span className="speakers-reveal-pill">
            <span className="cockpit-led" aria-hidden="true" />
            Revealing soon...
          </span>
        </div>
      </div>
    </section>
  );
}
