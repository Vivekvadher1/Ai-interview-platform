import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

// Typscript Interface
interface DashboardLayoutProps {
  children: React.ReactNode;
}

// Component Defination { destructure: childern }
const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
