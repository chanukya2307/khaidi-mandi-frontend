function ContactSection() {
  return (
    <section className="section" id="contact">
      <div className="section-header">
        <h2>Book Your Cell</h2>
        <p>
          Reserve your table, plan a gang meetup, or host a birthday behind
          bars. We’ll confirm your booking shortly.
        </p>
      </div>

      <div className="contact-grid">
        <form className="booking-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="Enter your name" />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" placeholder="Enter your phone" />
          </div>
          <div className="form-group">
            <label>Number of Prisoners</label>
            <input type="number" min="1" placeholder="e.g. 4" />
          </div>
          <div className="form-group">
            <label>Date & Time</label>
            <input type="datetime-local" />
          </div>
          <div className="form-group">
            <label>Special Request</label>
            <textarea placeholder="Birthday setup, surprise entry, etc." />
          </div>

          <button type="button" className="btn primary" disabled>
            Submit Booking (Backend Coming Soon)
          </button>
          <p className="section-note">
            In the next phase, this will send your booking to our server and
            notify the restaurant team.
          </p>
        </form>

        <div className="contact-info">
          <h3>Contact & Location</h3>
          <p>
            <strong>Address:</strong> Near Central Jail, Main Road, Your City
          </p>
          <p>
            <strong>Phone:</strong> +91-98765 43210
          </p>
          <p>
            <strong>WhatsApp:</strong> +91-98765 43210
          </p>
          <p>
            <strong>Timings:</strong> 12:00 PM – 11:00 PM (All Days)
          </p>

          <div className="map-placeholder">
            Google Map Embed (to be added)
          </div>

          <a href="https://wa.me/919876543210" className="btn secondary">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
