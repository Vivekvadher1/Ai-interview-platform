import { NavLink } from "react-router-dom";
import { adminNavigation, candidateNavigation } from "../../config/navigation";
import { sidebarStyles as style } from "../../styles/SidebarStyles";

type SidebarProps = {
  userRole: string;
};

const Sidebar = ({ userRole }: SidebarProps) => {
  const isAdmin = userRole === "admin" || userRole === "interviewer";
  const activeNavigation = isAdmin ? adminNavigation : candidateNavigation;

  return (
    <aside className={style.sidebar}>
      <nav className={style.navContainer}>
        {activeNavigation.map((item, index) => (
          <SidebarItem
            key={index}
            icon={item.icon}
            label={item.label}
            to={item.to}
          />
        ))}
      </nav>
    </aside>
  );
};

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  to: string;
}

const SidebarItem = ({ icon, label, to }: SidebarItemProps) => {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) => `
        ${style.itemBase}
        ${isActive ? style.itemActive : style.itemInactive}
      `}
    >
      {({ isActive }) => (
        <>
          {isActive && <div className={style.activeIndicator} />}
          <div
            className={`
              ${style.iconContainer} 
              ${isActive ? style.iconActive : style.iconInactive}
            `}
          >
            {icon}
          </div>
          <span className={style.label}>{label}</span>
        </>
      )}
    </NavLink>
  );
};

export default Sidebar;