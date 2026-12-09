import './rim-button.css';

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12H20M14 18L20 12L14 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function RimButton({ as: Element = 'button', white = false, withArrow = false, children, className = '', ...rest }) {
  const classes = ['dh-rim-button', white && 'dh-rim-button--white', className].filter(Boolean).join(' ');
  return (
    <Element className={classes} {...(Element === 'button' ? { type: 'button' } : {})} {...rest}>
      {children}
      {withArrow && arrow}
    </Element>
  );
}
