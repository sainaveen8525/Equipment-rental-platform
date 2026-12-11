import { BIZ } from "../config";

export default function Header({ count, onCart }) {
  return (
    <header className="header">
      <div className="header__in">
        <a className="logo" href="#top">
          <svg width="38" height="30" viewBox="0 0 38 30" aria-hidden="true">
            <path d="M3 24a16 16 0 0 1 32 0z" fill="#fbb800" />
            <path d="M15 6h8v18h-8z" fill="#e0a000" />
            <rect y="24" width="38" height="5" rx="2.5" fill="#fbb800" />
          </svg>
          {BIZ.name}
        </a>
        <nav className="nav">
          <a className="on" href="#top">Home</a>
          <a href="#equipment">Equipment</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="cartbtn" onClick={onCart}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
            <path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6" />
          </svg>
          Cart ({count})
        </button>
      </div>
    </header>
  );
}
