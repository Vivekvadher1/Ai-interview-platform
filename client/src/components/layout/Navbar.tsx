import { useState } from "react";
import { useNavigate, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";
import { adminNavigation, candidateNavigation } from "../../config/navigation";
import { LuLogOut, LuMenu, LuX } from "react-icons/lu";
import { navbarStyles as styles } from "../../styles/NavbarStyle";
import { ThemeToggle } from "../theme/ThemeToggle";

type NavbarProps = {
  userRole?: string;
};

const Navbar = ({ userRole }: NavbarProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const resolvedRole = user?.role || userRole || "candidate";
  const isAdmin = resolvedRole === "admin" || resolvedRole === "interviewer";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isHomePage = pathname === "/";
  const activeNavigation = isAdmin ? adminNavigation : candidateNavigation;

  return (
    <>
      <header className={styles.header}>
        <div className={`${styles.headerContainer} ${isHomePage ? "max-w-7xl" : "max-w-[1500px]"}`}>

          {/* LEFT SECTION */}
          <div className={styles.leftSection}>
            {!isHomePage && (
              <button onClick={() => setMobileOpen(true)} className={styles.mobileMenuBtn}>
                <LuMenu size={18} />
              </button>
            )}

            <div onClick={() => navigate("/dashboard")} className={styles.logoDesktop}>
              AI Interview
            </div>
          </div>

          {/* MOBILE CENTER LOGO */}
          <div className={styles.logoMobileContainer}>
            <div onClick={() => navigate("/dashboard")} className={styles.logoMobile}>
              AI Interview
            </div>
          </div>

          {/* RIGHT CONTROLS SECTION */}
          <div className={styles.rightSection}>
            {user ? (
              <div className={styles.authControlsRow}>
                {isHomePage && (
                  <button onClick={() => navigate("/dashboard")} className={styles.dashboardLink}>
                    Go to Dashboard
                  </button>
                )}

                {isAdmin && !isHomePage && (
                  <span className={styles.roleBadge}>
                    {userRole}
                  </span>
                )}

                {!isHomePage && (
                  <div className={styles.newInterviewWrapper}>
                    <Button
                      label="+ New Interview"
                      onClick={() => navigate("/interview")}
                      className="!w-auto !py-1.5 !px-4 text-xs font-bold"
                    />
                  </div>
                )}

                {/* DESKTOP THEME TOGGLE */}
                <div className={styles.themeToggleDesktopWrapper}>
                  <ThemeToggle />
                </div>

                {/* USER PROFILE BOX */}
                <div className={styles.profileBox}>
                  <div className={styles.profileTextGroup}>
                    <p className={styles.profileName}>
                      {user.name || "Developer"}
                    </p>
                  </div>

                  <div className={styles.avatar}>
                    {(user.name || user.email).charAt(0)}
                  </div>
                </div>

                <button onClick={handleLogout} className={styles.logoutBtnDesktop}>
                  Logout
                </button>
              </div>
            ) : (
              <div className={styles.publicControlsRow}>
                {/* PUBLIC VISITOR THEME TOGGLE */}
                <div className={styles.themeTogglePublicWrapper}>
                  <ThemeToggle />
                </div>

                <button onClick={() => navigate("/login")} className={styles.loginBtn}>
                  Login
                </button>

                <div className={styles.getStartedWrapper}>
                  <Button label="Get Started" onClick={() => navigate("/register")} className="!py-1.5 text-xs font-bold" />
                </div>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* MOBILE SIDEBAR OVERLAY */}
      <div className={`${styles.mobileOverlay} ${mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div onClick={() => setMobileOpen(false)} className="absolute inset-0" />

        <div className={`${styles.mobileSidebar} ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className={styles.mobileSidebarLayout}>
            <div className={styles.mobileSidebarTopContent}>
              <div className={styles.sidebarHeader}>
                <h2 className={styles.sidebarLogo}>AI Interview</h2>
                <button onClick={() => setMobileOpen(false)} className={styles.sidebarCloseBtn}>
                  <LuX size={16} />
                </button>
              </div>

              {user && (
                <div className={styles.sidebarUserCard}>
                  <div className={styles.sidebarUserCardContent}>
                    <p className={styles.sidebarUserName}>{user.name || "Developer"}</p>
                    {isAdmin && <span className={styles.sidebarRoleBadge}>{userRole}</span>}
                  </div>
                </div>
              )}

              <nav className={styles.mobileNavGroup}>
                {activeNavigation.map((link, idx) => (
                  <MobileItem
                    key={idx}
                    icon={link.icon}
                    label={link.label}
                    to={link.to}
                    close={() => setMobileOpen(false)}
                  />
                ))}
              </nav>
            </div>

            {/* FOOTER BLOCK OF MOBILE MENU DRAWER */}
            <div className={styles.mobileSidebarFooter}>
              {/* MOBILE THEME TOGGLE DISPLAY */}
              <div className={styles.mobileThemeToggleContainer}>
                <span>Appearance</span>
                <ThemeToggle />
              </div>

              {user && (
                <button onClick={handleLogout} className={styles.logoutBtnMobile}>
                  <LuLogOut size={14} /> Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const MobileItem = ({ icon, label, to, close }: { icon: React.ReactNode; label: string; to: string; close: () => void }) => (
  <NavLink
    to={to}
    end
    onClick={close}
    className={({ isActive }) => `
      ${styles.navItemBase}
      ${isActive ? styles.navLinkActive : styles.navLinkInactive}
    `}
  >
    <span className={styles.navItemIcon}>{icon}</span>
    <span className={styles.navItemText}>{label}</span>
  </NavLink>
);

export default Navbar;