import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../features/login/LoginPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import WysylkaPage from "../features/wysylka/WysylkaPage";
import DostawaPage from "../features/dostawa/DostawaPage";
import WorkTimePage from "../features/worktime/WorkTimePage";
import SettingsPage from "../features/settings/SettingsPage";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../layouts/MainLayout/MainLayout";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LoginPage />,
    },
    {
        element: (
            <ProtectedRoute>
                <MainLayout />
            </ProtectedRoute>
        ),
        children: [
            { path: "/dashboard", element: <DashboardPage /> },
            { path: "/Wysylka", element: <WysylkaPage /> },
            { path: "/dostawa", element: <DostawaPage /> },
            { path: "/worktime", element: <WorkTimePage /> },
            { path: "/settings", element: <SettingsPage /> },
        ],
    },
]);