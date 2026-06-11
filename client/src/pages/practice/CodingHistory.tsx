import { useEffect, useState } from "react";
import type { CodingSubmission } from "../../types/codingHistory";
import { getCodingHistory } from "../../services/codingHistoryService";
import { CodingHistoryStyles } from "../../styles/CodingHistoryStyles";
import { useNavigate } from "react-router-dom";
import { CheckCircle, FileCode2, XCircle } from "lucide-react";

const CodingHistory = () => {
  const [history, setHistory] = useState<CodingSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const totalSubmissions = history.length;

  const acceptedCount = history.filter(
    (item) => item.verdict === "Accepted",
  ).length;

  const notAcceptedCount = totalSubmissions - acceptedCount;

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getCodingHistory();
        setHistory(data.submission || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className={CodingHistoryStyles.loading}>
        Loading coding history...
      </div>
    );
  }

  return (
    <div className={CodingHistoryStyles.container}>
      <div className={CodingHistoryStyles.wrapper}>
        {/* Header */}
        <div className={CodingHistoryStyles.header}>
          <div>
            <h1 className={CodingHistoryStyles.title}>
              Coding Submission History
            </h1>

            <p className={CodingHistoryStyles.subtitle}>
              Track your coding performance and improvement journey.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className={CodingHistoryStyles.statsGrid}>
          <div className={CodingHistoryStyles.totalCard}>
            <div className={CodingHistoryStyles.textWrapper}>
              <p className={CodingHistoryStyles.statLabel}>Total Submissions</p>

              <div className={CodingHistoryStyles.submitIconWrapper}>
                <FileCode2 size={22} className="text-cyan-400" />
              </div>
            </div>

            <h2 className={CodingHistoryStyles.statNumber}>
              {totalSubmissions}
            </h2>
            <p className={CodingHistoryStyles.statSubText}>
              All coding attempts
            </p>
          </div>

          <div className={CodingHistoryStyles.acceptedCard}>
            <div className={CodingHistoryStyles.textWrapper}>
              <p className={CodingHistoryStyles.statLabel}>Accepted</p>

              <div className={CodingHistoryStyles.checkIconWrapper}>
                <CheckCircle size={22} className="text-emerald-400" />
              </div>
            </div>

            <h2 className={CodingHistoryStyles.statNumber}>{acceptedCount}</h2>

            <p className={CodingHistoryStyles.statSubText}>
              Successful solutions
            </p>
          </div>

          <div className={CodingHistoryStyles.rejectedCard}>
            <div className={CodingHistoryStyles.textWrapper}>
              <p className={CodingHistoryStyles.statLabel}>Not Accepted</p>

              <div className={CodingHistoryStyles.closeIconWrapper}>
                <XCircle size={22} className="text-red-400" />
              </div>
            </div>

            <h2 className={CodingHistoryStyles.statNumber}>
              {notAcceptedCount}
            </h2>

            <p className={CodingHistoryStyles.statSubText}>Need improvement</p>
          </div>
        </div>

        {/* Table */}
        {history.length === 0 ? (
          <div className={CodingHistoryStyles.empty}>
            No coding submissions found.
          </div>
        ) : (
          <>
            <div className={`${CodingHistoryStyles.tableCard} ${CodingHistoryStyles.desktopTable}`}>
              <div className={CodingHistoryStyles.tableHeader}>
                <div>Question</div>
                <div>Language</div>
                <div>Score</div>
                <div>Verdict</div>
                <div>Date</div>
              </div>

              {history.map((item) => (
                <div
                  key={item._id}
                  onClick={() => navigate(`/practice/coding-history/${item._id}`)}
                  className={`${CodingHistoryStyles.row}`}
                >
                  <div className={CodingHistoryStyles.question}
                    title={item.question}>
                    {item.question}
                  </div>

                  <div className={CodingHistoryStyles.language}>
                    {item.language}
                  </div>

                  <div className={CodingHistoryStyles.score}>
                    {item.score}/10
                    <div className="text-xs text-slate-500 mt-1">
                      {item.passed}/{item.total} passed
                    </div>
                  </div>

                  <div>
                    <span
                      className={
                        item.verdict === "Accepted"
                          ? CodingHistoryStyles.accepted
                          : item.verdict === "Partially Accepted"
                            ? CodingHistoryStyles.partial
                            : CodingHistoryStyles.wrong
                      }
                    >
                      {item.verdict}
                    </span>
                  </div>

                  <div className={CodingHistoryStyles.date}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Card */}
            <div className={CodingHistoryStyles.mobileList}>
              {history.map((item) => (
                <div
                  key={item._id}
                  onClick={() =>
                    navigate(`/practice/coding-history/${item._id}`)
                  }
                  className={CodingHistoryStyles.mobileCard}
                >
                  <h3 className={CodingHistoryStyles.mobileQuestion}>
                    {item.question}
                  </h3>

                  <div className={CodingHistoryStyles.mobileMeta}>
                    <span>Language</span>
                    <span className="text-cyan-400 font-semibold">
                      {item.language}
                    </span>
                  </div>

                  <div className={CodingHistoryStyles.mobileMeta}>
                    <span>Score</span>

                    <span className={CodingHistoryStyles.mobileScore}>
                      {item.score}/10
                    </span>
                  </div>

                  <div className={CodingHistoryStyles.mobileMeta}>
                    <span>Passed</span>

                    <span>
                      {item.passed}/{item.total}
                    </span>
                  </div>

                  <div className={CodingHistoryStyles.mobileBottom}>
                    <span
                      className={
                        item.verdict === "Accepted"
                          ? CodingHistoryStyles.accepted
                          : item.verdict === "Partially Accepted"
                            ? CodingHistoryStyles.partial
                            : CodingHistoryStyles.wrong
                      }
                    >
                      {item.verdict}
                    </span>

                    <span className="text-slate-400 text-sm">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CodingHistory;
