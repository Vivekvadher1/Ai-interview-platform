import { footerStyles as styles } from "../../styles/FooterStyles";

interface FooterProps {
  isDashboard?: boolean;
}

const Footer = ({ isDashboard = false }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer(isDashboard)}>
      <div className={styles.container}>
        <div className={styles.copyright}>
          <span>
            &copy; {currentYear} AI Interview System Logic. All matrix data
            reserved.
          </span>
        </div>

        <div className={styles.links}>
          <a href="#terms" className={styles.termsLink}>
            TERMS_OF_SERVICE
          </a>

          <a href="#privacy" className={styles.privacyLink}>
            PRIVACY_POLICY
          </a>

          <span className={styles.version}>
            v1.0.4-PROD
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;