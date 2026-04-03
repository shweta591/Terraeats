import { useEffect, useState } from "react";

export default function Error405() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const date = now.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const time = now.toLocaleTimeString("en-US", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        textAlign: "center",
        paddingTop: "40px",
        fontFamily: "Georgia, serif",
        background: "#fff",
      }}
    >
      <h1 style={{ fontSize: "40px", marginBottom: "20px" }}>
        405 Not Allowed
      </h1>

      <hr style={{ width: "95%", margin: "20px auto" }} />

      <p style={{ color: "#555", marginTop: "20px" }}>
        nginx/1.18.0 (Ubuntu)
      </p>

      <div
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          textAlign: "right",
          opacity: 0.6,
          fontSize: "14px",
        }}
      >
        <div>{date}</div>
        <div>{time} (Local time)</div>
      </div>
    </div>
  );
}