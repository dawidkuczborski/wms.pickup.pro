import { Outlet } from "react-router-dom";
import BottomNav from "../../components/navigation/BottomNav";

export default function MainLayout() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#f3eef9",
            }}
        >
            {/* CONTENT */}
            <div
                style={{
                    flex: 1,
                    padding: "20px 20px 90px 20px", // miejsce na dolne menu
                }}
            >
                <Outlet />
            </div>

            {/* BOTTOM MENU */}
            <BottomNav />
        </div>
    );
}