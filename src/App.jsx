import { useState } from "react";
import "./App.css";

const FRAGRANCES = [
  {
    id: "kayali",
    name: "Kayali Marshmallow",
    subtitle: "Vanilla · Musk · Sugar",
    description:
      "A cloud of spun sugar and warm vanilla that wraps around you like a whispered secret. Soft, addictive, impossibly tender — the scent of something half-remembered from a dream.",
    color: "#f5e6d3",
    accent: "#c9956a",
  },
  {
    id: "prada",
    name: "Prada Paradoxe EDP",
    subtitle: "Neroli · Amber · Musk",
    description:
      "A paradox made flesh — raw neroli blossoms crushed against warm amber skin. Modern yet eternal, structured yet free. The scent of a woman who contains multitudes.",
    color: "#e8e0f0",
    accent: "#8b6fa0",
  },
  {
    id: "labelle",
    name: "La Belle",
    subtitle: "Pear · Jasmine · Vanilla",
    description:
      "Sunlit orchards give way to jasmine at dusk — a sensual journey from innocence to desire. Sweet but never simple, like the first chapter of a story you cannot put down.",
    color: "#fde8ec",
    accent: "#c4607a",
  },
  {
    id: "libre",
    name: "Libre YSL",
    subtitle: "Lavender · Orange Blossom · Musk",
    description:
      "Freedom distilled into fragrance. Lavender fields meet the warmth of Moroccan orange blossoms — a duality of femininity and strength, rebellion dressed in florals.",
    color: "#fff3e0",
    accent: "#d48b2e",
  },
  {
    id: "baccarat",
    name: "Baccarat Rouge 540",
    subtitle: "Saffron · Cedar · Ambergris",
    description:
      "Liquid crystal and sacred fire. Saffron glows like embers beneath cedarwood smoke, with ambergris that clings to skin like a private ritual only you can smell.",
    color: "#fef3e2",
    accent: "#b8722a",
  },
];

const BOTTLES = [
  {
    id: "orbit",
    name: "Orbit",
    shape: "Round · Gold Cap",
    img: "/bottles/bottle1.jpg",
    description: "Circular, planetary. A full moon in your palm.",
  },
  {
    id: "apothecary",
    name: "Apothecary",
    shape: "Tall · Black Pump",
    img: "/bottles/bottle2.jpg",
    description: "Clinical elegance. A modernist statement.",
  },
  {
    id: "cylinder",
    name: "Cylinder Duo",
    shape: "Cylindrical · Silver Pump",
    img: "/bottles/bottle3.jpg",
    description: "Architectural precision in two scales.",
  },
  {
    id: "ribbed",
    name: "Ribbed Column",
    shape: "Textured · Black Cap",
    img: "/bottles/bottle4.jpg",
    description: "Sculptural ridges. A tactile obsession.",
  },
];

const PRICE = 35;

function FragranceCard({ frag, selected, onSelect }) {
  return (
    <div
      className={`fragrance-card ${selected ? "selected" : ""}`}
      style={{ "--frag-color": frag.color, "--frag-accent": frag.accent }}
      onClick={() => onSelect(frag.id)}
    >
      <div className="frag-bg" />
      <div className="frag-content">
        <div className="frag-header">
          <span className="frag-subtitle">{frag.subtitle}</span>
          <h3 className="frag-name">{frag.name}</h3>
        </div>
        <p className="frag-description">{frag.description}</p>
        <div className="frag-footer">
          <span className="frag-volume">30 ml · {PRICE} DH</span>
          <div className={`frag-selector ${selected ? "active" : ""}`}>
            {selected ? "✓ Selected" : "Select"}
          </div>
        </div>
      </div>
    </div>
  );
}

function BottleCard({ bottle, selected, onSelect }) {
  return (
    <div
      className={`bottle-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(bottle.id)}
    >
      <div className="bottle-img-wrap">
        <img src={bottle.img} alt={bottle.name} className="bottle-img" />
        <div className="bottle-overlay" />
      </div>
      <div className="bottle-info">
        <h4 className="bottle-name">{bottle.name}</h4>
        <span className="bottle-shape">{bottle.shape}</span>
        <p className="bottle-desc">{bottle.description}</p>
        <div className={`bottle-selector ${selected ? "active" : ""}`}>
          {selected ? "✓ Chosen" : "Choose"}
        </div>
      </div>
    </div>
  );
}

function PerfumeBuilder({ index, onUpdate, onRemove }) {
  const [fragrance, setFragrance] = useState(null);
  const [bottle, setBottle] = useState(null);
  const [qty, setQty] = useState(1);

  const handleFrag = (id) => {
    const f = id === fragrance ? null : id;
    setFragrance(f);
    onUpdate(index, { fragrance: f, bottle, qty });
  };

  const handleBottle = (id) => {
    const b = id === bottle ? null : id;
    setBottle(b);
    onUpdate(index, { fragrance, bottle: b, qty });
  };

  const handleQty = (val) => {
    const q = Math.max(1, val);
    setQty(q);
    onUpdate(index, { fragrance, bottle, qty: q });
  };

  const selectedFrag = FRAGRANCES.find((f) => f.id === fragrance);
  const selectedBottle = BOTTLES.find((b) => b.id === bottle);

  return (
    <div className="builder-section">
      <div className="builder-header">
        <div className="builder-number">
          <span>{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h2 className="builder-title">Compose Your Parfum</h2>
        {index > 0 && (
          <button className="remove-btn" onClick={() => onRemove(index)}>
            Remove
          </button>
        )}
      </div>

      <div className="step">
        <div className="step-label">
          <span className="step-num">I.</span> Choose your Fragrance
        </div>
        <div className="fragrances-grid">
          {FRAGRANCES.map((f) => (
            <FragranceCard
              key={f.id}
              frag={f}
              selected={fragrance === f.id}
              onSelect={handleFrag}
            />
          ))}
        </div>
      </div>

      <div className="step">
        <div className="step-label">
          <span className="step-num">II.</span> Choose your Bottle
        </div>
        <div className="bottles-grid">
          {BOTTLES.map((b) => (
            <BottleCard
              key={b.id}
              bottle={b}
              selected={bottle === b.id}
              onSelect={handleBottle}
            />
          ))}
        </div>
      </div>

      {selectedFrag && selectedBottle && (
        <div className="composition-preview" style={{ "--frag-accent": selectedFrag.accent }}>
          <div className="composition-inner">
            <span className="composition-label">Your Composition</span>
            <div className="composition-details">
              <span className="comp-frag">{selectedFrag.name}</span>
              <span className="comp-sep">·</span>
              <span className="comp-bottle">{selectedBottle.name} Bottle</span>
            </div>
            <div className="qty-row">
              <span className="qty-label">Quantity</span>
              <div className="qty-control">
                <button onClick={() => handleQty(qty - 1)}>−</button>
                <span>{qty}</span>
                <button onClick={() => handleQty(qty + 1)}>+</button>
              </div>
              <span className="comp-price">{qty * PRICE} DH</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OrderSummary({ items, onSubmit, submitting, submitted }) {
  const [form, setForm] = useState({ name: "", phone: "", city: "" });
  const [errors, setErrors] = useState({});

  const validItems = items.filter((i) => i.fragrance && i.bottle);
  const total = validItems.reduce((sum, i) => sum + i.qty * PRICE, 0);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim()) e.phone = "Phone is required";
    if (!form.city.trim()) e.city = "City is required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    onSubmit({ ...form, items: validItems, total });
  };

  if (submitted) {
    return (
      <div className="order-summary success-state">
        <div className="success-icon">✦</div>
        <h3>Order Received</h3>
        <p>Thank you, {form.name}. Your parfum compositions are being prepared. We'll contact you soon.</p>
      </div>
    );
  }

  return (
    <div className="order-summary">
      <h2 className="summary-title">Your Order</h2>

      {validItems.length === 0 ? (
        <p className="empty-note">Complete at least one composition to proceed.</p>
      ) : (
        <>
          <div className="summary-items">
            {validItems.map((item, i) => {
              const f = FRAGRANCES.find((x) => x.id === item.fragrance);
              const b = BOTTLES.find((x) => x.id === item.bottle);
              return (
                <div key={i} className="summary-item">
                  <div>
                    <span className="si-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="si-name">{f?.name}</span>
                    <span className="si-bottle">· {b?.name}</span>
                  </div>
                  <div className="si-right">
                    <span className="si-qty">× {item.qty}</span>
                    <span className="si-price">{item.qty * PRICE} DH</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>{total} DH</span>
          </div>

          <div className="customer-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Yasmine El Amrani"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={errors.name ? "error" : ""}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="+212 6XX XXX XXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={errors.phone ? "error" : ""}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                placeholder="Casablanca"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={errors.city ? "error" : ""}
              />
              {errors.city && <span className="field-error">{errors.city}</span>}
            </div>
          </div>

          <button
            className="submit-btn"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Place Order"}
          </button>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [builders, setBuilders] = useState([{ fragrance: null, bottle: null, qty: 1 }]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwVe4eYacTE6-XQX0Va9t_oaCCuP_PFdLMWiM83WWhVJ-C799lhLKZKFJ3YBtFxH3bT/exec";

  const updateBuilder = (index, data) => {
    setBuilders((prev) => {
      const next = [...prev];
      next[index] = data;
      return next;
    });
  };

  const removeBuilder = (index) => {
    setBuilders((prev) => prev.filter((_, i) => i !== index));
  };

  const addBuilder = () => {
    setBuilders((prev) => [...prev, { fragrance: null, bottle: null, qty: 1 }]);
  };

  const handleSubmit = async ({ name, phone, city, items, total }) => {
    setSubmitting(true);
    try {
      const payload = {
        name,
        phone,
        city,
        total,
        timestamp: new Date().toISOString(),
        items: items.map((item) => ({
          fragrance: FRAGRANCES.find((f) => f.id === item.fragrance)?.name,
          bottle: BOTTLES.find((b) => b.id === item.bottle)?.name,
          quantity: item.qty,
          price: item.qty * PRICE,
        })),
      };

      await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app">
      {/* Hero */}
      <header className="hero">
        <div className="hero-bg">
          <div className="hero-grain" />
          <div className="hero-orb orb1" />
          <div className="hero-orb orb2" />
          <div className="hero-orb orb3" />
        </div>
        <nav className="nav">
          <span className="nav-brand">MTW</span>
          <span className="nav-tagline">Parfumes</span>
        </nav>
        <div className="hero-content">
          <div className="hero-eyebrow">Artisan Fragrance · Morocco</div>
          <h1 className="hero-title">
            <span className="ht-line">Compose</span>
            <span className="ht-line italic">your scent</span>
          </h1>
          <p className="hero-sub">
            Select your fragrance. Choose your vessel.<br />
            30 ml · 35 DH · Delivered to your door.
          </p>
          <a href="#builder" className="hero-cta">
            Begin composing <span>↓</span>
          </a>
        </div>
        <div className="hero-scroll-hint">Scroll to explore</div>
      </header>

      {/* Builder */}
      <main className="main-content" id="builder">
        <div className="layout">
          <div className="builders-col">
            {builders.map((_, i) => (
              <PerfumeBuilder
                key={i}
                index={i}
                onUpdate={updateBuilder}
                onRemove={removeBuilder}
              />
            ))}

            <button className="add-parfum-btn" onClick={addBuilder}>
              <span className="add-icon">+</span>
              Add Another Parfum
            </button>
          </div>

          <aside className="sidebar-col">
            <div className="sticky-sidebar">
              <OrderSummary
                items={builders}
                onSubmit={handleSubmit}
                submitting={submitting}
                submitted={submitted}
              />
            </div>
          </aside>
        </div>
      </main>

      <footer className="footer">
        <span className="footer-brand">MTW Parfumes</span>
        <span className="footer-sep">·</span>
        <span>Morocco</span>
        <span className="footer-sep">·</span>
        <span>Every bottle tells a story</span>
      </footer>
    </div>
  );
}