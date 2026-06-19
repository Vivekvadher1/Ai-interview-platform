import { useEffect, useState } from "react";
import {
  FileCode2,
  CheckCircle2,
  TrendingUp,
  CalendarRange,
} from "lucide-react";
import { getCodingAnalytics } from "../../services/codingHistoryService";
import type { CodingAnalyticsData } from "../../types/codingAnalytics";
import { usePagination } from "../../hooks/usePagination";
import Pagination from "../../common/Pagination";
import Filters from "../../common/Filters";
import { CodingAnalyticsStyles } from "../../styles/CodingPracticeStyles";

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
        console.error("Analytics pipeline exception:", error);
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
      <div className={CodingAnalyticsStyles.loaderContainer}>
        <div className={CodingAnalyticsStyles.loaderSpinner} />
        <span className={CodingAnalyticsStyles.loaderText}>
          Compiling dashboard parameters...
        </span>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className={CodingAnalyticsStyles.emptyContainer}>
        Analytics telemetry data unavailable.
      </div>
    );
  }

  const languages = Object.keys(analytics.languageDistribution);

  return (
    <div className={CodingAnalyticsStyles.container}>
      <div className={CodingAnalyticsStyles.wrapper}>
        {/* Header Section */}
        <div className={CodingAnalyticsStyles.header}>
          <h1 className={CodingAnalyticsStyles.title}>Coding Analytics</h1>
          <p className={CodingAnalyticsStyles.subtitle}>
            Track your coding growth, performance trends and problem-solving
            consistency.
          </p>
        </div>

        {/* Core Metric Overview Panel */}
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
              Average Score: <strong>{analytics.averageScore}/10</strong>
            </span>
            <span>
              Favorite Language: <strong>{analytics.favoriteLanguage}</strong>
            </span>
          </div>
        </div>

        {/* Highlights Stats Row Grid */}
        <div className={CodingAnalyticsStyles.statsGrid}>
          {/* Submission Card */}
          <div className={CodingAnalyticsStyles.totalCard}>
            <div className={CodingAnalyticsStyles.cardTop}>
              <p>Total Submissions</p>
              <div className={CodingAnalyticsStyles.iconCyan}>
                <FileCode2 size={20} />
              </div>
            </div>
            <h3 className={CodingAnalyticsStyles.cardValueText}>
              {analytics.totalSubmissions}
            </h3>
            <span className={CodingAnalyticsStyles.cardSubscriptLabel}>
              All coding attempts
            </span>
          </div>

          {/* Accepted Card */}
          <div className={CodingAnalyticsStyles.acceptedCard}>
            <div className={CodingAnalyticsStyles.cardTop}>
              <p>Accepted</p>
              <div className={CodingAnalyticsStyles.iconGreen}>
                <CheckCircle2 size={20} />
              </div>
            </div>
            <h3 className={CodingAnalyticsStyles.cardValueText}>
              {analytics.acceptedCount}
            </h3>
            <span className={CodingAnalyticsStyles.cardSubscriptLabel}>
              Successful solutions
            </span>
          </div>

          {/* Success Rate Card */}
          <div className={CodingAnalyticsStyles.rateCard}>
            <div className={CodingAnalyticsStyles.cardTop}>
              <p>Success Rate</p>
              <div className={CodingAnalyticsStyles.iconPurple}>
                <TrendingUp size={20} />
              </div>
            </div>
            <h3 className={CodingAnalyticsStyles.cardValueText}>
              {analytics.acceptanceRate}%
            </h3>
            <span className={CodingAnalyticsStyles.cardSubscriptLabel}>
              Overall performance
            </span>
          </div>
        </div>

        {/* Distribution Data Splitting Charts Layout */}
        <div className={CodingAnalyticsStyles.analyticsGrid}>
          {/* Language Distribution Panel */}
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
                      <span className={CodingAnalyticsStyles.distributionLabel}>
                        {language}
                      </span>
                      <span className={CodingAnalyticsStyles.distributionValue}>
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

          {/* Verdict Distribution Panel */}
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
                      <span className={CodingAnalyticsStyles.distributionLabel}>
                        {verdict}
                      </span>
                      <span className={CodingAnalyticsStyles.distributionValue}>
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

        {/* Activity & Recent Stream Submissions */}
        <div className={CodingAnalyticsStyles.activityCard}>
          <div className={CodingAnalyticsStyles.textWrapper}>
            <div className={CodingAnalyticsStyles.recentHeaderTitleGroup}>
              <h2
                className={CodingAnalyticsStyles.recentSubmissionsHeaderTitle}
              >
                Recent Submissions
              </h2>
              <span className={CodingAnalyticsStyles.text}>
                {filteredSubmissions.length} Results
              </span>
            </div>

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

          <div className={CodingAnalyticsStyles.recentGrid}>
            {paginatedData.map((item) => (
              <div
                key={item._id}
                className={CodingAnalyticsStyles.recentCard(item.verdict)}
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
                    className={CodingAnalyticsStyles.verdictBadge(item.verdict)}
                  >
                    {item.verdict}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className={CodingAnalyticsStyles.paginationToolbarWrapper}>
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
  );
};

export default CodingAnalytics;
