import { useNavigate } from "react-router-dom";
import { MdDelete, MdDoubleArrow } from "react-icons/md";
import { difficultyBadges, styles } from "../../styles/InterviewCardStyles";

interface InterviewCardProps {
  role: string;
  difficulty: string;
  experience: number;
  technologies: string[];
  createdAt: string;
  id: string;
  onDelete?: (id: string) => void;
}

// Strict styling token maps for difficulty indicator tracking

const InterviewCard = ({ id, role, difficulty, experience, technologies, createdAt, onDelete }: InterviewCardProps) => {
  const navigate = useNavigate();
  const currentBadgeStyle = difficultyBadges[difficulty as keyof typeof difficultyBadges] || difficultyBadges.Medium;

  const handleInternalDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // Prevents navigate() on the parent component container from triggering
    if (onDelete) {
      onDelete(id);
    }
  };

  return (
    <div onClick={() => navigate(`/interviews/${id}`)} className={`${styles.cardContainer} group`}>
      {/* BACKGROUND GRAPHIC CONTENT FLOATS */}
      <div className={styles.animatedBg} />
      <div className={styles.gradientBorder} />
      <div className={styles.cursorGlow} />

      {/* COMPONENT FOREGROUND CONTENT HERO */}
      <div className="relative z-20 w-full flex flex-col justify-between h-full space-y-5 sm:space-y-6">

        {/* TOP META ROW */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
            <div className={styles.avatarBox}>💼</div>
            <div className="min-w-0 space-y-0.5 flex-1">
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight truncate group-hover:text-violet-100 transition-colors">
                {role}
              </h2>
              <p className="text-xs font-medium text-slate-400 tracking-wide">
                {experience} {experience === 1 ? "Year" : "Years"}
              </p>
            </div>
          </div>

          {/* Difficulty badge scales cleanly on ultra-small displays */}
          <div className="flex items-center gap-2 shrink-0">

            <span className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-widest backdrop-blur-md transition-all duration-300 shrink-0 ${currentBadgeStyle}`}>
              {difficulty}
            </span>

            {onDelete && (
              <button
                onClick={handleInternalDelete}
                title="Delete Session"
                className={styles.deleteBtn}
              >
                <MdDelete />
              </button>
            )}
          </div>
        </div>

        {/* INTEGRATED SKILLS FLEX HUB */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 min-h-[32px] sm:min-h-[36px]">
          {technologies.slice(0, 3).map((tech) => (
            <span key={tech} className={styles.techTag}>
              {tech}
            </span>
          ))}
          {technologies.length > 3 && (
            <span className={styles.tagCounter}>
              +{technologies.length - 3}
            </span>
          )}
        </div>

        {/* BOTTOM METADATA HUB SECTION */}
        <div className="pt-3.5 sm:pt-4 border-t border-white/[0.05] flex items-center justify-between gap-2">
          <div className="space-y-0.5">
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-500 block">
              Session Date
            </span>
            <span className="text-xs font-semibold text-slate-300 font-mono tracking-tight">
              {new Date(createdAt).toLocaleDateString(undefined, {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-bold text-violet-400 tracking-tight group-hover:text-fuchsia-400 transition-colors duration-300">
            <span>Open</span>
            <span className="text-sm sm:text-base font-normal transform group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
              <MdDoubleArrow />
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InterviewCard;