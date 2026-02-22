import { useNavigate } from "react-router-dom";

export default function SettingsPage() {
    const navigate = useNavigate();

    const containerStyle = {
        padding: "24px",
        paddingBottom: "100px", // Zapas miejsca na Twoje dolne menu
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column" as const,
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxSizing: "border-box" as const,
    };

    const titleStyle = {
        fontSize: "18px",
        fontWeight: 800,
        color: "#2d1b36",
        margin: "0 0 16px 0",
        textTransform: "uppercase" as const,
        textAlign: "center" as const,
        marginTop: "8px"
    };

    const logoutButtonStyle = {
        width: "100%",
        padding: "14px",
        borderRadius: "999px",
        border: "none",
        backgroundColor: "#fee2e2", // Jasnoczerwone tło ostrzegawcze
        color: "#b91c1c", // Ciemnoczerwony tekst
        fontSize: "13px",
        fontWeight: 800,
        cursor: "pointer",
        marginTop: "auto", // Wypycha przycisk na sam dół!
        textTransform: "uppercase" as const,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "8px" // Odstęp między ikoną a tekstem
    };

    const handleLogout = () => {
        // Tutaj w przyszłości dodasz logikę czyszczenia sesji / tokena (np. localStorage.removeItem('token'))
        // Na razie robimy proste przekierowanie do strony logowania:
        navigate("/");
    };

    return (
        <div style={containerStyle}>
            <div style={{ textAlign: "center", fontWeight: 700, fontSize: "14px", color: "#1a202c", marginBottom: "32px", marginTop: "8px" }}>
                WMS PickupPro
            </div>

            <h2 style={titleStyle}>USTAWIENIA</h2>

            {/* Pusta przestrzeń z informacją dla użytkownika - wypełnia środek ekranu */}
            <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
                <p style={{ color: "#9ca3af", fontSize: "14px", textAlign: "center" }}>
                   Wkrótce...
                </p>
            </div>

            {/* Przycisk Wyloguj wypchnięty na dół */}
            <button style={logoutButtonStyle} onClick={handleLogout}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                WYLOGUJ
            </button>
        </div>
    );
}