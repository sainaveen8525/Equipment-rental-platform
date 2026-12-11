export default function CtaBand({ onRequest }) {
  return (
    <section className="cta" id="contact">
      <div className="cta__in">
        <div>
          <h2>Need equipment for your project?</h2>
          <p>Get the right machines at the right time.</p>
        </div>
        <button className="btn" onClick={onRequest}>Request now</button>
      </div>
    </section>
  );
}
