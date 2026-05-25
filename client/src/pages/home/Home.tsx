import { useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles, Terminal, Activity, Layers, ShieldCheck, Cpu } from "lucide-react";
import Button from "../../components/ui/Button";
import Footer from "../../components/layout/Footer";

const Home = () => {
  const navigate = useNavigate();

  // Dynamic Content Array Definitions
  const metrics = [
    { value: "10K+", label: "Questions Generated" },
    { value: "95%", label: "Success Improvement" },
    { value: "24/7", label: "AI Availability" }
  ];

  const frameworks = ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Next.js', 'Python'];

  const features = [
    { icon: <Cpu className="w-6 h-6 text-violet-400" />, title: "AI Questions", description: "Generate highly personalized, role-specific technical interview scenarios instantly." },
    { icon: <Terminal className="w-6 h-6 text-fuchsia-400" />, title: "Coding Rounds", description: "Practice evaluation benchmarks against complex, real-world algorithmic challenges." },
    { icon: <Activity className="w-6 h-6 text-pink-400" />, title: "Real-time Analytics", description: "Track syntax precision, context retention values, and prep execution growth trajectories." },
    { icon: <ShieldCheck className="w-6 h-6 text-indigo-400" />, title: "Fast Tracking", description: "Smarter pipelines equipped with diagnostic structural check-points built for modern workflows." }
  ];

  return (
    <div className="min-h-screen bg-[#030014] text-slate-100 overflow-hidden flex flex-col justify-between relative font-sans selection:bg-violet-500/30">
      
      {/* ================= PREMIUM AMBIENT GLOW BACKDROP ================= */}
      {/* Dynamic drifting background visual aura elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse pointer-events-none" style={{ animationDuration: '10s' }} />
      <div className="absolute bottom-[10%] right-[-10%] w-[45vw] h-[45vw] bg-fuchsia-500/10 blur-[140px] rounded-full mix-blend-screen animate-pulse pointer-events-none" style={{ animationDuration: '14s' }} />

      <div>
        {/* ================= HERO SECTION ================= */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-24 lg:pt-32 pb-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* LEFT SIDE CONTENT COMPONENT */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start">
              
              {/* Premium Inline Accent Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(139,92,246,0.15)] animate-fade-in">
                <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-spin-slow" />
                AI Powered Interview Preparation
              </div>

              {/* Enhanced Scaled Geometric Typography */}
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05] bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Crack Your <br />
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent filter drop-shadow-[0_2px_20px_rgba(168,85,247,0.3)]">
                  Dream Job
                </span>
              </h1>

              <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed font-light">
                Practice AI-generated technical interviews, coding rounds, and real-world infrastructure micro-scenarios with precise system diagnostic feedback.
              </p>

              {/* Call To Actions Structuring */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto pt-2">
                <div className="w-full sm:w-[200px]">
                  <Button 
                    label="Start Practicing" 
                    onClick={() => navigate("/register")} 
                  />
                </div>
                <button 
                  onClick={() => navigate("/login")} 
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-white/10 hover:border-violet-500/40 bg-white/[0.02] hover:bg-violet-500/5 transition-all duration-300 text-sm font-bold text-slate-200 backdrop-blur-sm shadow-sm flex items-center justify-center gap-2 group"
                >
                  <span>Login to Workspace</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-violet-400 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Dynamic Metric Rows */}
              <div className="grid grid-cols-3 gap-6 sm:gap-12 pt-10 border-t border-white/[0.06] w-full max-w-md lg:max-w-none">
                {metrics.map((metric, i) => (
                  <div key={i} className="space-y-1">
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">{metric.value}</h2>
                    <p className="text-[10px] sm:text-xs font-medium tracking-wider uppercase text-slate-500">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT SIDE GRAPHICS PLATFORM GRID */}
            <div className="lg:col-span-5 relative h-[480px] hidden lg:flex items-center justify-center">
              
              {/* Dynamic Center Backdrop Glow Mesh */}
              <div className="absolute w-[350px] h-[350px] bg-gradient-to-tr from-violet-500/10 to-fuchsia-500/10 blur-[100px] rounded-full animate-pulse pointer-events-none" />
              
              {/* Card 1: Metric Index Diagnostics */}
              <div className="absolute top-4 left-4 w-[220px] bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/[0.08] rounded-2xl p-5 backdrop-blur-md shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] hover:border-violet-500/30 hover:-translate-y-1 transition-all duration-300 group">
                <p className="text-slate-400 text-[11px] font-semibold tracking-wider uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping" /> AI Evaluation Index
                </p>
                <h2 className="text-4xl font-black mt-2 bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">92%</h2>
                <div className="mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="w-[92%] h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 rounded-full" />
                </div>
              </div>

              {/* Card 2: Interactive Target Frame Targets */}
              <div className="absolute top-36 right-0 w-[240px] bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/[0.08] rounded-2xl p-5 backdrop-blur-md shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] hover:border-fuchsia-500/30 hover:-translate-y-1 transition-all duration-300">
                <p className="text-slate-400 text-[11px] font-semibold tracking-wider uppercase mb-3 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-fuchsia-400" /> Core Target Frameworks
                </p>
                <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                  {frameworks.map(tech => (
                    <span key={tech} className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300 font-medium hover:bg-white/[0.08] transition-colors">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card 3: Counter Pipeline Log */}
              <div className="absolute bottom-16 left-12 w-[210px] bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/[0.08] rounded-2xl p-5 backdrop-blur-md shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] hover:border-pink-500/30 hover:-translate-y-1 transition-all duration-300">
                <p className="text-slate-400 text-[11px] font-semibold tracking-wider uppercase">Questions Stack</p>
                <h2 className="text-3xl font-black mt-1 text-white">10K+</h2>
                <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-md text-[10px] font-bold">
                  +24% this month
                </div>
              </div>

              {/* Card 4: Agent Diagnostics Module */}
              <div className="absolute bottom-2 right-12 w-[230px] bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/[0.08] rounded-2xl p-4 backdrop-blur-md shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] hover:border-indigo-500/30 hover:-translate-y-1 transition-all duration-300">
                <p className="text-slate-400 text-[11px] font-semibold tracking-wider uppercase mb-2.5">Agent Realtime State</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                    🤖
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-200">Excellent Review</h3>
                    <p className="text-slate-500 text-[10px] tracking-wide mt-0.5">Context retention locked</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================= FEATURES GRID SECTION ================= */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pb-32">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
              Everything You Need
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base font-light">
              High-fidelity ecosystem optimized explicitly for professional engine evaluation.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, index) => (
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

      {/* ================= COMPACT GLOBAL FOOTER ================= */}
      <Footer isDashboard={false} />
    </div>
  );
};

/* Component Item Wrapper for Feature Modules */
const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="group bg-gradient-to-br from-white/[0.03] to-white/[0.005] border border-white/[0.05] rounded-2xl p-6 hover:border-violet-500/20 hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm shadow-sm">
    <div className="p-3 bg-white/[0.03] border border-white/[0.05] rounded-xl w-fit mb-5 group-hover:scale-105 group-hover:bg-violet-500/10 group-hover:border-violet-500/20 transition-all duration-300">
      {icon}
    </div>
    <h3 className="text-base font-bold mb-2 text-slate-200 tracking-tight">{title}</h3>
    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">{description}</p>
  </div>
);

export default Home;