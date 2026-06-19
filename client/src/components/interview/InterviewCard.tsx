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

const InterviewCard = ({ id, role, difficulty, experience, technologies, createdAt, onDelete }: InterviewCardProps) => {
  const navigate = useNavigate();
  const currentBadgeStyle = difficultyBadges[difficulty as keyof typeof difficultyBadges] || difficultyBadges.Medium;

  const handleInternalDelete = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(id);
    }
  };

  return (
    <div onClick={() => navigate(`/interviews/${id}`)} className={styles.cardContainer}>
      {/* BACKGROUND GRAPHIC CONTENT FLOATS */}
      <div className={styles.animatedBg} />
      <div className={styles.gradientBorder} />
      <div className={styles.cursorGlow} />

      {/* COMPONENT FOREGROUND CONTENT HERO */}
      <div className={styles.cardContentWrapper}>

        {/* TOP META ROW */}
        <div className={styles.metaHeaderRow}>
          {/* Left Avatar Container */}
          <div className={styles.avatarBox}>💼</div>

          {/* Right Layout Block */}
          <div className={styles.rightContentBlock}>

            {/* Split Row: Title on left, badges on right */}
            <div className={styles.titleBadgeRow}>
              <h2 className={styles.cardTitle}>
                {role}
              </h2>

              <div className={styles.rightBadgeGroup}>
                <span className={`${styles.badgeBase} ${currentBadgeStyle}`}>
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

            {/* Subtitle Details */}
            <p className={styles.cardSubTitle}>
              {experience} {experience === 1 ? "Year" : "Years"}
            </p>

          </div>
        </div>

        {/* INTEGRATED SKILLS FLEX HUB */}
        <div className={styles.skillsFlexHub}>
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
        <div className={styles.footerMetadataRow}>
          <div className={styles.footerDateGroup}>
            <span className={styles.footerDateLabel}>
              Session Date
            </span>
            <span className={styles.footerDateValue}>
              {new Date(createdAt).toLocaleDateString(undefined, {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </span>
          </div>

          <div className={styles.footerOpenIndicator}>
            <span>Open</span>
            <span className={styles.footerOpenArrow}>
              <MdDoubleArrow />
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InterviewCard;