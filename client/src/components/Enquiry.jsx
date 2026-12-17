import Form from './Form.jsx';
import Icon from './Icon.jsx';
import { PRODUCT_CATEGORIES } from '../data.js';
import { submitEnquiry } from '../api.js';

const person = [
  { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email' },
  { name: 'company', label: 'Company', autoComplete: 'organization' },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel' },
];

const direction = {
  name: 'direction', label: 'I want to', type: 'select', required: true,
  options: [{ value: 'export', label: 'Export goods' }, { value: 'import', label: 'Import goods' }],
};

const TABS = {
  quote: {
    label: 'Request a Business Quote',
    short: 'Quote',
    fields: [
      ...person,
      { name: 'category', label: 'Product category', type: 'select', required: true, options: PRODUCT_CATEGORIES },
      { name: 'quantity', label: 'Estimated quantity', placeholder: 'e.g. 500 units, 2 containers' },
      { name: 'destination', label: 'Destination country', span: 2 },
      { name: 'message', label: 'Requirement details', type: 'textarea', required: true, span: 2, placeholder: 'Specifications, target price, delivery timeline' },
    ],
    submitLabel: 'Request Quote',
    success: 'Your quote request was received. We will review it and reply by email.',
  },
  partner: {
    label: 'Become a Business Partner',
    short: 'Partner',
    fields: [
      ...person,
      {
        name: 'role', label: 'Partnership type', type: 'select', required: true,
        options: [{ value: 'buyer', label: 'Buyer' }, { value: 'supplier', label: 'Supplier' }, { value: 'logistics', label: 'Logistics or service partner' }],
      },
      { name: 'country', label: 'Country', required: true },
      { name: 'categories', label: 'Product categories or services', span: 2 },
      { name: 'message', label: 'About your business', type: 'textarea', span: 2 },
    ],
    submitLabel: 'Submit Partnership Request',
    success: 'Thank you for your interest in partnering with Neon. Our team will contact you.',
  },
  trade: {
    label: 'Submit Import / Export Enquiry',
    short: 'Import / Export',
    fields: [
      ...person,
      direction,
      { name: 'product', label: 'Product', required: true, placeholder: 'What do you want to trade?' },
      { name: 'origin', label: 'Origin country' },
      { name: 'destination', label: 'Destination country' },
      { name: 'message', label: 'Details', type: 'textarea', required: true, span: 2, placeholder: 'Volumes, timelines, documents you already have' },
    ],
    submitLabel: 'Submit Enquiry',
    success: 'Your enquiry was received. We will come back to you with the next steps.',
  },
  contact: {
    label: 'Contact Neon',
    short: 'Contact',
    fields: [
      ...person.slice(0, 2),
      { name: 'subject', label: 'Subject', span: 2 },
      { name: 'message', label: 'Message', type: 'textarea', required: true, span: 2 },
    ],
    submitLabel: 'Send Message',
    success: 'Your message was sent. We will reply by email.',
  },
};

// 16
export default function Enquiry({ tab, prefill, onTab }) {
  const spec = TABS[tab];

  return (
    <section id="contact" className="section section--cta" aria-labelledby="contact-title">
      <div className="cta__glow" aria-hidden="true" />
      <div className="container cta">
        <div className="cta__copy reveal">
          <p className="eyebrow">Get started</p>
          <h2 id="contact-title">Ready to Start Your Global Trade Journey?</h2>
          <p>
            Choose the option that matches what you need. Every submission is stored securely and reviewed by our team,
            and we reply to the email address you provide.
          </p>
          <ul className="cta__points">
            <li><Icon name="Check" size={18} /> Written quotations with clear terms</li>
            <li><Icon name="Check" size={18} /> One point of contact for your enquiry</li>
            <li><Icon name="Check" size={18} /> No obligation to proceed</li>
          </ul>
        </div>

        <div className="cta__panel reveal">
          <div className="tabs" role="tablist" aria-label="Enquiry type">
            {Object.entries(TABS).map(([key, t]) => (
              <button
                key={key}
                id={`tab-${key}`}
                role="tab"
                type="button"
                aria-selected={tab === key}
                aria-controls="enquiry-panel"
                className={tab === key ? 'is-active' : ''}
                onClick={() => onTab(key)}
              >
                {t.short}
              </button>
            ))}
          </div>
          <div id="enquiry-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
            <h3 className="cta__panel-title">{spec.label}</h3>
            {/* key forces a fresh form (and prefill) when the tab or prefill changes */}
            <Form
              key={`${tab}-${JSON.stringify(prefill)}`}
              idPrefix={`enq-${tab}`}
              fields={spec.fields}
              initial={prefill}
              submit={(v) => submitEnquiry({ kind: tab, ...v })}
              submitLabel={spec.submitLabel}
              successTitle="Thank you"
              successText={spec.success}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
