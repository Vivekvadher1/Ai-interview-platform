interface DashboardStatProps {
  title: string;
  value: string;
  icon: string;
}

const styles = {
  statBox: "relative overflow-hidden bg-gradient-to-br from-[#0c1229]/90 to-[#040714] border border-white/[0.05] rounded-2xl p-6 hover:border-violet-500/30 shadow-lg shadow-black/10 transition-all duration-300 group",
  radialGlow: "absolute top-0 right-0 w-24 h-24 bg-violet-500/[0.03] blur-2xl rounded-full group-hover:bg-violet-500/[0.06] transition-colors duration-300 pointer-events-none",
  iconSphere: "w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600/20 to-fuchsia-500/10 border border-violet-500/20 flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition-transform duration-300 shrink-0 select-none",
};

const DashboardStat = ({ title, value, icon }: DashboardStatProps) => {
  return (
    <div className={styles.statBox}>
      <div className={styles.radialGlow} />
      <div className="flex items-center justify-between relative z-10 gap-4">
        <div className="space-y-1 min-w-0">
          <p className="text-slate-400 text-xs font-semibold tracking-wider uppercase truncate">{title}</p>
          <h2 className="text-3xl font-black font-mono text-white tracking-tight">{value}</h2>
        </div>
        <div className={styles.iconSphere}>{icon}</div>
      </div>
    </div>
  );
};

export default DashboardStat;

