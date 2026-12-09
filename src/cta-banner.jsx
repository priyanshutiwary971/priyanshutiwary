import './cta-banner.css';

export function CtaBanner({ title, text, action, other, otherHref = '#highlight', notes = [], id = 'contact' }) {
  return (
    <section className="dh-cta" id={id} aria-labelledby={`${id}-title`}>
      <div className="dh-cta-panel">
        <div className="dh-cta-fill" aria-hidden="true" />
        <div className="dh-cta-text">
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="dh-cta-actions">
          {action}
          {other && <a className="dh-cta-other" href={otherHref}>{other}</a>}
        </div>
        {notes.length > 0 && (
          <p className="dh-cta-note">
            {notes.map((note, index) => <span key={note}>{index > 0 && <i aria-hidden="true" />}{note}</span>)}
          </p>
        )}
      </div>
    </section>
  );
}
