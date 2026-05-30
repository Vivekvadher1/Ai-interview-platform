import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { DashboardStats, PerformanceTimelineItem } from "../../services/adminService";

type Props = {
  stats: DashboardStats;
  timeline: PerformanceTimelineItem[];
};

export const OverviewPanel = ({ stats, timeline }: Props) => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Sessions", val: stats.totalInterviews, color: "text-violet-400" },
          { label: "Questions Evaluated", val: stats.totalQuestions, color: "text-blue-400" },
          { label: "Average Platform Score", val: `${stats.averageScore}/10`, color: "text-emerald-400" },
          { label: "Peak Performance", val: `${stats.bestScore}/10`, color: "text-fuchsia-400" },
        ].map((card, idx) => (
          <div key={idx} className="bg-[#090f24]/80 border border-white/[0.06] rounded-2xl p-5 shadow-xl backdrop-blur-xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 block mb-1">
              {card.label}
            </span>
            <span className={`text-xl sm:text-3xl font-black font-mono tracking-tight ${card.color}`}>
              {card.val}
            </span>
          </div>
        ))}
      </div>

      {/* Main Bar Chart Panel */}
      <div className="bg-[#090f24]/80 border border-white/[0.06] rounded-2xl p-5 shadow-xl backdrop-blur-xl">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
          Historical Scoring Trends by Role
        </h3>
        <div className="w-full h-72 font-mono text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={timeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" stroke="#64748b" />
              <YAxis domain={[0, 10]} stroke="#64748b" />
              <Tooltip
                contentStyle={{ backgroundColor: "#090f24", borderColor: "rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }}
              />
              <Bar dataKey="averageScore" fill="url(#scoreGradient)" name="Score" radius={[4, 4, 0, 0]} />
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#d946ef" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};