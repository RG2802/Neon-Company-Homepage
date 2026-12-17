import { useEffect, useState } from 'react';
import Section from './Section.jsx';
import Form from './Form.jsx';
import Icon from './Icon.jsx';
import { fetchReviews, submitReview } from '../api.js';

const reviewFields = [
  { name: 'name', label: 'Your name', required: true, autoComplete: 'name' },
  { name: 'company', label: 'Company', autoComplete: 'organization' },
  { name: 'email', label: 'Email (not shown publicly)', type: 'email', required: true, span: 2, autoComplete: 'email' },
  { name: 'message', label: 'Your experience working with Neon', type: 'textarea', required: true, span: 2, rows: 4 },
];

// 15. Only reviews approved by an admin are returned by the API, so nothing is invented.
export default function Reviews() {
  const [state, setState] = useState({ loading: true, reviews: [] });
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    let live = true;
    fetchReviews().then((res) => {
      if (live) setState({ loading: false, reviews: res.ok ? res.reviews : [] });
    });
    return () => { live = false; };
  }, []);

  return (
    <Section
      id="reviews"
      tone="tint"
      eyebrow="Trust"
      title="Trusted by Businesses Worldwide"
      intro="We only publish feedback from real clients and partners, after it has been reviewed by our team."
    >
      {state.reviews.length > 0 ? (
        <div className="grid grid--3">
          {state.reviews.map((r) => (
            <figure className="review" key={r.id}>
              <Icon name="Quote" size={26} />
              <blockquote>{r.message}</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                {r.company && <span>{r.company}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="empty reveal">
          <span className="card__icon card__icon--lg"><Icon name="MessageSquare" size={28} /></span>
          <h3>{state.loading ? 'Loading client feedback...' : 'Client feedback will appear here'}</h3>
          <p>
            We do not display invented testimonials. If you have worked with Neon as a client or business partner,
            we would value hearing about your experience.
          </p>
        </div>
      )}

      <div className="review-form reveal">
        {formOpen ? (
          <div className="review-form__box">
            <h3>Share your experience</h3>
            <Form
              idPrefix="review"
              fields={reviewFields}
              submit={submitReview}
              submitLabel="Submit Feedback"
              successTitle="Thank you for your feedback"
              successText="Your feedback was received. It will be published after review by our team."
            />
          </div>
        ) : (
          <button type="button" className="btn btn--outline-dark" onClick={() => setFormOpen(true)}>
            Share your experience <Icon name="ArrowRight" size={16} />
          </button>
        )}
      </div>
    </Section>
  );
}
