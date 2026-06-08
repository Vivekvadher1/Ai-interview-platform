import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export const NotFound = () => {
    // Generate configurations for 15 dynamic micro-particles
    const particles = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        left: `${(i * 7) % 90 + 5}%`, // Distributes cleanly across 5% to 95%
        top: `${(i * 13) % 70 + 15}%`, // Distributes cleanly across 15% to 85%
        duration: 4 + (i % 4) * 2.5,  // Staggered speeds between 4s and 11.5s
        delay: i * 0.4,               // Staggered entry timings
        scale: 0.6 + (i % 3) * 0.3,   // Varied dot sizing
    }));

    return (
        <div className="w-full h-full min-h-[75vh] flex flex-col items-center justify-center text-slate-400 gap-4 p-6 relative overflow-hidden rounded-2xl bg-[#070c21]/30 border border-white/[0.02]">
            
            {/* ================= BACKGROUND GRAPHICS LAYER ================= */}
            {/* 1. Cyber Grid Pattern Layer */}
            <div 
                className="absolute inset-0 opacity-[0.03] pointer-events-none select-none mix-blend-overlay"
                style={{
                    backgroundImage: `linear-gradient(to right, #8b5cf6 1px, transparent 1px), linear-gradient(to bottom, #8b5cf6 1px, transparent 1px)`,
                    backgroundSize: '32px 32px'
                }}
            />

            {/* 2. Drifting Radial Ambient Glows */}
            <motion.div 
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.05, 0.08, 0.05],
                    x: [-20, 20, -20],
                    y: [-10, 10, -10],
                }}
                transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-violet-600 blur-[120px] pointer-events-none" 
            />
            <motion.div 
                animate={{
                    scale: [1.1, 0.9, 1.1],
                    opacity: [0.03, 0.06, 0.03],
                    x: [20, -20, 20],
                    y: [10, -10, 10],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute bottom-1/4 right-1/3 w-[300px] h-[300px] rounded-full bg-fuchsia-500 blur-[120px] pointer-events-none" 
            />

            {/* 3. Denser High-Tech Floating Sparks */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className="absolute w-1 h-1 bg-violet-400/50 rounded-full"
                        style={{
                            left: particle.left,
                            top: particle.top,
                        }}
                        animate={{
                            y: [0, -60, 0],
                            opacity: [0.1, 0.8, 0.1],
                            scale: [particle.scale * 0.7, particle.scale * 1.3, particle.scale * 0.7],
                        }}
                        transition={{
                            duration: particle.duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: particle.delay
                        }}
                    />
                ))}
            </div>


            {/* ================= FOREGROUND INTERACTIVE CONTENT ================= */}
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-center flex flex-col items-center max-w-sm z-10"
            >
                {/* 404 Visual Signature */}
                <motion.h1 
                    animate={{ textShadow: ["0 0 20px rgba(139,92,246,0)", "0 0 20px rgba(139,92,246,0.15)", "0 0 20px rgba(139,92,246,0)"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="text-7xl sm:text-8xl font-black bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-transparent tracking-tighter leading-none filter drop-shadow-sm select-none"
                >
                    404
                </motion.h1>
                
                {/* Error Copy Stack */}
                <div className="mt-4 space-y-1.5">
                    <h2 className="text-lg font-bold text-slate-200 tracking-tight">
                        Matrix Core Unreachable
                    </h2>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                        The specific requested terminal path or resource layer configuration does not exist or has timed out.
                    </p>
                </div>

                {/* Return Dashboard Navigation Button */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6"
                >
                    <Link
                        to="/dashboard"
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-xs font-bold transition-all duration-300 shadow-lg shadow-violet-900/20 hover:shadow-violet-500/20 flex items-center gap-2 group"
                    >
                        <span>Return to Dashboard</span>
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default NotFound;