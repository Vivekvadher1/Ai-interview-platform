interface DashboardStatProps {
  title: string;

  value: string;

  icon: string;
}

const DashboardStat = ({
  title,
  value,
  icon,
}: DashboardStatProps) => {
  return (
    <div
      className="
        relative overflow-hidden

        bg-slate-900/70
        backdrop-blur-xl

        border border-white/10

        rounded-3xl

        p-6

        hover:border-violet-500/30

        transition-all duration-300
      "
    >
      {/* GLOW */}

      <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 blur-3xl rounded-full" />

      <div className="flex items-start justify-between relative z-10">

        <div>
          <p className="text-slate-400 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-black mt-3">
            {value}
          </h2>
        </div>

        <div
          className="
            w-14 h-14

            rounded-2xl

            bg-gradient-to-br
            from-violet-600
            to-fuchsia-500

            flex items-center justify-center

            text-2xl

            shadow-lg shadow-violet-500/20
          "
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardStat;