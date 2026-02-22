import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PickingPage() {
    const navigate = useNavigate();

    // Stan do komunikatu i wartości wpisanej w polu
    const [showToast, setShowToast] = useState(false);
    const [inputValue, setInputValue] = useState("");

    // Funkcja wywoływana po kliknięciu "POTWIERDŹ POBRANIE"
    const handlePick = () => {
        if (!inputValue) return; // Nie rób nic, jeśli pole jest puste

        setShowToast(true);
        setInputValue(""); // Wyczyść pole po zapisie!

        setTimeout(() => {
            setShowToast(false);
        }, 3000);
    };

    // --- Style ---
    const containerStyle = {
        padding: "24px",
        paddingBottom: "100px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column" as const,
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxSizing: "border-box" as const,
        position: "relative" as const,
    };

    const headerTitleStyle = {
        textAlign: "center" as const,
        fontWeight: 700,
        fontSize: "14px",
        color: "#1a202c",
        marginBottom: "32px",
        marginTop: "8px"
    };

    const titleStyle = {
        fontSize: "18px",
        fontWeight: 800,
        color: "#2d1b36",
        margin: "0 0 16px 0",
        textTransform: "uppercase" as const,
    };

    // Pudełko z informacją o zamówieniu
    const orderInfoStyle = {
        backgroundColor: "#f9f8fc",
        border: "1px solid #e5ddea",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "24px",
    };

    const labelStyle = {
        fontSize: "12px",
        color: "#6b7280",
        margin: "0 0 4px 0",
        textTransform: "uppercase" as const,
        fontWeight: 600,
    };

    const productStyle = {
        fontSize: "13px",
        fontWeight: 800,
        color: "#7b2cbf",
        margin: "0 0 12px 0",
    };

    const targetQuantityStyle = {
        display: "inline-block",
        backgroundColor: "#e0f2fe", // Jasnoniebieskie tło dla wyróżnienia
        color: "#0369a1", // Ciemnoniebieski tekst
        padding: "6px 12px",
        borderRadius: "8px",
        fontSize: "13px",
        fontWeight: 700,
        margin: "0",
    };

    const inputWrapperStyle = {
        position: "relative" as const,
        marginBottom: "16px",
    };

    const inputStyle = {
        width: "100%",
        padding: "14px 40px 14px 20px",
        borderRadius: "999px",
        border: "none",
        backgroundColor: "#ede4f7",
        color: "#4c1d95",
        fontSize: "13px",
        fontWeight: 600,
        boxSizing: "border-box" as const,
        outline: "none",
    };

    const submitButtonStyle = {
        width: "100%",
        padding: "14px",
        borderRadius: "999px",
        border: "none",
        backgroundColor: "#7c00e6",
        color: "#ffffff",
        fontSize: "13px",
        fontWeight: 800,
        cursor: "pointer",
        textTransform: "uppercase" as const,
    };

    const backButtonStyle = {
        width: "100%",
        padding: "14px",
        borderRadius: "999px",
        border: "none",
        backgroundColor: "#ede4f7",
        color: "#2d1b36",
        fontSize: "13px",
        fontWeight: 800,
        cursor: "pointer",
        marginTop: "auto",
        textTransform: "uppercase" as const,
    };

    const toastStyle = {
        position: "fixed" as const,
        top: showToast ? "40px" : "-100px",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "#10b981",
        color: "#ffffff",
        padding: "12px 24px",
        borderRadius: "999px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "14px",
        fontWeight: 600,
        boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
        transition: "top 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        zIndex: 1000,
        whiteSpace: "nowrap" as const,
    };

    return (
        <div style={containerStyle}>
            {/* Wyskakujący komunikat */}
            <div style={toastStyle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Pomyślnie wydano z magazynu!
            </div>

            <div style={headerTitleStyle}>WMS PickupPro</div>

            <h2 style={titleStyle}>WYSYŁKA / POBRANIE</h2>

            {/* Karta z informacjami o zamówieniu */}
            <div style={orderInfoStyle}>
                <p style={labelStyle}>Dokument / Zamówienie:</p>
                <p style={{ margin: "0 0 16px 0", fontSize: "14px", fontWeight: 700, color: "#1a202c" }}>
                    ZK/2026/02/1042
                </p>

                <p style={labelStyle}>Towar do pobrania:</p>
                <p style={productStyle}>PIECZARKA BIAŁA 500G</p>

                <p style={targetQuantityStyle}>Do zebrania: 120 szt.</p>
            </div>

            {/* Input z ikonką skanowania */}
            <p style={{ ...labelStyle, marginBottom: "8px" }}>Wprowadź lub zeskanuj ilość:</p>
            <div style={inputWrapperStyle}>
                <input
                    type="number" // Zmienione na number, żeby na telefonie wyskakiwała klawiatura numeryczna
                    placeholder="np. 120"
                    style={inputStyle}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                {/* Ikona skanera kodów */}
                <svg
                    width="16" height="16" viewBox="0 0 24 24" fill="none"
                    stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ position: "absolute", right: "16px", top: "50%", transform: "translateY(-50%)" }}
                >
                    <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
                    <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
                    <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
                    <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
                    <rect x="7" y="7" width="10" height="10"></rect>
                </svg>
            </div>

            {/* Przycisk akcji */}
            <button style={submitButtonStyle} onClick={handlePick}>
                POTWIERDŹ POBRANIE
            </button>

            {/* Przycisk powrotu na samym dole */}
            <button
                style={backButtonStyle}
                onClick={() => navigate(-1)}
            >
                9. WRÓĆ
            </button>
        </div>
    );
}