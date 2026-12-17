export default function Section({ id, tone = 'light', eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`section section--${tone} ${className}`} aria-labelledby={id ? `${id}-title` : undefined}>
      <div className="container">
        {(eyebrow || title) && (
          <header className="section__head reveal">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h2 id={id ? `${id}-title` : undefined}>{title}</h2>
            {intro && <p className="section__intro">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
