import { useEffect, useState } from "react";

interface InterviewTimerProps {
  durationInMinutes: number;

  onTimeUp: () => void;
}

const InterviewTimer = ({
  durationInMinutes,
  onTimeUp,
}: InterviewTimerProps) => {
  // ---------------- TOTAL TIME ----------------

  const totalSeconds =
    durationInMinutes * 60;

  // ---------------- STATE ----------------

  const [timeLeft, setTimeLeft] =
    useState(totalSeconds);

  // ---------------- TIMER ----------------

  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();

      return;
    }

    const interval =
      setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);

    return () =>
      clearInterval(interval);
  }, [timeLeft, onTimeUp]);

  // ---------------- FORMAT ----------------

  const minutes = Math.floor(
    timeLeft / 60
  );

  const seconds =
    timeLeft % 60;

  const formattedTime = `${String(
    minutes
  ).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;

  // ---------------- PROGRESS ----------------

  const percentage =
    (timeLeft / totalSeconds) * 100;

  // ---------------- WARNING ----------------

  const isWarning =
    timeLeft <= 60;

  return (
    <div
      className="
        relative

        overflow-hidden

        rounded-3xl

        border border-white/10

        bg-slate-900/70

        backdrop-blur-2xl

        p-5
      "
    >
      {/* GLOW */}

      <div
        className={`
          absolute
          top-0
          right-0

          w-32
          h-32

          rounded-full

          blur-3xl

          ${
            isWarning
              ? "bg-red-500/20"
              : "bg-violet-500/10"
          }
        `}
      />

      <div className="relative z-10">
        {/* HEADER */}

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-400 text-sm">
              Interview Timer
            </p>

            <h2 className="text-xl font-bold mt-1">
              Remaining Time
            </h2>
          </div>

          <div
            className={`
              px-4 py-2

              rounded-2xl

              text-lg font-black

              ${
                isWarning
                  ? `
                    bg-red-500/10
                    text-red-400
                    border border-red-500/20
                  `
                  : `
                    bg-violet-500/10
                    text-violet-300
                    border border-violet-500/20
                  `
              }
            `}
          >
            {formattedTime}
          </div>
        </div>

        {/* PROGRESS */}

        <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
          <div
            style={{
              width: `${percentage}%`,
            }}
            className={`
              h-full
              transition-all
              duration-1000

              ${
                isWarning
                  ? "bg-red-500"
                  : "bg-gradient-to-r from-violet-500 to-fuchsia-500"
              }
            `}
          />
        </div>

        {/* WARNING */}

        {isWarning && (
          <p className="text-red-400 text-sm mt-3 animate-pulse">
            Less than 1 minute remaining
          </p>
        )}
      </div>
    </div>
  );
};

export default InterviewTimer;