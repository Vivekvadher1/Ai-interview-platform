import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

// Component Defination { destructure: childern }
const DashboardLayout = () => {
  return (
    <div
      className="
            min-h-screen 
            bg-slate-950
             text-white 
             overflow-hidden
             "
    >
      <Navbar />

      {/* Main Layout */}
      <div className="flex">
        <Sidebar />

        {/* Pagee Content */}
        <main
          className="
           flex
            overflow-y-auto
            px-4
            py-6
            sm:px-6
            lg:px-8
            xl:px-10"
        >
          <div
            className="
              max-w-7xl 
              mx-auto
              "
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
