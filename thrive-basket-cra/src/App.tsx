import React, { useMemo, useState } from "react";
import { createBasket } from "./app/createBasket";
import { catalogue } from "./app/catalogue";
import { formatUSD } from "./core/money";

type Code = keyof typeof catalogue;

function App() {
  //pure ui code
  const basket = useMemo(() => createBasket(), []);
  const [items, setItems] = useState<string[]>([]);

  const addItem = (code: Code) => {
    basket.add(code);
    setItems(basket.getItems());
  };

  const clear = () => {
    basket.clear();
    setItems([]);
  };

  const totals = basket.total();

  const counts = items.reduce<Record<string, number>>((acc, code) => {
    acc[code] = (acc[code] ?? 0) + 1;
    return acc;
  }, {});

  return (
    //normally i dont follow inline styles but just a bit short on time
    <div style={{ maxWidth: 760, margin: "40px auto", padding: 16, fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ marginBottom: 8 }}>Thrive Basket</h1>
      {/* <p style={{ marginTop: 0, color: "#555" }}></p> */}

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {/* Products */}
        <section style={{ flex: "1 1 340px", border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
          <h2 style={{ marginTop: 0, fontSize: 18 }}>Products</h2>

          {Object.values(catalogue).map((p) => (
            <div
              key={p.code}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>
                  {p.name} <span style={{ fontWeight: 400, color: "#666" }}>({p.code})</span>
                </div>
                <div style={{ color: "#666" }}>{formatUSD(p.price)}</div>
              </div>

              <button onClick={() => addItem(p.code as Code)} style={{ padding: "8px 12px", borderRadius: 10 }}>
                Add
              </button>
            </div>
          ))}
        </section>

        {/* Basket */}
        <section style={{ flex: "1 1 340px", border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <h2 style={{ marginTop: 0, fontSize: 18 }}>Basket</h2>
            <button onClick={clear} style={{ padding: "10px 10px", borderRadius: 10 }}>
              Clear
            </button>
          </div>

          {items.length === 0 ? (
            <p style={{ color: "#666" }}>No items yet.</p>
          ) : (
            <ul style={{ paddingLeft: 18 }}>
              {Object.entries(counts).map(([code, qty]) => (
                <li key={code}>
                  {code} × {qty}
                </li>
              ))}
            </ul>
          )}

          <hr style={{ border: "none", borderTop: "1px solid #eee", margin: "16px 0" }} />

          <div style={{ display: "grid", gap: 8 }}>
            <Row label="Subtotal" value={formatUSD(totals.subtotal)} />
            <Row label="Discounts" value={`- ${formatUSD(totals.discount)}`} />
            <Row label="Delivery" value={formatUSD(totals.delivery)} />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, marginTop: 6 }}>
              <span>Total</span>
              <span>{formatUSD(totals.total)}</span>
            </div>
          </div>

          <p style={{ marginTop: 12, color: "#666", fontSize: 13 }}>
            Offer: Buy one Red Widget (R01), get the second half price. Delivery thresholds apply after discounts.
          </p>
        </section>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span style={{ color: "#444" }}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export default App;
