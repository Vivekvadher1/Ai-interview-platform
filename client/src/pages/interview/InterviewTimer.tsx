import { useEffect, useState } from "react";
import { LuClock, LuTriangleAlert } from "react-icons/lu";

interface InterviewTimerProps {
  durationInMinutes: number;
  onTimeUp: () => void;
}

const InterviewTimer = ({ durationInMinutes, onTimeUp }: InterviewTimerProps) => {
  const totalSeconds = durationInMinutes * 60;
  const [timeLeft, setTimeLeft] = useState(totalSeconds);

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const percentage = (timeLeft / totalSeconds) * 100;
  const isWarning = timeLeft <= 60;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.04] bg-white/[0.01] backdrop-blur-md p-4 flex flex-col justify-between h-full min-h-[76px]">
      {/* Background Visual Alert Pulse */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-colors duration-500 ${isWarning ? "bg-rose-500/10 animate-pulse" : "bg-violet-500/5"}`} />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base border transition-colors ${isWarning ? "bg-rose-500/10 border-rose-500/20 text-rose-400" : "bg-white/[0.03] border-white/10 text-slate-400"}`}>
            {isWarning ? <LuTriangleAlert className="animate-spin" style={{ animationDuration: '3s' }} /> : <LuClock />}
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider leading-none">Remaining Clock</p>
            {isWarning && <span className="text-[10px] text-rose-400 font-medium animate-pulse mt-1 inline-block">Final Minute Warning</span>}
          </div>
        </div>

        {/* Digital Timer Face */}
        <div className={`px-3 py-1.5 rounded-xl text-lg font-mono font-black border transition-all ${isWarning ? "bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-lg shadow-rose-500/5 animate-pulse" : "bg-slate-950/40 text-violet-300 border-white/[0.04]"}`}>
          {formattedTime}
        </div>
      </div>

      {/* Synchronized Linear Timeline Bar */}
      <div className="w-full h-1 rounded-full bg-slate-950 overflow-hidden mt-3 border border-white/[0.01]">
        <div
          style={{ width: `${percentage}%` }}
          className={`h-full transition-all duration-1000 ease-linear ${isWarning ? "bg-rose-500" : "bg-gradient-to-r from-violet-500 to-fuchsia-500"}`}
        />
      </div>
    </div>
  );
};

export default InterviewTimer;