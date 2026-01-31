import { useEffect, useRef, useState } from "react";

export default function UserProfile({ userId }) {
    const [ user, setUser ] = useState(null);
    const [ loading, setLoading ] = useState(false);
    const [ error, setError ] = useState(null);

    const controllerRef = useRef(null);

    const fetchUser = async (id) => {
        if(controllerRef.current) {
            controllerRef.current.abort();
        }

        const controller = new AbortController();
        controllerRef.current = controller;

        setLoading(true);
        setError(null);
        setUser(null);

        try {
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
                signal: controller.signal,
            });

            if (!response.ok) {
                throw new Error(`Error: ${response.status}`);
            }

            const data = await response.json();
            setUser(data);
        } catch (err) {
            if (err.name !== 'AbortError') {
                setError(err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser(userId);

        return () => {
            if ( controllerRef.current ) {
                controllerRef.current.abort();
            }
        };
    }, [userId]);

    const handleRefresh = () => {
        const randomID = Math.floor(Math.random() * 10) + 1;
        fetchUser(randomID);
    };

    return (
        <div style={styles.card}>
            <div style={styles.header}>
                <h2 style={styles.title}>User Profile</h2>
                <button onClick={handleRefresh} style={styles.btn}>
                    Refresh
                </button>
            </div>

            <div style={styles.meta}>Current userID prop: {userId}</div>

            {loading && <p style={styles.loading}>Loading...</p>}

            {loading && error && (
                <div style={styles.error}>
                    Error: <b>{error}</b>
                </div>
            )}

            {!loading && !error && user && (
                <div style={styles.body}>
                    <div style={styles.row}>
                        <span style={styles.label}>Name:</span>
                        <span style={styles.value}>{user.name}</span>
                    </div>
                    <div style={styles.row}>
                        <span style={styles.label}>Email:</span>
                        <span style={styles.value}>{user.email}</span>
                    </div>
                    <div style={styles.row}>
                        <span style={styles.label}>Phone:</span>
                        <span style={styles.value}>{user.phone}</span>
                    </div>
                    <div style={styles.row}>
                        <span style={styles.label}>Company:</span>
                        <span style={styles.value}>{user.company?.name}</span>
                    </div>
                    <div style={styles.row}>
                        <span style={styles.label}>Website:</span>
                        <span style={styles.value}>{user.website}</span>
                    </div>
                </div>
            )}
        </div>
    );
}

const styles = {
  card: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
    width: 420,
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 },
  title: { margin: 0, fontSize: 18 },
  meta: { marginTop: 8, color: "#6b7280", fontSize: 13 },
  loading: { marginTop: 12, fontSize: 14 },
  error: { marginTop: 12, fontSize: 14, color: "#b91c1c" },
  body: { marginTop: 12 },
  row: { display: "flex", justifyContent: "space-between", marginBottom: 6, gap: 12 },
  label: { color: "#374151", fontSize: 14 },
  value: { fontWeight: 600, fontSize: 14, textAlign: "right" },
  btn: {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    background: "#f9fafb",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
};