import { useEffect, useState } from "react";
import {
  FileCode2,
  CheckCircle2,
  TrendingUp,
  Star,
  Code2,
  CalendarRange,
} from "lucide-react";
import { CodingAnalyticsStyles } from "../../styles/CodingAnalyticsStyle";
import { getCodingAnalytics } from "../../services/codingHistoryService";
import type { CodingAnalyticsData } from "../../types/codingAnalytics";
import { usePagination } from "../../hooks/usePagination";
import Pagination from "../../common/Pagination";
import Filters from "../../common/Filters";

const CodingAnalytics = () => {
  const [analytics, setAnalytics] = useState<CodingAnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [verdictFilter, setVerdictFilter] = useState("all");
  const [languageFilter, setLanguageFilter] = useState("all");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getCodingAnalytics();
        setAnalytics(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  const filteredSubmissions = analytics
    ? analytics.recentSubmissions
        .filter((s) => verdictFilter === "all" || s.verdict === verdictFilter)
        .filter(
          (s) => languageFilter === "all" || s.language === languageFilter,
        )
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        )
    : [];

  const { currentPage, setCurrentPage, totalPages, paginatedData } =
    usePagination(filteredSubmissions, 6);

  useEffect(() => {
    setCurrentPage(1);
  }, [verdictFilter, languageFilter, setCurrentPage]);

  if (loading) {
    return (
      <div className={CodingAnalyticsStyles.loader}>Loading Analytics.....</div>
    );
  }

  if (!analytics) {
    return (
      <div className={CodingAnalyticsStyles.loader}>Analytics unavailable.</div>
    );
  }

  const getVerdictBorderColor = (verdict: string) => {
    if (verdict === "Accepted")
      return "hover:border-emerald-500/30 border-l-4 border-l-emerald-500/40";
    if (verdict === "Partially Accepted")
      return "hover:border-amber-500/30 border-l-4 border-l-amber-500/40";
    return "hover:border-red-500/30 border-l-4 border-l-red-500/40";
  };

  const languages = Object.keys(analytics.languageDistribution);
  return (
    <>
      <div className={CodingAnalyticsStyles.container}>
        <div className={CodingAnalyticsStyles.wrapper}>
          {/* Header */}
          <div className={CodingAnalyticsStyles.header}>
            <h1 className={CodingAnalyticsStyles.title}>Coding Analytics</h1>
            <p className={CodingAnalyticsStyles.subtitle}>
              Track your coding growth, performance trends and problem-solving
              consistency.
            </p>
          </div>

          {/* Overview */}
          <div className={CodingAnalyticsStyles.overviewCard}>
            <div>
              <p className={CodingAnalyticsStyles.overviewLabel}>
                Acceptance Rate
              </p>
              <h2 className={CodingAnalyticsStyles.overviewValue}>
                {analytics.acceptanceRate}%
              </h2>
            </div>
            <div className={CodingAnalyticsStyles.progressTrack}>
              <div
                className={CodingAnalyticsStyles.progressFill}
                style={{ width: `${analytics.acceptanceRate}%` }}
              />
            </div>
            <div className={CodingAnalyticsStyles.overviewBottom}>
              <span>
                Average Score: <strong> {analytics.averageScore}/10</strong>
              </span>
              <span>
                Favorite Language:{" "}
                <strong> {analytics.favoriteLanguage}</strong>
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className={CodingAnalyticsStyles.statsGrid}>
            <div className={CodingAnalyticsStyles.totalCard}>
              <div className={CodingAnalyticsStyles.cardTop}>
                <p>Total Submissions</p>
                <div className={CodingAnalyticsStyles.iconCyan}>
                  <FileCode2 size={20} />
                </div>
              </div>
              <h3>{analytics.totalSubmissions}</h3>
              <span>All coding attempts</span>
            </div>

            <div className={CodingAnalyticsStyles.acceptedCard}>
              <div className={CodingAnalyticsStyles.cardTop}>
                <p>Accepted</p>
                <div className={CodingAnalyticsStyles.iconGreen}>
                  <CheckCircle2 size={20} />
                </div>
              </div>
              <h3>{analytics.acceptedCount}</h3>
              <span>Successful solutions</span>
            </div>

            <div className={CodingAnalyticsStyles.rateCard}>
              <div className={CodingAnalyticsStyles.cardTop}>
                <p>Success Rate</p>
                <div className={CodingAnalyticsStyles.iconPurple}>
                  <TrendingUp size={20} />
                </div>
              </div>
              <h3>{analytics.acceptanceRate}%</h3>
              <span>Overall performance</span>
            </div>

            <div className={CodingAnalyticsStyles.scoreCard}>
              <div className={CodingAnalyticsStyles.cardTop}>
                <p>Average Score</p>
                <div className={CodingAnalyticsStyles.iconAmber}>
                  <Star size={20} />
                </div>
              </div>
              <h3>{analytics.averageScore}</h3>
              <span>Across submissions</span>
            </div>

            <div className={CodingAnalyticsStyles.languageCard}>
              <div className={CodingAnalyticsStyles.cardTop}>
                <p>Favorite Language</p>
                <div className={CodingAnalyticsStyles.iconBlue}>
                  <Code2 size={20} />
                </div>
              </div>
              <h3>{analytics.favoriteLanguage}</h3>
              <span>Most used language</span>
            </div>
          </div>

          <div className={CodingAnalyticsStyles.analyticsGrid}>
            {/* Language Distribution */}
            <div className={CodingAnalyticsStyles.distributionCard}>
              <h2 className={CodingAnalyticsStyles.sectionTitle}>
                Language Usage
              </h2>
              {Object.entries(analytics.languageDistribution).map(
                ([language, count]) => {
                  const percentage = (count / analytics.totalSubmissions) * 100;
                  return (
                    <div
                      key={language}
                      className={CodingAnalyticsStyles.distributionItem}
                    >
                      <div className={CodingAnalyticsStyles.distributionHeader}>
                        <span
                          className={CodingAnalyticsStyles.distributionLabel}
                        >
                          {language}
                        </span>
                        <span
                          className={CodingAnalyticsStyles.distributionValue}
                        >
                          {count}
                        </span>
                      </div>
                      <div className={CodingAnalyticsStyles.distributionTrack}>
                        <div
                          className={CodingAnalyticsStyles.distributionFill}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                },
              )}
            </div>

            {/* Verdict Distribution */}
            <div className={CodingAnalyticsStyles.distributionCard}>
              <h2 className={CodingAnalyticsStyles.sectionTitle}>
                Verdict Breakdown
              </h2>
              {Object.entries(analytics.verdictDistribution).map(
                ([verdict, count]) => {
                  const percentage = (count / analytics.totalSubmissions) * 100;
                  return (
                    <div
                      key={verdict}
                      className={CodingAnalyticsStyles.distributionItem}
                    >
                      <div className={CodingAnalyticsStyles.distributionHeader}>
                        <span
                          className={CodingAnalyticsStyles.distributionLabel}
                        >
                          {verdict}
                        </span>
                        <span
                          className={CodingAnalyticsStyles.distributionValue}
                        >
                          {count}
                        </span>
                      </div>
                      <div className={CodingAnalyticsStyles.distributionTrack}>
                        <div
                          className={CodingAnalyticsStyles.distributionFill}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>

          {/* Recent Submissions Section */}
          <div className={CodingAnalyticsStyles.activityCard}>
            {/* Title & Filters Row */}
            <div className={CodingAnalyticsStyles.textWrapper}>
              <div className="space-y-1">
                <h2
                  className={CodingAnalyticsStyles.sectionTitle}
                  style={{ marginBottom: "4px" }}
                >
                  Recent Submissions
                </h2>
                <span className={CodingAnalyticsStyles.text}>
                  {filteredSubmissions.length} Results
                </span>
              </div>

              {/* Filters wrapped neatly in its styled utility rule */}
              <Filters
                verdictFilter={verdictFilter}
                languageFilter={languageFilter}
                languages={languages}
                onVerdictChange={setVerdictFilter}
                onLanguageChange={setLanguageFilter}
                onReset={() => {
                  setVerdictFilter("all");
                  setLanguageFilter("all");
                }}
              />
            </div>

            {/* Grid Container */}
            <div className={CodingAnalyticsStyles.recentGrid}>
              {paginatedData.map((item) => (
                <div
                  key={item._id}
                  className={`${CodingAnalyticsStyles.recentCard} ${getVerdictBorderColor(item.verdict)}`}
                >
                  <div className={CodingAnalyticsStyles.badgeWrapper}>
                    <span className={CodingAnalyticsStyles.badge}>
                      {item.language}
                    </span>
                    <span className={CodingAnalyticsStyles.scoreBadge}>
                      {item.score}/10
                    </span>
                  </div>

                  <h3 className={CodingAnalyticsStyles.recentQuestion}>
                    {item.question}
                  </h3>

                  <div className={CodingAnalyticsStyles.recentMeta}>
                    <span className={CodingAnalyticsStyles.date}>
                      <CalendarRange size={14} className="text-slate-500" />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                    <span
                      className={
                        item.verdict === "Accepted"
                          ? CodingAnalyticsStyles.verdictAccepted
                          : item.verdict === "Partially Accepted"
                            ? CodingAnalyticsStyles.verdictPartial
                            : CodingAnalyticsStyles.verdictFailed
                      }
                    >
                      {item.verdict}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8 pt-6 border-t border-white/[0.04] w-full flex justify-center overflow-hidden">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CodingAnalytics;
