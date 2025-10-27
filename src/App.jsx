import { useState } from "react";

function App() {
  // Membuat state count
  const [count, setCount] = useState(0);

  // Fungsi tambah, kurang, reset
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div style={styles.container}>
      <h1>Counter App</h1>

      <div style={styles.counterBox}>
        <button onClick={decrement} style={styles.button}>-</button>
        <span style={styles.count}>{count}</span>
        <button onClick={increment} style={styles.button}>+</button>
      </div>

      <button onClick={reset} style={styles.reset}>Reset</button>
    </div>
  );
}

// Styling sederhana
const styles = {
  container: {
    textAlign: "center",
    padding: "50px",
    fontFamily: "Arial, sans-serif",
  },
  counterBox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    margin: "20px 0",
  },
  button: {
    fontSize: "20px",
    padding: "10px 20px",
    cursor: "pointer",
  },
  count: {
    fontSize: "24px",
    minWidth: "50px",
    display: "inline-block",
  },
  reset: {
    padding: "8px 16px",
    cursor: "pointer",
  },
};

export default App;
