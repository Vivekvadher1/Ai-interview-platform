import { useEffect, useState } from "react";
import { GiStopwatch } from "react-icons/gi";

type Props = {
  interviewId: string;
  onTimeUp: () => void;
};

const InterviewTimer = ({ interviewId, onTimeUp }: Props) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    // ---------------- GET END TIME ----------------
        const timerKey = `interviewEndTime_${interviewId}`;

    const storedEndTime = localStorage.getItem(timerKey);
    if (!storedEndTime) return;

    const endTime = Number(storedEndTime);

    const updateTimer = () => {
      const remaining = Math.max(
        0,
        Math.floor((endTime - Date.now()) / 1000)
      );

      setTimeLeft(remaining);

      if (remaining <= 0) {
        localStorage.removeItem("interviewEndTime");
        onTimeUp();
      }
    };
    updateTimer();

     const interval = setInterval(
      updateTimer, 1000
     );

    return () => clearInterval(interval);
  }, [onTimeUp, interviewId]);
  

  // ---------------- FORMAT ----------------
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div
      className="
        bg-[#0b1020]/90 
        backdrop-blur-sm
        border border-white/10 
        rounded-xl sm:rounded-2xl
        px-3 py-2.5 sm:px-5 sm:py-3.5
        flex items-center justify-center gap-1.5 sm:gap-2
        text-white 
        font-black
        text-xs sm:text-sm md:text-base
        w-full
        shadow-lg shadow-black/20
        transition-colors duration-300
      "
    >
      <span className="text-sm sm:text-base animate-pulse"><GiStopwatch size={16} /></span>
      <span className="font-mono tracking-wider tabular-nums">
        {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
};

export default InterviewTimer;