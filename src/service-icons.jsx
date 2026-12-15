const drawings = {
  edit: <><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="m8.2 7.4 11 7.2M8.2 16.6 19 5.5M14 12l5.5 6.5"/></>,
  motion: <><path d="M4 5.5h16v13H4z"/><path d="m4 9 4-3.5M10 9l4-3.5M16 9l4-3.5M8 14h8M8 17h5"/></>,
  sound: <><path d="M3 10v4M7 6v12M11 9v6M15 4v16M19 8v8M22 10v4"/></>,
  color: <><path d="M12 3a9 9 0 1 0 0 18h1.2a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1H18a3 3 0 0 0 3-3c0-4.7-4-8.5-9-8.5Z"/><circle cx="7.5" cy="11" r=".8"/><circle cx="10" cy="7.5" r=".8"/><circle cx="15" cy="8" r=".8"/></>,
};

export function ServiceIcon({ name }) {
  return <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{drawings[name]}</svg>;
}
