import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

const DashboardLayout = () => {

  const navigate = useNavigate();
  const {user} = useAuth();

  useEffect(() => {
   
    if (!user) {
      // Direct unauthenticated bounces immediately to clean history states
      navigate("/login", { replace: true });
      return;
    }
  }, [user,navigate]);

  const userRole = user?.role || "candidate";

  return (
    /* Fix: Constrain layout wrapper shell container viewport bounds */
    <div className="h-screen w-full bg-[#030014] text-white flex flex-col overflow-hidden selection:bg-violet-500/30">

      {/* Locked Navbar Header */}
      <Navbar userRole={userRole} />

      {/* Main Container Workspace Panel Frame */}
      <div className="flex flex-1 min-h-0 relative w-full">

        {/* Fixed Sticky Left Navigation Bar Sidebar */}
        <Sidebar userRole={userRole} />

        {/* Fix: Isolate scroll physics solely within the central grid body layout content block */}
        <main className="flex-1 min-w-0 flex flex-col justify-between overflow-y-auto bg-gradient-to-b from-transparent to-slate-950/20">

          {/* Dashboard Dynamic Inner Grid Content Panel Pages */}
          <div className="w-full max-w-[1500px] mx-auto px-4 py-8 sm:px-6 lg:px-8 mb-auto">
            <Outlet />
          </div>

          {/* Dashboard Context Bottom Footer Hub Layout */}
          <Footer isDashboard={true} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;