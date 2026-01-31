import { useState } from "react";

export default function StepCounter({initialValue = 0, step = 1}) {
    const [ count, setCount ] = useState(initialValue);
    const [ history, setHistory ] = useState([]);
    const [ operationCount, setOperationCount ] = useState(0);
    
    const addToHistory = (newValue) => {
        setHistory((prev) => [...prev, newValue]);
    };

    const handleIncrement = () => {
        setCount((prev) => {
            const newValue = prev + step;
            addToHistory(newValue);
            return newValue;
        })
        setOperationCount((prev) => prev + 1);
    };

    const handleDecrement = () => {
        setCount((prev) => {
            const newValue = prev - step;
            addToHistory(newValue);
            return newValue;
        })
        setOperationCount((prev) => prev + 1);
    };

    const handleReset = () => {
        setCount(initialValue);
        setHistory([]);
        setOperationCount(0);
    };

    const lastFive = history.slice(-5);

    return (
        <div style={styles.card}>
            <h2 style={styles.title}>
                StepCounter
            </h2>

            <div style={styles.row}>
                <span style={styles.label}>Count:</span>
                <span style={styles.value}>{count}</span>
            </div>

            <div style={styles.row}>
                <span style={styles.label}>Total operations:</span>
                <span style={styles.value}>{operationCount}</span>
            </div>

            <div style={{ marginTop: 12 }}>
                <div style={styles.label}>History (last 5):</div>
                {lastFive.length === 0 ? (
                    <span style={styles.muted}>No history yet</span>
                ) : (
                    <ul style={styles.list}>
                        {lastFive.map((v, idx) => (
                        <li key={`${v}-${idx}`} style={styles.listItem}>
                            {v}
                        </li>
                        ))}
                    </ul>
                )}
            </div>

            <div style={styles.buttons}>
                <button style={styles.btn} onClick={handleIncrement}>Increment</button>
                <button style={styles.btn} onClick={handleDecrement}>Decrement</button>
                <button style={styles.btnDanger} onClick={handleReset}>Reset</button>
            </div>
        </div>
    );
}

const styles = {
  card: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
    width: 320,
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
  title: { margin: 0, marginBottom: 12, fontSize: 18 },
  row: { display: "flex", justifyContent: "space-between", marginBottom: 6 },
  label: { color: "#374151", fontSize: 14 },
  value: { fontWeight: 700, fontSize: 14 },
  muted: { color: "#6b7280", marginTop: 6, fontSize: 14 },
  list: { margin: "8px 0 0", paddingLeft: 18 },
  listItem: { fontSize: 14 },
  buttons: { display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" },
  btn: {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    background: "#f9fafb",
    cursor: "pointer",
  },
  btnDanger: {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #ef4444",
    background: "#fee2e2",
    cursor: "pointer",
  },
};