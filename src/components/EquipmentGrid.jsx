import { EQUIPMENT } from "../data/equipment";
import { BIZ } from "../config.js";
import Stepper from "./Stepper.jsx";
import helmet from "../assets/helmet.svg";

const REASONS = [
  "Well-maintained equipment",
  "Trained operators on request",
  "Delivery and pickup at your site",
  "Flexible daily, weekly and monthly rental",
];

export default function EquipmentGrid({ cart, onAdd, onRemove }) {
  return (
    <main className="main" id="equipment">
      <div className="section-head">
        <h2>Available Equipment</h2>
      </div>
      <div className="grid">
        {EQUIPMENT.map((p) => (
          <article className="card" key={p.id}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <small>{p.desc}</small>
            {cart[p.id] ? (
              <Stepper id={p.id} qty={cart[p.id]} onAdd={onAdd} onRemove={onRemove} />
            ) : (
              <button className="btn btn--sm" onClick={() => onAdd(p.id)}>Add to cart</button>
            )}
          </article>
        ))}
        <aside className="why" id="about">
          <h3>Why choose {BIZ.name}?</h3>
          <ul>
            {REASONS.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <img src={helmet} alt="" />
        </aside>
      </div>
    </main>
  );
}
