import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import { NAV, SERVICES } from '../data.js';
import { COMPANY } from '../config.js';

// 17
export default function Footer({ onQuote }) {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <Logo light />
          <p>
            Neon coordinates international export and import: sourcing, procurement, documentation,
            customs coordination, quality checks and freight by sea, air and land.
          </p>
          <button type="button" className="btn btn--primary" onClick={onQuote}>Request a Quote</button>
        </div>

        <nav aria-label="Footer navigation">
          <h4>Company</h4>
          <ul>
            {NAV.map((n) => <li key={n.id}><a href={n.href}>{n.label}</a></li>)}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h4>Services</h4>
          <ul>
            {SERVICES.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}
          </ul>
        </nav>

        <div>
          <h4>Contact</h4>
          <ul className="footer__contact">
            {COMPANY.email && <li><Icon name="Mail" size={16} /> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>}
            {COMPANY.phone && <li><Icon name="Phone" size={16} /> <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`}>{COMPANY.phone}</a></li>}
            {COMPANY.address && <li><Icon name="MapPin" size={16} /> {COMPANY.address}</li>}
            <li><Icon name="Send" size={16} /> <a href="#contact">Send us an enquiry online</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bar">
        <small>&copy; {year} Neon. All rights reserved.</small>
        <a href="#home" className="footer__top">Back to top <Icon name="ArrowUpRight" size={14} /></a>
      </div>
    </footer>
  );
}
