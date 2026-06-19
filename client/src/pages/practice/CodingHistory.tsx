import { useEffect, useState } from "react";
import type { CodingSubmission } from "../../types/codingHistory";
import { getCodingHistory } from "../../services/codingHistoryService";
import { useNavigate } from "react-router-dom";
import { BarChart3, CheckCircle, FileCode2, XCircle } from "lucide-react";
import Pagination from "../../common/Pagination";
import { usePagination } from "../../hooks/usePagination";
import Filters from "../../common/Filters";
import { CodingHistoryStyles } from "../../styles/CodingPracticeStyles";

const CodingHistory = () => {
  const [history, setHistory] = useState<CodingSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [verdictFilter, setVerdictFilter] = useState("all");
  const [languageFilter, setLanguageFilter] = useState("all");
  const navigate = useNavigate();

  // Optimized Filter Pipeline
  const filteredHistory = history
    .filter((item) => verdictFilter === "all" || item.verdict === verdictFilter)
    .filter((item) => languageFilter === "all" || item.language === languageFilter);

  const { currentPage, setCurrentPage, totalPages, paginatedData } =
    usePagination(filteredHistory, 6);

  const totalSubmissions = history.length;
  const acceptedCount = history.filter((item) => item.verdict === "Accepted").length;
  const notAcceptedCount = totalSubmissions - acceptedCount;

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getCodingHistory();
        setHistory(data.submission || []);
      } catch (error) {
        console.error("History pipeline data fault:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [verdictFilter, languageFilter, setCurrentPage]);

  if (loading) {
    return (
      <div className={CodingHistoryStyles.loaderFrame}>
        <div className={CodingHistoryStyles.loaderRing} />
        <span className={CodingHistoryStyles.loaderLabel}>
          Synchronizing repository database...
        </span>
      </div>
    );
  }

  const languages = [...new Set(history.map((item) => item.language))];

  return (
    <div className={CodingHistoryStyles.container}>
      <div className={CodingHistoryStyles.wrapper}>

        {/* Header Section */}
        <div className={CodingHistoryStyles.header}>
          <div>
            <h1 className={CodingHistoryStyles.title}>Coding Submission History</h1>
            <p className={CodingHistoryStyles.subtitle}>
              Track your coding performance and improvement journey.
            </p>
          </div>

          <button
            onClick={() => navigate("/practice/coding-analytics")}
            className={CodingHistoryStyles.analyticsButton}
            type="button"
          >
            <BarChart3 size={16} className="shrink-0" />
            <span>Analytics Summary</span>
          </button>
        </div>

        {/* Global Metric Cards Row */}
        <div className={CodingHistoryStyles.statsGrid}>
          <div className={CodingHistoryStyles.totalCard}>
            <div className={CodingHistoryStyles.textWrapper}>
              <p className={CodingHistoryStyles.statLabel}>Total Submissions</p>
              <div className={CodingHistoryStyles.submitIconWrapper}>
                <FileCode2 size={20} className="text-cyan-400" />
              </div>
            </div>
            <h2 className={CodingHistoryStyles.statNumber}>{totalSubmissions}</h2>
            <p className={CodingHistoryStyles.statSubText}>All coding attempts</p>
          </div>

          <div className={CodingHistoryStyles.acceptedCard}>
            <div className={CodingHistoryStyles.textWrapper}>
              <p className={CodingHistoryStyles.statLabel}>Accepted</p>
              <div className={CodingHistoryStyles.checkIconWrapper}>
                <CheckCircle size={20} className="text-emerald-400" />
              </div>
            </div>
            <h2 className={CodingHistoryStyles.statNumber}>{acceptedCount}</h2>
            <p className={CodingHistoryStyles.statSubText}>Successful solutions</p>
          </div>

          <div className={CodingHistoryStyles.rejectedCard}>
            <div className={CodingHistoryStyles.textWrapper}>
              <p className={CodingHistoryStyles.statLabel}>Not Accepted</p>
              <div className={CodingHistoryStyles.closeIconWrapper}>
                <XCircle size={20} className="text-rose-400" />
              </div>
            </div>
            <h2 className={CodingHistoryStyles.statNumber}>{notAcceptedCount}</h2>
            <p className={CodingHistoryStyles.statSubText}>Need improvement</p>
          </div>
        </div>

        {/* Filters Toolbar Row Container */}
        <div className={CodingHistoryStyles.filterWrapper}>
          <div>
            <h2 className={CodingHistoryStyles.filterText}>Submission Log</h2>
            <p className={CodingHistoryStyles.filterSubtext}>
              {filteredHistory.length} attempts found
            </p>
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

        {/* Main Records Display Module */}
        {filteredHistory.length === 0 ? (
          <div className={CodingHistoryStyles.empty}>
            No historical logs matched those selection filters.
          </div>
        ) : (
          <div className={CodingHistoryStyles.logDisplayWrapperFrame}>

            {/* Desktop Modern View Grid */}
            <div className={`${CodingHistoryStyles.tableCard} ${CodingHistoryStyles.desktopTable}`}>
              <div className={CodingHistoryStyles.tableHeader}>
                <div>Problem Question</div>
                <div>Runtime Env</div>
                <div>Evaluation Metrics</div>
                <div>System Status</div>
                <div>Timestamp</div>
              </div>

              {paginatedData.map((item) => (
                <div
                  key={item._id}
                  onClick={() => navigate(`/practice/coding-history/${item._id}`)}
                  className={CodingHistoryStyles.row(item.verdict)}
                >
                  <div className={CodingHistoryStyles.question} title={item.question}>
                    {item.question}
                  </div>

                  <div className={CodingHistoryStyles.language}>{item.language}</div>

                  <div className={CodingHistoryStyles.score}>
                    <span className="font-mono font-bold text-slate-200">{item.score}/10</span>
                    <div className={CodingHistoryStyles.passedScore}>
                      {item.passed} / {item.total} test cases
                    </div>
                  </div>

                  <div>
                    <span className={CodingHistoryStyles.verdictBadge(item.verdict)}>
                      {item.verdict}
                    </span>
                  </div>

                  <div className={CodingHistoryStyles.date}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Cards Stack Layout List View */}
            <div className={CodingHistoryStyles.mobileList}>
              {paginatedData.map((item) => (
                <div
                  key={item._id}
                  onClick={() => navigate(`/practice/coding-history/${item._id}`)}
                  className={CodingHistoryStyles.mobileCard(item.verdict)}
                >
                  <h3 className={CodingHistoryStyles.mobileQuestion}>{item.question}</h3>

                  <div className={CodingHistoryStyles.mobileMeta}>
                    <span>Language Environment</span>
                    <span className="text-cyan-400 font-semibold">{item.language}</span>
                  </div>

                  <div className={CodingHistoryStyles.mobileMeta}>
                    <span>Score / Unit Weight</span>
                    <span className={CodingHistoryStyles.mobileScore}>{item.score}/10</span>
                  </div>

                  <div className={CodingHistoryStyles.mobileMeta}>
                    <span>Passed Asserts</span>
                    <span className="text-slate-300 font-mono text-xs">
                      {item.passed} / {item.total}
                    </span>
                  </div>

                  <div className={CodingHistoryStyles.mobileBottom}>
                    <span className={CodingHistoryStyles.verdictBadge(item.verdict)}>
                      {item.verdict}
                    </span>
                    <span className={CodingHistoryStyles.mobileDate}>
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Global Table Pagination Navigation System Row */}
            {totalPages > 1 && (
              <div className={CodingHistoryStyles.paginationLayoutWrapperContainer}>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CodingHistory;