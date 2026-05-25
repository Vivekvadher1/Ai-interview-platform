// import { Outlet } from "react-router-dom";
// import Navbar from "./Navbar";
// import Sidebar from "./Sidebar";
// import Footer from "./Footer"; // Adding the new footer here

// const DashboardLayout = () => {
//   return (
//     <div className="min-h-screen bg-slate-950 text-white flex flex-col overflow-x-hidden">
//       {/* Global Navigation Hub */}
//       <Navbar />

//       {/* Main Workspace Frame */}
//       <div className="flex flex-1 relative">
//         {/* Sidebar Nav - Fixed Width */}
//         <Sidebar />

//         {/* Core Layout Panel - Fills remaining space dynamically */}
//         <main className="flex-1 min-w-0 flex flex-col justify-between overflow-y-auto px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
//           <div className="w-full max-w-7xl mx-auto mb-auto">
//             <Outlet />
//           </div>

//           {/* Dashboard Context Footer */}
//           <Footer isDashboard={true} />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default DashboardLayout;


import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

const DashboardLayout = () => {
  return (
    /* Fix 1: Change min-h-screen to h-screen and block global window overflow */
    <div className="h-screen bg-[#030014] text-white flex flex-col overflow-hidden selection:bg-violet-500/30">
      
      {/* Global Navigation Hub */}
      <Navbar />

      {/* Main Workspace Frame */}
      {/* Fix 2: min-w-0 prevents child boxes from expanding past viewport bounds */}
      <div className="flex flex-1 min-h-0 relative">
        
        {/* Sidebar Nav - Locked Sticky Left Frame */}
        <Sidebar />

        {/* Core Layout Panel - Fills remaining space dynamically */}
        {/* Fix 3: Handled isolated scroll container logic inside the main area only */}
        <main className="flex-1 min-w-0 flex flex-col justify-between overflow-y-auto bg-gradient-to-b from-transparent to-slate-950/20">
          
          {/* Dashboard Dynamic Inner Body Page Layout */}
          <div className="w-full max-w-[1500px] mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-6 mb-auto">
            <Outlet />
          </div>

          {/* Dashboard Context Footer */}
          <Footer isDashboard={true} />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;