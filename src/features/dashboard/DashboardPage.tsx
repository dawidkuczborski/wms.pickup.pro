import { useNavigate } from "react-router-dom";
import type { ReactNode } from "react";

// Definicje ikon SVG, które będą używane w przyciskach
const IconDelivery = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
        <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
);

const IconShipping = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
        <polyline points="10 9 12 7 14 9"></polyline>
    </svg>
);

const IconProduction = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
    </svg>
);

const IconTransport = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13"></rect>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
        <circle cx="5.5" cy="18.5" r="2.5"></circle>
        <circle cx="18.5" cy="18.5" r="2.5"></circle>
    </svg>
);

const IconAdditional = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7"></rect>
        <rect x="14" y="3" width="7" height="7"></rect>
        <rect x="14" y="14" width="7" height="7"></rect>
        <rect x="3" y="14" width="7" height="7"></rect>
    </svg>
);

const IconInventory = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
        <path d="M9 14l2 2 4-4"></path>
    </svg>
);

interface MenuButtonProps {
    title: string;
    icon: ReactNode;
    onClick?: () => void;
}

// Komponent pojedynczego przycisku w menu
const MenuButton = ({ title, icon, onClick }: MenuButtonProps) => {
    const buttonStyle = {
        backgroundColor: "#f0e7fa", // Jasnofioletowe tło przycisku
        padding: "16px 20px",
        borderRadius: "16px",
        marginBottom: "12px",
        border: "none",
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        cursor: "pointer",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
    };

    const leftContentStyle = {
        display: "flex",
        alignItems: "center",
        gap: "16px",
        fontSize: "16px",
        fontWeight: "700",
        color: "#4c1d95", // Ciemnofioletowy kolor tekstu i ikony
    };

    return (
        <button style={buttonStyle} onClick={onClick}>
            <div style={leftContentStyle}>
                {icon}
                <span>{title}</span>
            </div>
            {/* Strzałka po prawej stronie */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
        </button>
    );
};

export default function DashboardPage() {
    const navigate = useNavigate();

    const containerStyle = {
        padding: "24px",
        paddingBottom: "100px", // Miejsce na dolne menu
        minHeight: "100vh",
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxSizing: "border-box" as const,
        // Usunięto sztywne tło, aby dopasowało się do reszty aplikacji.
    };

    return (
        <div style={containerStyle}>
            <div style={{ textAlign: "center", marginBottom: 40, marginTop: 20 }}>
                <h2 style={{ margin: 0, fontSize: "28px", fontWeight: 800, color: "#4c1d95", letterSpacing: "-0.5px" }}>PICKUP.PRO</h2>
                <p style={{ margin: "8px 0 0 0", fontSize: "14px", color: "#8b5cf6", fontWeight: 600 }}>WMS PickupPro</p>
            </div>

            <MenuButton
                title="DOSTAWA"
                icon={<IconDelivery />}
                onClick={() => navigate("/dostawa")}
            />
            <MenuButton
                title="WYSYŁKA"
                icon={<IconShipping />}
                onClick={() => navigate("/wysylka")}
            />
            <MenuButton
                title="PRODUKCJA"
                icon={<IconProduction />}
            />
            <MenuButton
                title="TRANSPORT"
                icon={<IconTransport />}
            />
            <MenuButton
                title="DODATKOWE"
                icon={<IconAdditional />}
            />
            <MenuButton
                title="INWENTARYZACJA"
                icon={<IconInventory />}
            />
        </div>
    );
}