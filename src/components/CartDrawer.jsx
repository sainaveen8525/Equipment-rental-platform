import { useState } from "react";
import { EQUIPMENT } from "../data/equipment";
import { BIZ } from "../config";
import { submitOrder, smsLink, orderText } from "../api";
import Stepper from "./Stepper.jsx";

const today = () => new Date().toISOString().slice(0, 10);
const blank = () => ({ name: "", phone: "", email: "", site: "", start: today(), days: 1, notes: "" });

function validate(f) {
  if (!f.name.trim() || !f.phone.trim() || !f.email.trim() || !f.site.trim() || !f.start || !f.days)
    return "Fill in all required fields.";
  if (!/^\+?[\d\s-]{8,}$/.test(f.phone.trim())) return "Enter a valid phone number.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) return "Enter a valid email address.";
  return "";
}

export default function CartDrawer({ open, onClose, cart, onAdd, onRemove, onClear }) {
  const [step, setStep] = useState("cart"); // cart | form | done
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);

  if (!open) return null;

  const lines = EQUIPMENT.filter((p) => cart[p.id]).map((p) => ({ ...p, qty: cart[p.id] }));
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const close = () => {
    if (step === "done") { setStep("cart"); setResult(null); setForm(blank()); }
    setError("");
    onClose();
  };

  async function onSubmit(e) {
    e.preventDefault();
    const msg = validate(form);
    if (msg) return setError(msg);
    setError(""); setBusy(true);
    const items = lines.map(({ id, name, qty }) => ({ id, name, qty }));
    try {
      const res = await submitOrder({ customer: form, items });
      setResult({ ...res, customer: form, items });
      setStep("done");
      onClear();
      if (res.mode === "sms") window.location.href = res.link; // opens the SMS app
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="sheet" role="dialog" aria-modal="true">
        <h3>
          {step === "cart" && "Your cart"}
          {step === "form" && "Your details"}
          {step === "done" && "Request ready"}
          <button className="x" onClick={close} aria-label="Close">×</button>
        </h3>

        {step === "cart" && (lines.length ? (
          <>
            {lines.map((l) => (
              <div className="line" key={l.id}>
                <img src={l.img} alt="" />
                <div className="line__n">{l.name}</div>
                <Stepper id={l.id} qty={l.qty} onAdd={onAdd} onRemove={onRemove} />
              </div>
            ))}
            <button className="btn btn--full" onClick={() => setStep("form")}>Order</button>
          </>
        ) : (
          <>
            <p className="note">Your cart is empty. Add some equipment first.</p>
            <button className="btn btn--ghost btn--full" onClick={close}>Browse equipment</button>
          </>
        ))}

        {step === "form" && (
          <form onSubmit={onSubmit} noValidate>
            <div className="sum">{lines.map((l) => `${l.qty} × ${l.name}`).join(", ")}</div>
            <label>Full name *<input value={form.name} onChange={set("name")} autoComplete="name" /></label>
            <label>Phone number *<input type="tel" value={form.phone} onChange={set("phone")} placeholder="+91 98765 43210" autoComplete="tel" /></label>
            <label>Email *<input type="email" value={form.email} onChange={set("email")} autoComplete="email" /></label>
            <label>Site location *<input value={form.site} onChange={set("site")} /></label>
            <div className="row2">
              <label>Start date *<input type="date" value={form.start} onChange={set("start")} /></label>
              <label>Days *<input type="number" min="1" value={form.days} onChange={set("days")} /></label>
            </div>
            <label>Notes (optional)<textarea rows="2" value={form.notes} onChange={set("notes")} /></label>
            <div className="err" role="alert">{error}</div>
            <button className="btn btn--full" disabled={busy}>{busy ? "Sending…" : "Send request"}</button>
            <button type="button" className="btn btn--ghost btn--full" onClick={() => setStep("cart")}>Back to cart</button>
          </form>
        )}

        {step === "done" && result && (
          <>
            <p>
              Thanks, {result.customer.name}!{" "}
              {result.mode === "sms"
                ? `Your SMS to ${BIZ.name} should have opened. If it didn’t, or you haven’t pressed send yet, tap below.`
                : "Your request was sent. You will get an SMS and an email confirmation shortly."}
            </p>
            {result.mode === "sms" && (
              <a className="btn btn--ok btn--full" href={smsLink(BIZ.phone, orderText(result.customer, result.items))}>
                Send order by SMS
              </a>
            )}
            <button className="btn btn--ghost btn--full" onClick={close}>Done</button>
          </>
        )}
      </div>
    </div>
  );
}
