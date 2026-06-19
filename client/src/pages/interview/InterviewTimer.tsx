import { useEffect, useState } from "react";
import { GiStopwatch } from "react-icons/gi";
import { TimerStyles } from "../../styles/InterviewStyles";

type Props = {
  interviewId: string;
  onTimeUp: () => void;
  variant?: "standard" | "compact";
};

const InterviewTimer = ({ interviewId, onTimeUp, variant = "standard" }: Props) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const timerKey = `interviewEndTime_${interviewId}`;
    const storedEndTime = localStorage.getItem(timerKey);
    if (!storedEndTime) return;

    const endTime = Number(storedEndTime);

    const updateTimer = () => {
      const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      setTimeLeft(remaining);

      if (remaining <= 0) {
        localStorage.removeItem(timerKey);
        onTimeUp();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [onTimeUp, interviewId]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const isCriticalZone = timeLeft <= 180;
  const isCompact = variant === "compact";

  return (
    <div className={TimerStyles.layoutCard(isCriticalZone, isCompact)}>
      <div className={TimerStyles.iconTextContainer(isCriticalZone)}>
        <GiStopwatch className={TimerStyles.iconGlyph} />
        {/* Hidden on mobile viewports to preserve layout boundaries */}
        <span className={TimerStyles.sessionLabel}>
          Session Window Remaining
        </span>
      </div>

      <div className={TimerStyles.countdownSegmentFrame}>
        <div className={TimerStyles.digitCluster}>
          <span className={TimerStyles.timeValueText}>
            {String(minutes).padStart(2, "0")}
          </span>
          <span className={TimerStyles.metricUnitSubscript}>m</span>
        </div>

        <span className={TimerStyles.timeSeparatorAnimation(isCriticalZone)}>:</span>

        <div className={TimerStyles.digitCluster}>
          <span className={TimerStyles.timeValueText}>
            {String(seconds).padStart(2, "0")}
          </span>
          <span className={TimerStyles.metricUnitSubscript}>s</span>
        </div>
      </div>
    </div>
  );
};

export default InterviewTimer;