import type { InterviewSessionListItem } from "../../services/adminService"

type Props = {
    sessions: InterviewSessionListItem[];
    onSelectCandidate: (id: string) => void;
};

export const SessionFeed = ({ sessions, onSelectCandidate }: Props) => {
  return (
    <div className="bg-[#090f24]/80 border border-white/[0.06] rounded-2xl p-5 shadow-xl backdrop-blur-xl animate-fadeIn">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
        Active Candidate Evaluation Queue
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="text-xs uppercase text-slate-500 font-bold border-b border-white/[0.06]">
            <tr>
              <th className="pb-3 px-4">Candidate</th>
              <th className="pb-3 px-4">Target Role</th>
              <th className="pb-3 px-4">Session Date</th>
              <th className="pb-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {sessions.map((session) => (
              <tr key={session._id} className="hover:bg-white/[0.01] transition-colors">
                <td className="py-4 px-4">
                  <p className="font-bold text-white">{session.user?.name || "Anonymous"}</p>
                  <p className="text-xs text-slate-500 font-mono">{session.user?.email}</p>
                </td>
                <td className="py-4 px-4 align-middle text-slate-200 font-medium">{session.role}</td>
                <td className="py-4 px-4 align-middle text-slate-400 font-mono text-xs">
                  {new Date(session.createdAt).toLocaleDateString()}
                </td>
                <td className="py-4 px-4 align-middle text-right">
                  <button
                    onClick={() => onSelectCandidate(session._id)}
                    className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-bold transition shadow-md"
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
  );
};