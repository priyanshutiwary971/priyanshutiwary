import './review-wall.css';

// Short excerpts from video-editing reviews on Priyanshu's Fiverr profile.
const reviews = [
  'Very easy to work with',
  'Exactly what I’m looking for',
  'Great work!',
  'Perfect for what I need',
  'Great video reels; did exactly what I asked',
  'Great work! Many thanks!',
  'Amazing as usual',
  'Listen to every detail and delivers on time',
  'Great work, coming back for more soon',
  'Very satisfied with the project',
  'Solid freelancer; I’ll be returning',
  'Outstanding video editing work',
  'Very proactive, creative, patient and helpful',
  'Understood the requirements and the vision',
  'Fantastic work. Really great work.',
  'Top tier experience',
  'The final video is perfect',
  'His work is on the next level',
  'Always a great job',
  'Amazing work, fast delivery',
  'Absolutely outstanding work!',
  'Fast, quality work',
  'Excellent work, love it',
  'Great editor and professional communicator',
  'Great result and communication',
  'Always understands what clients want',
  'Amazing job, I love the edit style',
  'High quality and creative',
  'Very helpful and created a great video',
  'This guy always does great work',
];

function ReviewCard({ text }) {
  return (
    <article className="dh-rwall-card">
      <div className="dh-rwall-meta">
        <span className="dh-rwall-platform">Fiverr review</span>
        <span className="dh-rwall-stars" aria-label="5 out of 5 stars">★★★★★</span>
      </div>
      <p className="dh-rwall-text">“{text}”</p>
    </article>
  );
}

export function ReviewWall() {
  return (
    <section className="dh-rwall section-pad" id="clients" aria-labelledby="clients-title">
      <div className="dh-rwall-head">
        <div className="dh-rwall-title-block">
          <span className="dh-rwall-kicker">From the Fiverr profile</span>
          <div className="dh-rwall-title-row">
            <h2 id="clients-title">Client feedback</h2>
            <div className="dh-rwall-rating" aria-label="5 out of 5 average across 346 Fiverr reviews">
              <span className="dh-rwall-rating-stars" aria-hidden="true">★★★★★</span>
              <strong>5.0 <small>/ 5</small></strong>
              <span>346 reviews</span>
            </div>
          </div>
        </div>
      </div>
      <div className="dh-rwall-window">
        <ul className="dh-rwall-list" aria-label="Selected Fiverr video-editing review excerpts">
          {reviews.map((text, index) => (
            <li key={`review-${index}`}><ReviewCard text={text} /></li>
          ))}
          {reviews.map((text, index) => (
            <li key={`review-copy-${index}`} aria-hidden="true"><ReviewCard text={text} /></li>
          ))}
        </ul>
      </div>
      <p className="dh-rwall-note">A selection of feedback from completed video projects.</p>
    </section>
  );
}
