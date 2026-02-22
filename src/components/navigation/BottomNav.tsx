import { NavLink } from "react-router-dom";

export default function BottomNav() {
    // Ustawienia kolorów (możesz je dostosować)
    const activeColor = "#9b59b6"; // Fioletowy z projektu
    const inactiveColor = "#6b7280"; // Zgaszony szary

    const baseStyle = {
        flex: 1,
        display: "flex",
        flexDirection: "column" as const, // Ustawia ikonę nad tekstem
        alignItems: "center",
        justifyContent: "center",
        gap: "6px", // Odstęp między ikoną a tekstem
        padding: "10px 0",
        fontSize: "11px",
        fontWeight: "600",
        textDecoration: "none",
        fontFamily: "system-ui, -apple-system, sans-serif",
        letterSpacing: "0.5px"
    };

    return (
        <div
            style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                height: 70,
                backgroundColor: "#f4eef9",
                display: "flex",
                borderTop: "1px solid #eaeaea",
            }}
        >
            <NavLink
                to="/dashboard"
                style={({ isActive }) => ({
                    ...baseStyle,
                    color: isActive ? activeColor : inactiveColor,
                })}
            >
                {/* Ikona "Dom" */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3L4 9v12h5v-7h6v7h5V9z" />
                </svg>
                <div>MAGAZYN</div>
            </NavLink>

            <NavLink
                to="/worktime"
                style={({ isActive }) => ({
                    ...baseStyle,
                    color: isActive ? activeColor : inactiveColor,
                })}
            >
                {/* Ikona "Kalendarz" */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                    <text x="12" y="17.5" fontSize="8" textAnchor="middle" fill="currentColor" strokeWidth="0" fontFamily="sans-serif" fontWeight="bold">12</text>
                </svg>
                <div>CZAS PRACY</div>
            </NavLink>

            <NavLink
                to="/settings"
                style={({ isActive }) => ({
                    ...baseStyle,
                    color: isActive ? activeColor : inactiveColor,
                })}
            >
                {/* Ikona "Ustawienia/Zębatka" */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
                <div>USTAWIENIA</div>
            </NavLink>
        </div>
    );
}