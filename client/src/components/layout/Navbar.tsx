import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import Button from "../ui/Button";

const Navbar = () => {
    // Navigation router
    const navigate = useNavigate();

    // Access global auth state
    const { user, logout } = useAuth();

    // Logout Handler
    const handleLogout = () => {
        logout();

        navigate("/login");
    };

    return (
        <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6 sticky top-0 z-50">
            {/* Logo / App Name */}
            <h1 className="text-xl font-bold tracking-wide">AI Interview Platform</h1>

            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <span className="text-slate-300 text-sm">{user.email}</span>

                        <Button label="Logout" onClick={handleLogout} className="!w-auto" />
                    </>
                ) : (
                    <Button
                        label="Login"
                        onClick={() => navigate("/login")}
                        className="!w-auto"
                    />
                )}
                <Button
                    label="New Interview"
                    onClick={() =>
                        navigate("/interview")
                    }
                />
            </div>
        </header>
    );
};

export default Navbar;
