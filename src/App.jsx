import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import EquipmentGrid from "./components/EquipmentGrid.jsx";
import CtaBand from "./components/CtaBand.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import { BIZ } from "./config.js";

export default function App() {
  const [cart, setCart] = useState({}); // { equipmentId: quantity }
  const [open, setOpen] = useState(false);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  const add = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const remove = (id) =>
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) - 1 };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  const requestNow = () =>
    count ? setOpen(true) : document.getElementById("equipment")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <Header count={count} onCart={() => setOpen(true)} />
      <Hero />
      <Stats />
      <EquipmentGrid cart={cart} onAdd={add} onRemove={remove} />
      <CtaBand onRequest={requestNow} />
      <footer className="footer">
        <b>{BIZ.name}</b> · Call or text {BIZ.phone}
      </footer>
      <CartDrawer
        open={open}
        onClose={() => setOpen(false)}
        cart={cart}
        onAdd={add}
        onRemove={remove}
        onClear={() => setCart({})}
      />
    </>
  );
}
