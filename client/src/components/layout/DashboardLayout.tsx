import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

import { useAuth } from "../../context/AuthContext";
import { dashboardLayoutStyles as styles } from "../../styles/DashboardLayoutStyles";

const DashboardLayout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  const userRole = user?.role || "candidate";

  return (
    <div className={styles.wrapper}>
      <Navbar userRole={userRole} />

      <div className={styles.workspace}>
        <Sidebar userRole={userRole} />

        <main className={styles.main}>
          <div className={styles.content}>
            <Outlet />
          </div>

          <Footer isDashboard={true} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;