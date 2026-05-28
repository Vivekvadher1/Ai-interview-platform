import { useEffect, useState } from "react";

type Props = {
  onTimeUp: () => void;
};

const InterviewTimer = ({ onTimeUp }: Props) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {

    // ---------------- GET END TIME ----------------

    const storedEndTime =
      localStorage.getItem("interviewEndTime");

    if (!storedEndTime) return;

    const endTime = Number(storedEndTime);

    const interval = setInterval(() => {

      const remaining =
        Math.max(
          0,
          Math.floor((endTime - Date.now()) / 1000)
        );

      setTimeLeft(remaining);

      if (remaining <= 0) {

        clearInterval(interval);

        localStorage.removeItem(
          "interviewEndTime"
        );

        onTimeUp();
      }

    }, 1000);

    return () => clearInterval(interval);

  }, [onTimeUp]);

  // ---------------- FORMAT ----------------

  const minutes =
    Math.floor(timeLeft / 60);

  const seconds =
    timeLeft % 60;

  return (
    <div
      className="
      bg-[#0b1020]
      border border-white/10
      rounded-2xl
      px-5 py-4
      flex items-center justify-center
      text-white
      font-bold
      "
    >
      ⏳ {String(minutes).padStart(2, "0")}:
      {String(seconds).padStart(2, "0")}
    </div>
  );
};

export default InterviewTimer;