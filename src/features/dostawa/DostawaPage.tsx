import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function InventoryPage() {
    const navigate = useNavigate();
    
    // Stan do kontrolowania widoczności komunikatu "Toast"
    const [showToast, setShowToast] = useState(false);

    // Funkcja wywoływana po kliknięciu "ZATWIERDŹ"
    const handleSave = () => {
        // Pokaż komunikat
        setShowToast(true);

        // Ukryj go automatycznie po 3 sekundach
        setTimeout(() => {
            setShowToast(false);
        }, 3000);
    };

    // --- Style (większość pozostała bez zmian) ---
    const containerStyle = {
        padding: "24px",
        paddingBottom: "100px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column" as const,
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxSizing: "border-box" as const,
        position: "relative" as const, // Dodane dla poprawnego działania Toasta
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

    const labelStyle = {
        fontSize: "13px",
        color: "#4a5568",
        margin: "0 0 6px 0",
    };

    const productStyle = {
        fontSize: "11px",
        fontWeight: 700,
        color: "#9f7aea",
        margin: "0 0 24px 0",
        textTransform: "uppercase" as const,
        letterSpacing: "0.5px"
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

    // Style wyskakującego powiadomienia (Toast)
    const toastStyle = {
        position: "fixed" as const,
        top: showToast ? "40px" : "-100px", // Jeśli showToast=true zjeżdża z góry, jeśli false to ucieka poza ekran
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "#10b981", // Przyjemny, nowoczesny zielony kolor
        color: "#ffffff",
        padding: "12px 24px",
        borderRadius: "999px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "14px",
        fontWeight: 600,
        boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
        transition: "top 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)", // Animacja ze sprężystym odbiciem
        zIndex: 1000,
        whiteSpace: "nowrap" as const,
    };

    return (
        <div style={containerStyle}>
            {/* Wyskakujący komunikat TOAST */}
            <div style={toastStyle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Pomyślnie dodano dostawę!
            </div>

            {/* Górny nagłówek */}
            <div style={headerTitleStyle}>WMS PickupPro</div>

            {/* Sekcja informacyjna */}
            <h2 style={titleStyle}>NOWA DOSTAWA</h2>
            <p style={labelStyle}>Wprowadź ilość skrzynek dla kartoteki:</p>
            <p style={productStyle}>PIECZARKA BIAŁA KLASA I 250G SKRZYNKA</p>

            {/* Input z ikonką ołówka */}
            <div style={inputWrapperStyle}>
                <input 
                    type="text" 
                    placeholder="wprowadź ilość" 
                    style={inputStyle} 
                />
                <svg 
                    width="14" height="14" viewBox="0 0 24 24" fill="none" 
                    stroke="#4a5568" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    style={{ position: "absolute", right: "18px", top: "50%", transform: "translateY(-50%)" }}
                >
                    <path d="M12 20h9"></path>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
            </div>

            {/* Przycisk zatwierdzania - podpinamy zdarzenie onClick */}
            <button style={submitButtonStyle} onClick={handleSave}>
                ZATWIERDŹ
            </button>

            {/* Przycisk powrotu */}
            <button 
                style={backButtonStyle} 
                onClick={() => navigate(-1)}
            >
                9. WRÓĆ
            </button>
        </div>
    );
}