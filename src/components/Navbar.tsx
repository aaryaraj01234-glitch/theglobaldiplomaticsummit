import { NAV_LINKS } from '../data/summitData';

export function Navbar() {
  return (
    <nav>
      <a href="#home">
        <span className="nav-text">GDS</span>
      </a>
      <div className="nav-links">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={item.isCta ? 'nav-cta' : undefined}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
