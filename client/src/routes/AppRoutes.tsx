import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/dashboard/Dashboard";
import Interview from "../pages/interview/CreateInterview";
import Analytics from "../pages/analytics/Analytics";
import Settings from "../pages/settings/Settings";
import Coding from "../pages/coding/Coding";
import ProtectedRoute from "./ProtectedRoute";
import InterviewDetails from "../pages/interview/InterviewDetails";

const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/* Protected Layout Routes */}

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <Dashboard />
                            </DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/interview"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <Interview />
                            </DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/analytics"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <Analytics />
                            </DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/coding"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <Coding />
                            </DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/settings"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <Settings />
                            </DashboardLayout>
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/interviews/:id"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout>
                                <InterviewDetails />
                            </DashboardLayout>
                        </ProtectedRoute>
                    }
                />


            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
