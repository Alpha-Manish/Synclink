import React from 'react';
import { Bot, Cpu, Radio, ScanEye } from 'lucide-react';
import { SITE_SECTIONS_CONTENT } from '../../data/siteContent.js';

const TRACK_ICONS = [Bot, Cpu, Radio, ScanEye];

export default function SpeakersSection({ content }) {
  const fallback = SITE_SECTIONS_CONTENT.speakers;
  const eyebrow = fallback.eyebrow;
  const title = content?.speakersTitle || fallback.title;
  const description = content?.speakersDescription || fallback.description;
  const items = Array.isArray(content?.speakers) && content.speakers.length ? content.speakers : fallback.items;
  const loopItems = [...items, ...items];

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
            Lineup Announcement
          </span>
        </div>

        <div className="speakers-marquee-viewport" aria-label="Speaker track announcements">
          <div className="speakers-marquee-track">
            {loopItems.map((speaker, idx) => {
              const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
              const trackNum = String((idx % items.length) + 1).padStart(2, '0');
              return (
                <article
                  key={`${speaker.topic}-${idx}`}
                  className="speaker-banner-card"
                  aria-hidden={idx >= items.length}
                >
                  <div className="speaker-banner-media">
                    {speaker.image ? (
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        loading="lazy"
                      />
                    ) : (
                      <div className="speaker-banner-placeholder" aria-hidden="true">
                        <Icon size={36} strokeWidth={1.5} />
                        <span>Track {trackNum}</span>
                      </div>
                    )}
                  </div>

                  <div className="speaker-banner-body">
                    <span className="speaker-roll-topic">{speaker.topic}</span>
                    <h3 className="speaker-roll-name">{speaker.name}</h3>
                    <p className="speaker-roll-role">{speaker.role}</p>
                    <p className="speaker-roll-bio">{speaker.bio}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
