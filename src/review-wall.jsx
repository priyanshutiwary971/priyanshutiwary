import './review-wall.css';

function ReviewCard({ review }) {
  const Tag = review.href ? 'a' : 'article';
  return (
    <Tag className="dh-rwall-card" {...(review.href ? { href: review.href, target: '_blank', rel: 'noopener noreferrer' } : {})}>
      <span className="dh-rwall-who">
        {review.avatar && <img src={review.avatar} alt="" width="36" height="36" />}
        <span>
          <strong>{review.name}</strong>
          {review.handle && <small>{review.handle.startsWith('@') ? review.handle : `@${review.handle}`}</small>}
        </span>
        {review.href && <span className="dh-rwall-source" aria-label="Opens the original testimonial">↗</span>}
      </span>
      <span className="dh-rwall-text">{review.text}</span>
    </Tag>
  );
}

export function ReviewWall({ items = [] }) {
  return (
    <section className="dh-rwall section-pad" id="clients" aria-labelledby="clients-title">
      <div className="dh-rwall-head">
        <h2 id="clients-title">Client testimonials</h2>
      </div>
      {items.length > 0 && (
        <ul className="dh-rwall-list">
          {items.map((review, index) => (
            <li key={review.id ?? `${review.name}-${index}`}><ReviewCard review={review} /></li>
          ))}
        </ul>
      )}
    </section>
  );
}
