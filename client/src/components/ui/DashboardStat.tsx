import { dashboardStatStyles as style } from "../../styles/DashboardStat.Style";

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
    <div className={style.card}>
      <div className={style.radialGlow} />

      <div className={style.content}>
        <div className={style.info}>
          <p className={style.title}>
            {title}
          </p>

          <h2 className={style.value}>
            {value}
          </h2>
        </div>

        <div className={style.iconSphere}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardStat;