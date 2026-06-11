import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CodeEditor from "@monaco-editor/react";

import { getCodingSubmission } from "../../services/codingHistoryService";
import { CodingSubmissionDetailsStyles } from "../../styles/CodingSubmissionDetailsStyles";
import type { CodingSubmissionDetail } from "../../types/codingHistory";

const CodingSubmissionDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [submission, setSubmission] = useState<CodingSubmissionDetail | null>(
        null,
    );

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSubmission = async () => {
            try {
                if (!id) return;

                const data = await getCodingSubmission(id);

                setSubmission(data.submission);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchSubmission();
    }, [id]);

    if (loading) {
        return (
            <div className={CodingSubmissionDetailsStyles.loadingContainer}>
                Loading submission...
            </div>
        );
    }

    if (!submission) {
        return (
            <div className={CodingSubmissionDetailsStyles.emptyContainer}>
                <h2>Submission Not Found</h2>

                <button
                    onClick={() => navigate("/practice/coding-history")}
                    className={CodingSubmissionDetailsStyles.backButton}
                >
                    Back To History
                </button>
            </div>
        );
    }

    const accuracy =
        submission.total > 0
            ? Math.round((submission.passed / submission.total) * 100)
            : 0;

    const verdictClass =
        submission.verdict === "Accepted"
            ? CodingSubmissionDetailsStyles.accepted
            : submission.verdict === "Partially Accepted"
                ? CodingSubmissionDetailsStyles.partial
                : CodingSubmissionDetailsStyles.failed;

    return (
        <div className={CodingSubmissionDetailsStyles.container}>
            <div className={CodingSubmissionDetailsStyles.wrapper}>
                {/* Header */}

                <div className={CodingSubmissionDetailsStyles.header}>
                    <div>
                        <h1 className={CodingSubmissionDetailsStyles.title}>
                            Submission Details
                        </h1>

                        <p className={CodingSubmissionDetailsStyles.subtitle}>
                            Review your coding attempt and evaluation results.
                        </p>
                    </div>

                    <span
                        className={`${CodingSubmissionDetailsStyles.verdictBadge} ${verdictClass}`}
                    >
                        {submission.verdict}
                    </span>
                </div>

                {/* Stats */}

                <div className={CodingSubmissionDetailsStyles.statsGrid}>
                    <div className={CodingSubmissionDetailsStyles.statCard}>
                        <p className={CodingSubmissionDetailsStyles.statLabel}>
                            Score
                        </p>
                        <h3 className={CodingSubmissionDetailsStyles.statValue}>
                            {submission.score}/10
                        </h3>
                    </div>

                    <div className={CodingSubmissionDetailsStyles.statCard}>
                        <p className={CodingSubmissionDetailsStyles.statLabel}>
                            Passed</p>
                        <h3 className={CodingSubmissionDetailsStyles.statValue}>
                            {submission.passed}/{submission.total}
                        </h3>
                    </div>

                    <div className={CodingSubmissionDetailsStyles.statCard}>
                        <p className={CodingSubmissionDetailsStyles.statLabel}>
                            Language
                        </p>

                        <h3 className={CodingSubmissionDetailsStyles.languageStatValue}>
                            {submission.language}
                        </h3>
                    </div>

                    <div className={CodingSubmissionDetailsStyles.statCard}>
                        <p className={CodingSubmissionDetailsStyles.statLabel}>
                            Accuracy
                        </p>
                        <h3 className={CodingSubmissionDetailsStyles.statValue}>
                            {accuracy} %
                        </h3>
                    </div>
                </div>

                {/* Problem */}

                <div className={CodingSubmissionDetailsStyles.card}>
                    <div className={CodingSubmissionDetailsStyles.problemHeader}>
                        <h2 className={CodingSubmissionDetailsStyles.problemTitle}>
                            Problem Information
                        </h2>

                        <span
                            className={`${CodingSubmissionDetailsStyles.verdictBadge} ${verdictClass}`}
                        >
                            {submission.verdict}
                        </span>
                    </div>

                    <div className={CodingSubmissionDetailsStyles.questionWrapper}>
                        <p className={CodingSubmissionDetailsStyles.question}>
                            {submission.question}
                        </p>
                    </div>

                    <div className={CodingSubmissionDetailsStyles.infoGrid}>
                        <div className={CodingSubmissionDetailsStyles.infoCard}>
                            <p className={CodingSubmissionDetailsStyles.infoLabel}>
                                Submitted On
                            </p>

                            <p className={CodingSubmissionDetailsStyles.infoValue}>
                                {new Date(submission.createdAt).toLocaleString()}
                            </p>
                        </div>

                        <div className={CodingSubmissionDetailsStyles.infoCard}>
                            <p className={CodingSubmissionDetailsStyles.infoLabel}>
                                Programming Language
                            </p>

                            <p className={CodingSubmissionDetailsStyles.languageValue}>
                                {submission.language}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Code */}

                <div className={CodingSubmissionDetailsStyles.card}>
                    <div className={CodingSubmissionDetailsStyles.codeHeader}>
                        <h2 className={CodingSubmissionDetailsStyles.sectionTitle}>
                            Submitted Solution
                        </h2>

                        <span className={CodingSubmissionDetailsStyles.readOnlyText}>
                            Read Only</span>
                    </div>

                    <div className={CodingSubmissionDetailsStyles.editorWrapper}>
                        <CodeEditor
                            height="450px"
                            language={submission.language.toLowerCase()}
                            value={submission.code}
                            theme="vs-dark"
                            options={{
                                readOnly: true,
                                minimap: {
                                    enabled: false,
                                },
                                scrollBeyondLastLine: false,
                                fontSize: 14,
                                wordWrap: "on",
                            }}
                        />
                    </div>
                </div>

                <div className={CodingSubmissionDetailsStyles.buttonWrapper}>
                    <button
                        onClick={() => navigate("/practice/coding-history")}
                        className={CodingSubmissionDetailsStyles.backButton}
                    >
                        ← Back To History
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CodingSubmissionDetails;
