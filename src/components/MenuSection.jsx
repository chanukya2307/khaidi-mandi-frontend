const mandiItems = [
  {
    name: "Khaidi Signature Mandi",
    desc: "Mixed grilled chicken, mutton, and prawns served on fragrant mandi rice.",
    tag: "Best Seller",
    serves: "3–4 prisoners",
  },
  {
    name: "Solitary Chicken Mandi",
    desc: "Juicy grilled chicken with special jail masala on mandi rice.",
    tag: "Spicy",
    serves: "2 prisoners",
  },
  {
    name: "VIP Cell Mutton Mandi",
    desc: "Tender mutton pieces slow-cooked with Arabic spices.",
    tag: "Limited",
    serves: "4–5 prisoners",
  },
  {
    name: "Gangster XL Mandi",
    desc: "A giant platter for the whole gang with chicken, mutton & prawns.",
    tag: "Party",
    serves: "6–8 prisoners",
  },
];

function MenuSection() {
  return (
    <section className="section" id="menu">
      <div className="section-header">
        <h2>Mandi Menu</h2>
        <p>
          Choose your crime. Each mandi platter is crafted with Arabic spices,
          long-grain rice, and our secret jail marinade.
        </p>
      </div>

      <div className="menu-grid">
        {mandiItems.map((item) => (
          <div className="menu-card" key={item.name}>
            <div className="menu-card-header">
              <h3>{item.name}</h3>
              <span className="menu-tag">{item.tag}</span>
            </div>
            <p className="menu-desc">{item.desc}</p>
            <p className="menu-serves">{item.serves}</p>
            <button className="btn ghost">Add to Order (Coming Soon)</button>
          </div>
        ))}
      </div>

      <p className="section-note">
        *More starters, desserts, and mocktails will be added to the full
        digital menu in the next phase.
      </p>
    </section>
  );
}

export default MenuSection;
