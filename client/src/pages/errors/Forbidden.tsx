import { Link } from "react-router-dom";

export const Forbidden = () => {
  return (
    <div className="min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-4 p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-rose-600/5 blur-[140px] pointer-events-none" />
      
      <h1 className="text-7xl sm:text-9xl font-black bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent tracking-tighter">
        403
      </h1>
      <div className="text-center space-y-1 z-10">
        <h2 className="text-xl font-bold text-rose-400">Access Vector Denied</h2>
        <p className="text-xs text-slate-500 max-w-sm">
          Your profile clearance parameters lack sufficient privilege contexts to inspect this node.
        </p>
      </div>
      <Link
        to="/dashboard"
        className="mt-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-lg text-xs font-bold transition shadow-md z-10"
      >
        Return to Safety Hub
      </Link>
    </div>
  );
};

export default Forbidden;