function GallerySection() {
  // Replace these with real image URLs or local images later
  const items = [
    { label: "Signature Mandi Platter" },
    { label: "Prison Cell Dining" },
    { label: "Mugshot Photo Corner" },
    { label: "Family Gang Feast" },
  ];

  return (
    <section className="section" id="gallery">
      <div className="section-header">
        <h2>Gallery</h2>
        <p>
          A sneak peek into the crime scene. Replace these blocks with real
          photos in production.
        </p>
      </div>

      <div className="gallery-grid">
        {items.map((item) => (
          <div className="gallery-card" key={item.label}>
            <div className="gallery-image-placeholder" />
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default GallerySection;
