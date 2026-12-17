import { useEffect, useState } from 'react';
import WorldMap from './WorldMap.jsx';
import Icon from './Icon.jsx';
import Form from './Form.jsx';
import { SLIDES, MODES } from '../data.js';
import { submitEnquiry } from '../api.js';

const shipmentFields = [
  { name: 'origin', label: 'From', placeholder: 'City or country', required: true },
  { name: 'destination', label: 'To', placeholder: 'City or country', required: true },
  {
    name: 'mode', label: 'Transport mode', type: 'segment', default: 'sea', span: 2,
    options: MODES.map((m) => ({ value: m.id, label: m.label, icon: m.icon })),
  },
  {
    name: 'direction', label: 'Trade direction', type: 'segment', default: 'export', span: 2,
    options: [{ value: 'export', label: 'Export' }, { value: 'import', label: 'Import' }],
  },
  { name: 'cargo', label: 'Cargo', placeholder: 'e.g. 20 ft container of textiles', required: true, span: 2 },
  { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email' },
];

export default function Hero({ onQuote }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 7000);
    return () => clearInterval(t);
  }, [paused]);

  const go = (i) => setIndex((i + SLIDES.length) % SLIDES.length);

  return (
    <section id="home" className="hero" aria-roledescription="carousel" aria-label="Neon overview">
      <div className="hero__map" aria-hidden="true"><WorldMap /></div>

      <div className="container hero__grid">
        <div className="hero__copy" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="hero__slides" aria-live={paused ? 'polite' : 'off'}>
            {SLIDES.map((s, i) => (
              <div
                key={s.title}
                className={`hero__slide ${i === index ? 'is-active' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${SLIDES.length}`}
                aria-hidden={i !== index}
              >
                <p className="eyebrow">{s.eyebrow}</p>
                <h1>{s.title}</h1>
                <p className="hero__text">{s.text}</p>
                <ul className="chips" aria-label="Highlights">
                  {s.chips.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="hero__actions">
            <button type="button" className="btn btn--primary btn--lg" onClick={onQuote}>
              Get a Free Quote <Icon name="ArrowRight" size={18} />
            </button>
            <a className="btn btn--outline btn--lg" href="#services">Explore Services</a>
          </div>

          <div className="hero__controls">
            <button type="button" className="icon-btn" onClick={() => go(index - 1)} aria-label="Previous slide"><Icon name="ChevronLeft" size={18} /></button>
            <div className="dots">
              {SLIDES.map((s, i) => (
                <button key={s.title} type="button" className={i === index ? 'is-active' : ''} aria-label={`Go to slide ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} />
              ))}
            </div>
            <button type="button" className="icon-btn" onClick={() => go(index + 1)} aria-label="Next slide"><Icon name="ChevronRight" size={18} /></button>
            <button type="button" className="icon-btn" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
              <Icon name={paused ? 'Play' : 'Pause'} size={16} />
            </button>
          </div>
        </div>

        <aside className="panel" id="shipment" aria-labelledby="panel-title">
          <div className="panel__head">
            <h2 id="panel-title">Plan Your Shipment</h2>
            <p>Tell us what you are moving and we will reply with the next steps.</p>
          </div>
          <Form
            idPrefix="ship"
            compact
            fields={shipmentFields}
            submit={(v) => submitEnquiry({ kind: 'shipment', ...v })}
            submitLabel="Request Quote"
            successTitle="Enquiry received"
            successText="Thank you. Our team will review your shipment details and contact you by email."
          />
        </aside>
      </div>

      <div className="container modes" aria-label="Transportation options">
        {MODES.map((m) => (
          <div className="mode" key={m.id}>
            <span className="mode__icon"><Icon name={m.icon} size={22} /></span>
            <div>
              <strong>{m.label} Freight</strong>
              <small>{m.text}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
