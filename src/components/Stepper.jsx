export default function Stepper({ id, qty, onAdd, onRemove }) {
  return (
    <div className="qty">
      <button type="button" onClick={() => onRemove(id)} aria-label="Remove one">−</button>
      <b>{qty}</b>
      <button type="button" onClick={() => onAdd(id)} aria-label="Add one">+</button>
    </div>
  );
}
