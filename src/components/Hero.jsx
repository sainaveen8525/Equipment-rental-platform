import { BIZ } from "../config";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__in">
        <h1>
          Heavy equipment, <span className="hl">on site when you need it</span>
        </h1>
        <p>
          Rent excavators, cranes, mixers and more. Pick your equipment, add it to the cart and send
          your request in seconds. No sign-up needed.
        </p>
        <div className="btns">
          <a className="btn" href="#equipment">Browse equipment</a>
          <a className="btn btn--outline" href={`tel:${BIZ.phone}`}>Call now</a>
        </div>
      </div>
      <div className="hero__img" role="img" aria-label="Yellow excavator on a construction site" />
    </section>
  );
}