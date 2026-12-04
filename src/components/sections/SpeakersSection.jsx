import React from 'react';
import { SITE_SECTIONS_CONTENT } from '../../data/siteContent.js';

export default function SpeakersSection() {
  const { eyebrow, title, description, items } = SITE_SECTIONS_CONTENT.speakers;

  return (
    <section className="section speakers-section" id="speakers" aria-labelledby="speakers-title">
      <div className="container stack-lg">
        <div className="speakers-heading">
          <div className="stack">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title" id="speakers-title">{title}</h2>
          </div>
          <div className="speakers-reveal-wrap">
            <span className="speakers-reveal-pill">
              <span className="cockpit-led" aria-hidden="true" />
              Lineup revealing soon
            </span>
            <p className="lead">{description}</p>
          </div>
        </div>

        <div className="speakers-grid speakers-grid-4col">
          {items.map((speaker, index) => (
            <article className="speaker-card speaker-spotlight" key={`${speaker.topic}-${index}`}>
              <div className="speaker-card-top">
                <span className="speaker-avatar" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="speaker-domain">{speaker.topic}</span>
              </div>
              <div className="speaker-body">
                <h3 className="speaker-name">{speaker.name}</h3>
                <p className="speaker-role">{speaker.role}</p>
                <p className="speaker-bio">{speaker.bio}</p>
              </div>
              <div className="speaker-card-bar" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
