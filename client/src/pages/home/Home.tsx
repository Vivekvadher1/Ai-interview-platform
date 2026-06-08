import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Terminal,
  Activity,
  Layers,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import Button from "../../components/ui/Button";
import Footer from "../../components/layout/Footer";
import { homeStyles } from "../../styles/HomeStyles";

// ---------------- DATA STRUCTURE ARRAYS ----------------
const metricsData = [
  { value: "10K+", label: "Questions Generated" },
  { value: "95%", label: "Success Improvement" },
  { value: "24/7", label: "AI Availability" },
];

const frameworks = [
  "React",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Next.js",
  "Python",
];

const featuresData = [
  {
    icon: <Cpu className="w-6 h-6 text-violet-400" />,
    title: "AI Questions",
    description:
      "Generate highly personalized, role-specific technical interview scenarios instantly.",
  },
  {
    icon: <Terminal className="w-6 h-6 text-fuchsia-400" />,
    title: "Coding Rounds",
    description:
      "Practice evaluation benchmarks against complex, real-world algorithmic challenges.",
  },
  {
    icon: <Activity className="w-6 h-6 text-pink-400" />,
    title: "Real-time Analytics",
    description:
      "Track syntax precision, context retention values, and prep execution growth trajectories.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-indigo-400" />,
    title: "Fast Tracking",
    description:
      "Smarter pipelines equipped with diagnostic structural check-points built for modern workflows.",
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className={homeStyles.mainLayout}>
      {/* BACKGROUND VISUAL AURA GRADIENTS */}
      <div
        className={homeStyles.glowTopLeft}
        style={{ animationDuration: "10s" }}
      />
      <div
        className={homeStyles.glowBottomRight}
        style={{ animationDuration: "14s" }}
      />

      <div>
        {/* ================= HERO INTRO STAGE ================= */}
        <section className={homeStyles.heroSection}>
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* LEFT HERO METRICS AND TEXT CONSOLE */}
            <div className={homeStyles.contentColumn}>
              <div className={homeStyles.accentBadge}>
                <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-spin-slow" />
                AI Powered Interview Preparation
              </div>

              <h1 className={homeStyles.heroHeading}>
                Crack Your <br />
                <span className={homeStyles.heroHeadingAccent}>Dream Job</span>
              </h1>

              <p className={homeStyles.heroDescription}>
                Practice AI-generated technical interviews, coding rounds, and
                real-world infrastructure micro-scenarios with precise system
                diagnostic feedback.
              </p>

              <div className={homeStyles.actionRow}>
                <div className="w-full sm:w-[200px]">
                  <Button
                    label="Start Practicing"
                    onClick={() => navigate("/register")}
                  />
                </div>
                <button
                  onClick={() => navigate("/login")}
                  className={homeStyles.workspaceBtn}
                >
                  <span>Login to Workspace</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-violet-400 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              <div className={homeStyles.metricsContainer}>
                {metricsData.map((metric, i) => (
                  <div key={i} className="space-y-1">
                    <h2 className={homeStyles.metricValue}>{metric.value}</h2>
                    <p className={homeStyles.metricLabel}>{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT FLOATING ENGINE STACKS */}
            <div className={homeStyles.graphicColumn}>
              <div className={homeStyles.glowMeshCenter} />

              {/* Card 1: Diagnostic Evaluation Metrics */}
              <div
                className={`${homeStyles.mockCard} top-4 left-4 w-[220px] hover:border-violet-500/30 hover:-translate-y-1`}
              >
                <p className={homeStyles.mockCardLabel}>
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping" />{" "}
                  AI Evaluation Index
                </p>
                <h2 className="text-4xl font-black mt-2 bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                  92%
                </h2>
                <div className={homeStyles.progressBarTrack}>
                  <div className={homeStyles.progressBarFill} />
                </div>
              </div>

              {/* Card 2: Micro Stack Framework Tags */}
              <div
                className={`${homeStyles.mockCard} top-36 right-0 w-[240px] hover:border-fuchsia-500/30 hover:-translate-y-1`}
              >
                <p className={`${homeStyles.mockCardLabel} mb-3`}>
                  <Layers className="w-3.5 h-3.5 text-fuchsia-400" /> Core
                  Target Frameworks
                </p>
                <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {frameworks.map((tech) => (
                    <span key={tech} className={homeStyles.frameworkTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card 3: Counter Pipeline Record Logs */}
              <div
                className={`${homeStyles.mockCard} bottom-16 left-12 w-[210px] hover:border-pink-500/30 hover:-translate-y-1`}
              >
                <p className={homeStyles.mockCardLabel}>Questions Stack</p>
                <h2 className="text-3xl font-black mt-1 text-white">10K+</h2>
                <div className={homeStyles.growthBadge}>+24% this month</div>
              </div>

              {/* Card 4: AI Context Retention Diagnostic */}
              <div
                className={`${homeStyles.mockCard} bottom-2 right-12 w-[230px] hover:border-indigo-500/30 hover:-translate-y-1`}
              >
                <p className={`${homeStyles.mockCardLabel} mb-2.5`}>
                  Agent Realtime State
                </p>
                <div className="flex items-center gap-3">
                  <div className={homeStyles.agentIconFrame}>🤖</div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-200">
                      Excellent Review
                    </h3>
                    <p className="text-slate-500 text-[10px] tracking-wide mt-0.5">
                      Context retention locked
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ECOSYSTEM FEATURES LAYER ================= */}
        <section className={homeStyles.featuresSection}>
          <div className={homeStyles.featuresHeader}>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
              Everything You Need
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-light">
              High-fidelity ecosystem optimized explicitly for professional
              engine evaluation.
            </p>
          </div>

          <div className={homeStyles.featuresGrid}>
            {featuresData.map((feat, index) => (
              <FeatureCard
                key={index}
                icon={feat.icon}
                title={feat.title}
                description={feat.description}
              />
            ))}
          </div>
        </section>
      </div>

      {/* ================= FOOTER ANCHOR LAYER ================= */}
      <Footer isDashboard={false} />
    </div>
  );
};

/* Feature Grid Card Isolated Modular Component */
const FeatureCard = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) => (
  <div className={homeStyles.featCard}>
    <div className={homeStyles.featIconFrame}>{icon}</div>
    <h3 className={homeStyles.featTitle}>{title}</h3>
    <p className={homeStyles.featDescription}>{description}</p>
  </div>
);

export default Home;
