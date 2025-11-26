import { useState } from "react";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-logo">⛓️</span>
        <div>
          <h1 className="brand-name">KHAIDI MANDI</h1>
          <p className="brand-tagline">Jail Themed Mandi Restaurant</p>
        </div>
      </div>

      {/* Nav links – desktop + mobile dropdown */}
      <nav
        className={`navbar-links ${
          mobileOpen ? "navbar-links-mobile-open" : ""
        }`}
      >
        <a href="#menu" onClick={handleNavClick}>
          Menu
        </a>
        <a href="#experience" onClick={handleNavClick}>
          Jail Experience
        </a>
        <a href="#gallery" onClick={handleNavClick}>
          Gallery
        </a>
        <a href="#testimonials" onClick={handleNavClick}>
          Reviews
        </a>
        <a href="#contact" onClick={handleNavClick}>
          Contact
        </a>
      </nav>

      {/* Desktop CTA button */}
      <a href="#contact" className="navbar-cta">
        Book Your Cell
      </a>

      {/* Mobile hamburger button */}
      <button
        className={`navbar-menu-toggle ${
          mobileOpen ? "navbar-menu-toggle-open" : ""
        }`}
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
      </button>
    </header>
  );
}

export default Navbar;
