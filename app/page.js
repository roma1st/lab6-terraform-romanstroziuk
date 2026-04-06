"use client";

import { useState } from "react";

function randomHex() {
  const value = Math.floor(Math.random() * 0xffffff)
    .toString(16)
    .padStart(6, "0");
  return `#${value}`;
}

export default function HomePage() {
  const [gradient, setGradient] = useState({
    from: "#ff6b35",
    to: "#1b9aaa",
    angle: 120
  });
  const [copied, setCopied] = useState(false);

  const randomize = () => {
    setGradient({
      from: randomHex(),
      to: randomHex(),
      angle: Math.floor(Math.random() * 360)
    });
    setCopied(false);
  };

  const copyCss = async () => {
    const css = `background: linear-gradient(${gradient.angle}deg, ${gradient.from}, ${gradient.to});`;
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const gradientValue = `linear-gradient(${gradient.angle}deg, ${gradient.from}, ${gradient.to})`;

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        background: "radial-gradient(circle at 20% 20%, #0f172a, #111827 45%, #020617)",
        color: "#e5e7eb"
      }}
    >
      <section
        style={{
          maxWidth: "760px",
          width: "100%",
          background: "rgba(15, 23, 42, 0.78)",
          border: "1px solid rgba(148, 163, 184, 0.25)",
          borderRadius: "18px",
          padding: "2rem",
          boxShadow: "0 20px 45px rgba(2, 6, 23, 0.45)",
          backdropFilter: "blur(8px)"
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: "0.5rem", fontSize: "2rem" }}>Gradient Lab</h1>
        <p style={{ marginTop: 0, marginBottom: "1.25rem", color: "#cbd5e1" }}>
          Рандомний генератор градієнтів: натискай, копіюй CSS і використовуй у своїх проєктах.
        </p>

        <div
          style={{
            height: "260px",
            borderRadius: "14px",
            background: gradientValue,
            border: "1px solid rgba(255, 255, 255, 0.2)",
            marginBottom: "1rem"
          }}
        />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.75rem", marginBottom: "1rem" }}>
          <div
            style={{
              border: "1px solid rgba(148, 163, 184, 0.35)",
              borderRadius: "10px",
              padding: "0.75rem",
              background: "rgba(15, 23, 42, 0.45)"
            }}
          >
            from: <strong>{gradient.from}</strong>
          </div>
          <div
            style={{
              border: "1px solid rgba(148, 163, 184, 0.35)",
              borderRadius: "10px",
              padding: "0.75rem",
              background: "rgba(15, 23, 42, 0.45)"
            }}
          >
            to: <strong>{gradient.to}</strong>
          </div>
          <div
            style={{
              border: "1px solid rgba(148, 163, 184, 0.35)",
              borderRadius: "10px",
              padding: "0.75rem",
              background: "rgba(15, 23, 42, 0.45)"
            }}
          >
            angle: <strong>{gradient.angle}deg</strong>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={randomize}
            style={{
              border: "none",
              background: "#22c55e",
              color: "#052e16",
              borderRadius: "10px",
              padding: "0.7rem 1rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Randomize
          </button>

          <button
            type="button"
            onClick={copyCss}
            style={{
              border: "1px solid rgba(148, 163, 184, 0.45)",
              background: "transparent",
              color: "#e2e8f0",
              borderRadius: "10px",
              padding: "0.7rem 1rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            {copied ? "Copied" : "Copy CSS"}
          </button>
        </div>
      </section>
    </main>
  );
}
