import Pagination from "../../common/Pagination";
import { sessionFeedStyles } from "../../styles/AdminStyles";
import type { InterviewSessionListItem } from "../../types/admin";

type Props = {
  sessions: InterviewSessionListItem[];
  onSelectCandidate: (id: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export const SessionFeed = ({
  sessions,
  onSelectCandidate,
  currentPage,
  totalPages,
  onPageChange,
}: Props) => {
  return (
    <>
      <div className={sessionFeedStyles.wrapper}>
        <h3 className={sessionFeedStyles.title}>
          Active Candidate Evaluation Queue
        </h3>

        <div className={sessionFeedStyles.tableWrapper}>
          <table className={sessionFeedStyles.table}>
            <thead className={sessionFeedStyles.tableHead}>
              <tr>
                <th className={sessionFeedStyles.tableHeaderCell}>Candidate</th>
                <th className={sessionFeedStyles.tableHeaderCell}>Target Role</th>
                <th className={sessionFeedStyles.tableHeaderCell}>Session Date</th>
                <th className={sessionFeedStyles.tableHeaderAction}>Action</th>
              </tr>
            </thead>

            <tbody className={sessionFeedStyles.tableBody}>
              {sessions.map((session) => (
                <tr
                  key={session._id}
                  className={sessionFeedStyles.tableRow}
                >
                  <td className={sessionFeedStyles.tableCell}>
                    <p className={sessionFeedStyles.candidateName}>
                      {session.user?.name || "Anonymous"}
                    </p>

                    <p className={sessionFeedStyles.candidateEmail}>
                      {session.user?.email}
                    </p>
                  </td>

                  <td className={sessionFeedStyles.roleCell}>
                    {session.role}
                  </td>

                  <td className={sessionFeedStyles.dateCell}>
                    {new Date(session.createdAt).toLocaleDateString()}
                  </td>

                  <td className={sessionFeedStyles.actionCell}>
                    <button
                      onClick={() =>
                        onSelectCandidate(session._id)
                      }
                      className={sessionFeedStyles.actionButton}
                    >
                      Analyze Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={sessionFeedStyles.paginationWrapper}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      </div>
    </>
  );
};