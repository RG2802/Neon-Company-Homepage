import Section from './Section.jsx';
import Icon from './Icon.jsx';
import {
  SERVICES, PRODUCTS, PROCUREMENT, WHY_PROCUREMENT, DOCS, CUSTOMS, QUALITY,
  CHAIN, STEPS, WAREHOUSING, NETWORK, WHY_NEON,
} from '../data.js';

/** Reusable grid of icon cards. */
function CardGrid({ items, cols = 3, tone }) {
  return (
    <div className={`grid grid--${cols} ${tone ? `cards--${tone}` : ''}`}>
      {items.map((it, i) => (
        <article className="card reveal" style={{ '--d': `${(i % cols) * 70}ms` }} key={it.title}>
          <span className="card__icon"><Icon name={it.icon} /></span>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </article>
      ))}
    </div>
  );
}

// 3
export function Services() {
  return (
    <Section
      id="services"
      eyebrow="What we do"
      title="Our Comprehensive Services"
      intro="Every service can be booked on its own or combined into a single managed shipment."
    >
      <div className="grid grid--3 services">
        {SERVICES.map((s, i) => (
          <article className="service reveal" style={{ '--d': `${(i % 3) * 70}ms` }} key={s.title}>
            <span className="card__icon card__icon--lg"><Icon name={s.icon} size={28} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul className="ticks">
              {s.points.map((p) => <li key={p}><Icon name="Check" size={16} /> {p}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

// 4
export function Products({ onQuote }) {
  return (
    <Section
      id="products"
      tone="tint"
      eyebrow="Product portfolio"
      title="Explore Our Global Product Portfolio"
      intro="Tell us the category and specification. We source from suppliers that fit and handle the trade from there."
    >
      <div className="grid grid--4">
        {PRODUCTS.map((p, i) => (
          <article className="product reveal" style={{ '--d': `${(i % 4) * 60}ms` }} key={p.title}>
            <span className="card__icon"><Icon name={p.icon} /></span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <button type="button" className="link-btn" onClick={() => onQuote({ category: p.title })}>
              Request a quote <Icon name="ArrowUpRight" size={16} />
            </button>
          </article>
        ))}
      </div>
    </Section>
  );
}

// 5
export function Procurement() {
  return (
    <Section
      id="procurement"
      eyebrow="Procurement"
      title="Procurement Solutions"
      intro="Buying internationally is easier with someone who manages suppliers, prices and purchase orders alongside you."
    >
      <CardGrid items={PROCUREMENT} cols={3} />
    </Section>
  );
}

// 6
export function WhyProcurement() {
  return (
    <Section id="why-procurement" tone="dark" eyebrow="Our approach" title="Why Choose Our Procurement Network?">
      <div className="split">
        <div className="split__lead reveal">
          <p>
            A procurement network is only useful if you can trust the information it gives you. We focus on
            clear supplier details, honest comparison and written communication at every stage.
          </p>
        </div>
        <ul className="feature-list">
          {WHY_PROCUREMENT.map((w, i) => (
            <li className="reveal" style={{ '--d': `${i * 60}ms` }} key={w.title}>
              <span className="card__icon card__icon--ghost"><Icon name={w.icon} /></span>
              <div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

// 7
export function Documentation() {
  return (
    <Section
      id="documentation"
      tone="tint"
      eyebrow="Paperwork, handled"
      title="Documentation and Compliance"
      intro="Incorrect or missing paperwork is a common reason for delays. We help prepare and check the documents your shipment needs."
    >
      <CardGrid items={DOCS} cols={3} />
    </Section>
  );
}

// 8
export function Customs() {
  return (
    <Section
      id="customs"
      eyebrow="Customs"
      title="Customs and Trade Compliance"
      intro="Rules differ by country, product and route. We help you understand what applies before cargo moves."
    >
      <CardGrid items={CUSTOMS} cols={3} />
      <p className="note reveal">
        <Icon name="Scale" size={18} /> Duty rates, taxes and restrictions vary by country and product code. Our guidance supports your planning and does not replace advice from a licensed customs broker or legal adviser.
      </p>
    </Section>
  );
}

// 9
export function Quality() {
  return (
    <Section
      id="quality"
      tone="tint"
      eyebrow="Quality assurance"
      title="Quality Assurance"
      intro="Problems are cheapest to fix before goods leave the supplier. Quality checks are built into the process."
    >
      <CardGrid items={QUALITY} cols={3} />
    </Section>
  );
}

// 10
export function SupplyChain() {
  return (
    <Section
      id="supply-chain"
      tone="dark"
      eyebrow="One partner, every step"
      title="End-to-End Logistics Supply Chain Operations"
      intro="From the first supplier search to final delivery, each stage is coordinated so nothing falls between parties."
    >
      <ol className="chain">
        {CHAIN.map((c, i) => (
          <li className="chain__item reveal" style={{ '--d': `${i * 60}ms` }} key={c.title}>
            <span className="chain__num">{String(i + 1).padStart(2, '0')}</span>
            <span className="chain__icon"><Icon name={c.icon} size={24} /></span>
            <span className="chain__title">{c.title}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

// 11
export function Process() {
  return (
    <Section
      id="process"
      eyebrow="How it works"
      title="How Neon Global Trade Works"
      intro="A simple six-step path from first enquiry to repeat business."
    >
      <ol className="timeline">
        {STEPS.map((s, i) => (
          <li className="timeline__step reveal" style={{ '--d': `${i * 50}ms` }} key={s.title}>
            <span className="timeline__dot">{String(i + 1).padStart(2, '0')}</span>
            <div className="timeline__body">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

// 12
export function Warehousing() {
  return (
    <Section
      id="warehousing"
      tone="tint"
      eyebrow="Storage and distribution"
      title="Warehousing and Distribution"
      intro="Safe storage and organised dispatch keep your cargo moving between arrival and final delivery."
    >
      <CardGrid items={WAREHOUSING} cols={3} />
    </Section>
  );
}

// 13
export function Network({ onPartner }) {
  return (
    <Section
      id="network"
      tone="dark"
      eyebrow="Global network"
      title="Global Buyers and Suppliers"
      intro="Neon works with buyers who need dependable supply and suppliers who want organised access to new markets."
    >
      <div className="grid grid--3">
        {NETWORK.map((n, i) => (
          <article className="network reveal" style={{ '--d': `${i * 70}ms` }} key={n.title}>
            <span className="card__icon card__icon--ghost card__icon--lg"><Icon name={n.icon} size={28} /></span>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
            <button type="button" className="btn btn--outline" onClick={() => onPartner(n.role)}>
              {n.cta} <Icon name="ArrowRight" size={16} />
            </button>
          </article>
        ))}
      </div>
      <div className="network__cta reveal">
        <p>Looking to buy or sell something specific?</p>
        <button type="button" className="btn btn--primary" onClick={() => onPartner('buyer', 'trade')}>
          Submit a Buyer or Supplier Enquiry
        </button>
      </div>
    </Section>
  );
}

// 14
export function WhyNeon() {
  return (
    <Section
      id="about"
      eyebrow="About Neon"
      title="Why Businesses Choose Neon"
      intro="Neon is an export and import coordination business. We aim to make international trade understandable, organised and accountable."
    >
      <CardGrid items={WHY_NEON} cols={3} />
    </Section>
  );
}
