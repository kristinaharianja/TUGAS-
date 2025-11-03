import React, { useState, useEffect } from "react";

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Program Sederhana dengan useEffect</h1>
      <h2>Waktu Sekarang:</h2>
      <p style={{ fontSize: "24px" }}>{time}</p>
    </div>
  );
}

export default App;
