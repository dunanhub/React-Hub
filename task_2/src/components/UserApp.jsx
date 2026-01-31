import { useState } from "react";
import UserProfile from "./UserProfile.jsx";

export default function UserApp() {
    const [ userId, setUserId ] = useState(1);

    return (
        <div style={styles.page}>
            <h1 style={styles.h1}>Lab 03 - Task 2</h1>
            <p style={styles.p}>
                Нажимите на кнопки ниже, чтобы изменить ID пользователя и увидеть соответствующие данные.
            </p>

            <div style={styles.buttons}>
                {[1, 2, 3, 4, 5].map(id => (
                    <button key={id} onClick={() => setUserId(id)} style={id === userId ? styles.btnActive : styles.btn}>
                        User {id}
                    </button>
                ))}
            </div>

            <UserProfile userId={userId} />
        </div>
    );
}

const styles = {
  page: { padding: 24, fontFamily: "system-ui, Arial" },
  h1: { margin: 0, marginBottom: 8 },
  p: { marginTop: 0, color: "#4b5563" },
  buttons: { display: "flex", gap: 8, flexWrap: "wrap", margin: "12px 0 16px" },
  btn: {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    background: "#f9fafb",
    cursor: "pointer",
  },
  btnActive: {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #2563eb",
    background: "#dbeafe",
    cursor: "pointer",
    fontWeight: 700,
  },
};