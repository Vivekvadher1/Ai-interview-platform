import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Interview from "../pages/interview/Interview";
import Analytics from "../pages/analytics/Analytics";
import Settings from "../pages/settings/Settings";
import Coding from "../pages/coding/Coding";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}

                <Route path="/login" element={<Login />} />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Protected Layout Routes */}

                <Route
                    path="/"
                    element={
                        <DashboardLayout>
                            <Dashboard />
                        </DashboardLayout>
                    }
                />

                <Route
                    path="/interview"
                    element={
                        <DashboardLayout>
                            <Interview />
                        </DashboardLayout>
                    }
                />

                <Route
                    path="/analytics"
                    element={
                        <DashboardLayout>
                            <Analytics />
                        </DashboardLayout>
                    }
                />

                <Route
                    path="/coding"
                    element={
                        <DashboardLayout>
                            <Coding />
                        </DashboardLayout>
                    }
                />

                <Route
                    path="/settings"
                    element={
                        <DashboardLayout>
                            <Settings />
                        </DashboardLayout>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;