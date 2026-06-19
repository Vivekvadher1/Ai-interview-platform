import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Animations, NotFoundStyle } from "../../styles/ErrorStyles";

export const NotFound = () => {
    // Generate configurations for 35 dynamic micro-particles
    const particles = Array.from({ length: 35 }).map((_, i) => ({
        id: i,
        left: `${(i * 7) % 90 + 5}%`, // Distributes cleanly across 5% to 95%
        top: `${(i * 13) % 70 + 15}%`, // Distributes cleanly across 15% to 85%
        duration: 4 + (i % 4) * 2.5,  // Staggered speeds between 4s and 11.5s
        delay: i * 0.4,               // Staggered entry timings
        scale: 0.6 + (i % 3) * 0.3,   // Varied dot sizing
    }));

    return (
        <div className={NotFoundStyle.pageWrapper}>

            {/* ================= BACKGROUND GRAPHICS LAYER ================= */}
            {/* 1. Cyber Grid Pattern Layer */}
            <div
                className={NotFoundStyle.cyberGrid}
                style={{
                    backgroundImage: `linear-gradient(to right, #8b5cf6 1px, transparent 1px), linear-gradient(to bottom, #8b5cf6 1px, transparent 1px)`,
                    backgroundSize: '32px 32px'
                }}
            />

            {/* 2. Drifting Radial Ambient Glows */}
            <motion.div
                animate={Animations.glowTop}
                transition={Animations.glowTransitionTop}
                className={NotFoundStyle.bgGlowTop}
            />
            <motion.div
                animate={Animations.glowBottom}
                transition={Animations.glowTransitionBottom}
                className={NotFoundStyle.bgGlowBottom}
            />

            {/* 3. Denser High-Tech Floating Sparks */}
            <div className={NotFoundStyle.particleContainer}>
                {particles.map((particle) => (
                    <motion.div
                        key={particle.id}
                        className={NotFoundStyle.particleDot}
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
                initial={Animations.contentInitial}
                animate={Animations.contentAnimate}
                transition={Animations.contentTransition}
                className={NotFoundStyle.contentContainer}
            >
                {/* 404 Visual Signature */}
                <motion.h1
                    animate={Animations.textShadowPulse}
                    transition={Animations.textShadowTransition}
                    className={NotFoundStyle.errorCode}
                >
                    404
                </motion.h1>

                {/* Error Copy Stack */}
                <div className="mt-4 space-y-1.5">
                    <h2 className={NotFoundStyle.errorTitle}>
                        Matrix Core Unreachable
                    </h2>
                    <p className={NotFoundStyle.errorDescription}>
                        The specific requested terminal path or resource layer configuration does not exist or has timed out.
                    </p>
                </div>

                {/* Return Dashboard Navigation Button */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6"
                >
                    <Link to="/dashboard" className={NotFoundStyle.returnButton}>
                        <span>Return to Dashboard</span>
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
};





export default NotFound;