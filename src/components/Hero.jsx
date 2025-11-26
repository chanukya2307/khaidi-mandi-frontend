function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-label">WELCOME TO KHAIDI MANDI</p>
        <h2 className="hero-title">
          Serve Your Sentence
          <br />
          In Flavour.
        </h2>
        <p className="hero-subtitle">
          A jail-themed mandi experience where every plate is a crime of
          taste. Book your cell, lock the door, and enjoy royal mandi feasts
          with your gang.
        </p>

        <div className="hero-actions">
          <a href="#menu" className="btn primary">
            View Mandi Menu
          </a>
          <a href="#contact" className="btn secondary">
            Book a Cell
          </a>
        </div>

        <div className="hero-info">
          <div>
            <p className="hero-info-label">Timings</p>
            <p>12:00 PM – 11:00 PM</p>
          </div>
          <div>
            <p className="hero-info-label">Location</p>
            <p>Near Central Jail, Your City</p>
          </div>
          <div>
            <p className="hero-info-label">Special</p>
            <p>Family Prison Cells · XL Mandi Platters</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
