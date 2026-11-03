import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/summitData';

const ALL_SECTION_LINKS = [
  { label: 'Home', href: '#home', isCta: false },
  { label: 'About', href: '#about', isCta: false },
  { label: 'Workshop', href: '#workshop', isCta: false },
  { label: 'Team', href: '#team', isCta: false },
  { label: 'FAQs', href: '#faq', isCta: false },
  { label: 'Register', href: '#contact', isCta: false },
  { label: 'Contact ↗', href: '#contact', isCta: true },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <nav ref={navRef}>
      <a href="#home" onClick={() => setMenuOpen(false)}>
        <span className="nav-text">GDS</span>
      </a>
      <div className="nav-right">
        <div className="nav-links">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href === '#register' ? '#contact' : item.href}
              className={item.isCta ? 'nav-cta' : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          className={`nav-burger ${menuOpen ? 'open' : ''}`}
          aria-label="Toggle sections menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {menuOpen && (
        <div className="nav-dropdown" role="menu">
          {ALL_SECTION_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              role="menuitem"
              className={item.isCta ? 'nav-dropdown-cta' : 'nav-dropdown-link'}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
