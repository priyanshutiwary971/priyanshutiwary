import { useEffect, useRef, useState } from 'react';
import './StaggeredMenu.css';

export default function StaggeredMenu({
  items = [],
  colors = ['#8f482b', '#d87842'],
  position = 'right',
  onMenuOpen,
  onMenuClose,
  closeOnClickAway = true,
  displayItemNumbering = true,
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector('a')?.focus();
    onMenuOpen?.();
    const closeOnEscape = event => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
      toggleRef.current?.focus();
      onMenuClose?.();
    };
  }, [open, onMenuOpen, onMenuClose]);

  const close = () => setOpen(false);

  return (
    <div className="staggered-menu" data-open={open ? 'true' : 'false'} data-position={position}>
      <button
        ref={toggleRef}
        className="sm-toggle"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="staggered-menu-panel"
        onClick={() => setOpen(value => !value)}
      >
        <span className="sm-toggle-label" aria-hidden="true">{open ? 'Close' : 'Menu'}</span>
        <span className="sm-icon" aria-hidden="true"><i/><i/></span>
      </button>

      <button
        type="button"
        className="sm-scrim"
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={close}
        hidden={!open && !closeOnClickAway}
      />

      <div className="sm-prelayers" aria-hidden="true">
        {colors.slice(0, 3).map((color, index) => <span key={`${color}-${index}`} style={{ backgroundColor: color, '--layer-index': index }}/>) }
      </div>

      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="sm-panel"
        aria-label="Site navigation"
        aria-hidden={!open}
        inert={!open}
      >
        <nav aria-label="Main navigation">
          <ul className="sm-panel-list" data-numbering={displayItemNumbering ? 'true' : undefined}>
            {items.map((item, index) => (
              <li className={`sm-panel-item-wrap${item.cta ? ' sm-panel-item-wrap--cta' : ''}`} key={item.label} style={{ '--item-index': index }}>
                <a
                  className="sm-panel-item"
                  href={item.link}
                  aria-label={item.ariaLabel || item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  onClick={close}
                >
                  <span className="sm-panel-item-label">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="sm-panel-location">Independent video editor · New Delhi, India</p>
      </aside>
    </div>
  );
}
