import { Link } from "react-router-dom";
import { forbiddenStyles } from "../../styles/ErrorStyles";

export const Forbidden = () => {
  return (
    <div className={forbiddenStyles.pageWrapper}>
      {/* Background Soft Radial Glow Accent */}
      <div className={forbiddenStyles.ambientGlow} />

      <h1 className={forbiddenStyles.errorCode}>
        403
      </h1>

      <div className={forbiddenStyles.textContainer}>
        <h2 className={forbiddenStyles.errorTitle}>Access Vector Denied</h2>
        <p className={forbiddenStyles.errorDescription}>
          Your profile clearance parameters lack sufficient privilege contexts to inspect this node.
        </p>
      </div>

      <Link to="/dashboard" className={forbiddenStyles.returnButton}>
        Return to Safety Hub
      </Link>
    </div>
  );
};



export default Forbidden;