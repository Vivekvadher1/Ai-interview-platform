import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; 

export const AdminRouteGuard = () => {
    const { user, loading } = useAuth();

    // Wait if the global session verification useEffect is still matching tokens
    if (loading) {
        return (
            <div className="h-screen w-full bg-[#030014] flex items-center justify-center text-slate-400">
                <div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const isAdmin = user && (user.role === "admin" || user.role === "interviewer");

    return isAdmin ? <Outlet /> : <Navigate to="/forbidden" replace />;
};