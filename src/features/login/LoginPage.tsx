import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../app/store";

export default function LoginPage() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        if (!email || !password) {
            alert("Wprowadź login i hasło");
            return;
        }

        login(email);
        navigate("/dashboard");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(180deg, #ede7f6, #d1c4e9)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                padding: "0 24px",
                fontFamily: "system-ui, -apple-system, sans-serif",
            }}
        >
            {/* LOGO - Tutaj jest zmiana! */}
            <div style={{ textAlign: "center", marginBottom: 40 }}>
                <img 
                    src="/logo.png" 
                    alt="Logo WMS" 
                    style={{
                        width: "120px", // Zmień tę wartość, jeśli logo będzie za małe/za duże
                        height: "auto",
                        margin: "0 auto 16px",
                        display: "block",
                        objectFit: "contain"
                    }}
                />

                <h2 style={{ margin: 0, color: "#4c1d95", fontWeight: 800 }}>
                    WMS PICKUP.PRO
                </h2>
            </div>

            {/* INPUTY */}
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                    padding: 16,
                    borderRadius: 12,
                    border: "1px solid #ccc",
                    marginBottom: 16,
                    fontSize: 16,
                    backgroundColor: "white",
                    outline: "none",
                }}
            />

            <input
                type="password"
                placeholder="Hasło"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                    padding: 16,
                    borderRadius: 12,
                    border: "1px solid #ccc",
                    marginBottom: 24,
                    fontSize: 16,
                    backgroundColor: "white",
                    outline: "none",
                }}
            />

            {/* BUTTON */}
            <button
                onClick={handleLogin}
                style={{
                    padding: 16,
                    borderRadius: 14,
                    border: "none",
                    fontSize: 16,
                    fontWeight: "bold",
                    color: "white",
                    background: "linear-gradient(90deg, #9333ea, #6b21a8)",
                    cursor: "pointer",
                    boxShadow: "0 4px 6px rgba(147, 51, 234, 0.2)",
                }}
            >
                LOGIN
            </button>
        </div>
    );
}