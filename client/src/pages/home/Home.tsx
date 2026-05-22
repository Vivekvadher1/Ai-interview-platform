import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";


const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative">

            {/* BACKGROUND GLOW */}

            <div className="absolute top-[-150px] left-[-150px] w-[350px] h-[350px] bg-violet-600/20 blur-[140px] rounded-full" />

            <div className="absolute bottom-[-150px] right-[-150px] w-[350px] h-[350px] bg-fuchsia-500/20 blur-[140px] rounded-full" />

            {/* NAVBAR */}

            <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                    {/* LOGO */}

                    <h1 className="text-3xl font-black bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                        AI Interview
                    </h1>

                    {/* ACTIONS */}

                    <div className="flex items-center gap-4">

                        <button
                            onClick={() => navigate("/login")}
                            className="hidden sm:block text-slate-300 hover:text-white transition"
                        >
                            Login
                        </button>

                        <div className="w-[150px]">
                            <Button
                                label="Get Started"
                                onClick={() => navigate("/register")}
                            />
                        </div>
                    </div>
                </div>
            </header>

            {/* HERO */}

            <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 lg:pt-28 pb-24">

                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* LEFT SIDE */}

                    <div>

                        {/* BADGE */}

                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-sm mb-8">
                            🚀 AI Powered Interview Preparation
                        </div>

                        {/* HEADING */}

                        <h1 className="text-5xl md:text-6xl xl:text-7xl font-black leading-tight">

                            Crack Your

                            <span className="block mt-2 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                                Dream Job
                            </span>
                        </h1>

                        {/* SUBTITLE */}

                        <p className="mt-8 text-slate-400 text-lg leading-relaxed max-w-xl">
                            Practice AI-generated technical interviews,
                            coding rounds, and real-world scenarios
                            with personalized feedback designed to help
                            developers ace interviews confidently.
                        </p>

                        {/* CTA */}

                        <div className="flex flex-wrap gap-4 mt-10">

                            <div className="w-[190px]">
                                <Button
                                    label="Start Practicing"
                                    onClick={() => navigate("/register")}
                                />
                            </div>

                            <button
                                onClick={() => navigate("/login")}
                                className="px-6 py-3 rounded-xl border border-slate-700 hover:border-violet-500 hover:bg-violet-500/10 transition text-slate-200"
                            >
                                Login
                            </button>
                        </div>

                        {/* STATS */}

                        <div className="flex flex-wrap gap-10 mt-14">

                            <div>
                                <h2 className="text-3xl font-bold">
                                    10K+
                                </h2>

                                <p className="text-slate-400 text-sm mt-1">
                                    Questions Generated
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-bold">
                                    95%
                                </h2>

                                <p className="text-slate-400 text-sm mt-1">
                                    Success Improvement
                                </p>
                            </div>

                            <div>
                                <h2 className="text-3xl font-bold">
                                    24/7
                                </h2>

                                <p className="text-slate-400 text-sm mt-1">
                                    AI Availability
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE */}

                    <div className="relative h-[500px] hidden lg:flex items-center justify-center">

                        {/* CENTER GLOW */}

                        <div className="absolute w-[320px] h-[320px] bg-violet-500/20 blur-[120px] rounded-full" />

                        {/* CARD 1 */}

                        <div className="absolute top-0 left-10 w-[220px] bg-slate-900/70 backdrop-blur-2xl border border-slate-800 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition">

                            <p className="text-slate-400 text-sm">
                                AI Interview Score
                            </p>

                            <h2 className="text-5xl font-black mt-3 text-violet-400">
                                92%
                            </h2>

                            <div className="mt-4 h-2 rounded-full bg-slate-800 overflow-hidden">
                                <div className="w-[92%] h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />
                            </div>
                        </div>

                        {/* CARD 2 */}

                        <div className="absolute top-36 right-0 w-[260px] bg-slate-900/70 backdrop-blur-2xl border border-slate-800 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition">

                            <p className="text-slate-400 text-sm mb-5">
                                Technologies
                            </p>

                            <div className="flex flex-wrap gap-3">

                                <span className="px-4 py-2 rounded-xl bg-slate-800 text-sm">
                                    React
                                </span>

                                <span className="px-4 py-2 rounded-xl bg-slate-800 text-sm">
                                    Node.js
                                </span>

                                <span className="px-4 py-2 rounded-xl bg-slate-800 text-sm">
                                    TypeScript
                                </span>

                                <span className="px-4 py-2 rounded-xl bg-slate-800 text-sm">
                                    MongoDB
                                </span>
                            </div>
                        </div>

                        {/* CARD 3 */}

                        <div className="absolute bottom-10 left-20 w-[240px] bg-slate-900/70 backdrop-blur-2xl border border-slate-800 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition">

                            <p className="text-slate-400 text-sm">
                                Questions Generated
                            </p>

                            <h2 className="text-4xl font-black mt-3">
                                10K+
                            </h2>

                            <p className="text-green-400 text-sm mt-2">
                                +24% this month
                            </p>
                        </div>

                        {/* CARD 4 */}

                        <div className="absolute bottom-0 right-14 w-[220px] bg-slate-900/70 backdrop-blur-2xl border border-slate-800 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 transition">

                            <p className="text-slate-400 text-sm">
                                AI Feedback
                            </p>

                            <div className="mt-4 flex items-center gap-3">

                                <div className="w-12 h-12 rounded-2xl bg-violet-500/20 flex items-center justify-center text-xl">
                                    🤖
                                </div>

                                <div>
                                    <h3 className="font-semibold">
                                        Excellent
                                    </h3>

                                    <p className="text-slate-400 text-sm">
                                        Strong React Knowledge
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES */}

            <section className="relative z-10 max-w-7xl mx-auto px-6 pb-28">

                <div className="text-center mb-16">

                    <h2 className="text-4xl md:text-5xl font-black">
                        Everything You Need
                    </h2>

                    <p className="text-slate-400 mt-5 max-w-2xl mx-auto text-lg">
                        Powerful AI-driven tools to prepare for modern technical interviews.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

                    <FeatureCard
                        emoji="🤖"
                        title="AI Questions"
                        description="Generate personalized technical interview questions instantly."
                    />

                    <FeatureCard
                        emoji="💻"
                        title="Coding Rounds"
                        description="Practice coding interviews with real-world challenges."
                    />

                    <FeatureCard
                        emoji="📊"
                        title="Analytics"
                        description="Track interview performance and preparation growth."
                    />

                    <FeatureCard
                        emoji="⚡"
                        title="Fast Preparation"
                        description="Prepare smarter with AI-powered interview assistance."
                    />
                </div>
            </section>
        </div>
    );
};

interface FeatureCardProps {
    emoji: string;

    title: string;

    description: string;
}

const FeatureCard = ({
    emoji,
    title,
    description,
}: FeatureCardProps) => {
    return (
        <div className="group bg-slate-900/60 backdrop-blur-2xl border border-slate-800 rounded-3xl p-7 hover:border-violet-500/40 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6 group-hover:scale-110 transition">
                {emoji}
            </div>

            <h3 className="text-2xl font-bold mb-4">
                {title}
            </h3>

            <p className="text-slate-400 leading-relaxed">
                {description}
            </p>
        </div>
    );
};

export default Home;