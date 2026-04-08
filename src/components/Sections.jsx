import { Link } from 'react-router-dom';

export function Hero({ title, text, ctaPrimary, ctaSecondary }) {
  return (
    <section className="hero">
      <div className="container">
        <p className="eyebrow">Transformation numérique institutionnelle</p>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        <div className="cta-row">
          {ctaPrimary && (
            <Link className="btn btn-primary" to={ctaPrimary.to}>
              {ctaPrimary.label}
            </Link>
          )}
          {ctaSecondary && (
            <Link className="btn btn-secondary" to={ctaSecondary.to}>
              {ctaSecondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function Section({ title, intro, children }) {
  return (
    <section className="section">
      <div className="container">
        {title && <h2>{title}</h2>}
        {intro && <p className="section-intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function CardGrid({ items }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <article className="card" key={item.title}>
          <h3>{item.title}</h3>
          {item.text && <p>{item.text}</p>}
          {item.points && (
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}
