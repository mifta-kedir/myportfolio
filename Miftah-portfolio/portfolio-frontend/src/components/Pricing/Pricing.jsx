import "./Pricing.css";
export default function Pricing() {
  return (
    <section id="pricing" className="pricing section-mt">
      <div className="container">
        <h3>Pricing</h3>

        {["Basic", "Standard", "Premium"].map((p, i) => (
          <div className="pricing-item" key={i}>
            <h4>{p} Package</h4>
            <button>Pick This Package</button>
          </div>
        ))}
      </div>
    </section>
  );
}
