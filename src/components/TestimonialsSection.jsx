const testimonials = [
  {
    name: "Ravi & Friends",
    text: "Loved the concept! We actually felt like khaidis but in a luxury jail with crazy good mandi.",
  },
  {
    name: "Family Gang",
    text: "Kids enjoyed the prison theme, and the portion size was perfect for the whole family.",
  },
  {
    name: "Food Blogger",
    text: "Ambience, service, and mandi taste – all reel-worthy. Will definitely come back for more content.",
  },
];

function TestimonialsSection() {
  return (
    <section className="section section-alt" id="testimonials">
      <div className="section-header">
        <h2>What Our Prisoners Say</h2>
        <p>Early release is not an option. They keep coming back.</p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <div className="testimonial-card" key={t.name}>
            <p className="testimonial-text">“{t.text}”</p>
            <p className="testimonial-name">— {t.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;
