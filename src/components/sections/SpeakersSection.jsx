import React from 'react';
import { SITE_SECTIONS_CONTENT } from '../../data/siteContent.js';

export default function SpeakersSection({ content }) {
  const fallback = SITE_SECTIONS_CONTENT.speakers;
  const eyebrow = fallback.eyebrow;
  const title = content?.speakersTitle || fallback.title;
  const description = content?.speakersDescription || fallback.description;
  const items = Array.isArray(content?.speakers) && content.speakers.length ? content.speakers : fallback.items;

  return (
    <section className="section speakers-section" id="speakers" aria-labelledby="speakers-title">
      <div className="container stack-lg">
        <div className="speakers-header-row">
          <div className="stack">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="section-title" id="speakers-title">{title}</h2>
            <p className="lead">{description}</p>
          </div>
          <span className="speakers-reveal-pill">
            <span className="cockpit-led" aria-hidden="true" />
            5 Confirmed Experts
          </span>
        </div>

        <div className="speakers-experts-grid">
          {items.map((speaker, idx) => (
            <article key={`${speaker.name}-${idx}`} className="speaker-expert-card">
              {speaker.image && (
                <div className="speaker-expert-poster">
                  <img src={speaker.image} alt={`${speaker.name} — ${speaker.topic}`} loading="lazy" />
                </div>
              )}
              <div className="speaker-expert-body">
                <span className="speaker-roll-topic">{speaker.topic}</span>
                <h3 className="speaker-expert-name">{speaker.name}</h3>
                <p className="speaker-expert-role">{speaker.role}</p>
                {speaker.bio && <p className="speaker-expert-bio">{speaker.bio}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
