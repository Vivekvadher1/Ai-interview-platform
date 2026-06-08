import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/ui/Button";
import { registerUser } from "../../services/authService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

// Icons matching your platform theme
import {
  LuUser,
  LuMail,
  LuLock,
  LuEye,
  LuEyeOff,
  LuBrainCircuit,
  LuCheck,
  LuCircle,
} from "react-icons/lu";
import { FaGoogle, FaGithub } from "react-icons/fa";
import { registerStyles } from "../../styles/AuthStyles";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      showErrorToast("All fields are required ⚠️");
      return;
    }
    if (password.length < 6) {
      showErrorToast("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      showErrorToast("Password doesn't match");
    }


    try {
      setLoading(true);
      const data = await registerUser(name, email, password);
      login(data.token, data.user);
      showSuccessToast("Interview profile generated successfully! 🚀");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      showErrorToast("Registration failed. Account might already exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={registerStyles.container}>
      <div className={registerStyles.wrapper}>
        {/* LEFT BANNER PANEL: STEP PROGRESS MONITOR */}
        <aside className={registerStyles.leftPanel}>
          <div className={registerStyles.radialGlow} />

          {/* Logo Brand Title */}
          <div className="relative z-10 flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <LuBrainCircuit className="text-white text-base" />
            </div>
            <span className="text-xs font-black tracking-widest text-white uppercase">
              Interview.AI
            </span>
          </div>

          {/* Centered Steps Progress Display */}
          <div className="relative z-10 my-auto space-y-8 max-w-[320px] mx-auto text-center lg:text-left">
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white tracking-tight">
                Get Started with AI Assessments
              </h2>
              <p className="text-slate-400 text-xs leading-relaxed">
                Complete these key steps to initiate your platform registration
                sequence.
              </p>
            </div>

            {/* Steps Visual List */}
            <div className="space-y-4 pt-4 text-left">
              <StepRow active text="Account created (AI suite)" />
              <StepRow active={false} text="Interview setup initiated" />
              <StepRow active={false} text="Profile configuration finished" />
            </div>
          </div>

          {/* System Label */}
          <div className="relative z-10 text-[10px] text-slate-600 font-bold uppercase tracking-widest text-center lg:text-left">
            Platform Engine &bull; v2.0
          </div>
        </aside>

        {/* RIGHT PANEL: REGISTRATION ENTRY BLOCK */}
        <main className={registerStyles.rightPanel}>
          <div className="w-full max-w-[400px] mx-auto space-y-6">
            {/* Header Text Block */}
            <div>
              <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                Create Interview Profile
              </h1>
              <p className="text-xs text-slate-400 mt-1.5 font-medium">
                Provide essential details to secure your assessment access.
              </p>
            </div>

            {/* Social Authentication Hooks */}
            <div className="grid grid-cols-2 gap-3">
              <button type="button" className={registerStyles.socialBtn}>
                <FaGoogle className="text-red-400 text-sm" />
                <span>Google</span>
              </button>
              <button type="button" className={registerStyles.socialBtn}>
                <FaGithub className="text-slate-100 text-base" />
                <span>GitHub</span>
              </button>
            </div>

            {/* Stylized Visual Divider */}
            <div className="flex items-center gap-3 my-2">
              <div className={registerStyles.dividerLine} />
              <span className="text-[10px] font-bold tracking-widest text-slate-600 uppercase">
                Or
              </span>
              <div className={registerStyles.dividerLine} />
            </div>

            {/* Main Form Elements */}
            <form className="space-y-4" onSubmit={handleRegister}>
              {/* FULL NAME FIELD */}
              <div>
                <label className={registerStyles.label}>Full Name</label>
                <div className={registerStyles.inputWrapper}>
                  <LuUser className={registerStyles.inputIcon} />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    type="text"
                    placeholder="eg. John Francisco"
                    className={registerStyles.inputField}
                  />
                </div>
              </div>

              {/* EMAIL ADDRESS FIELD */}
              <div>
                <label className={registerStyles.label}>Email Address</label>
                <div className={registerStyles.inputWrapper}>
                  <LuMail className={registerStyles.inputIcon} />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    type="email"
                    placeholder="eg. johnfrans@gmail.com"
                    className={registerStyles.inputField}
                  />
                </div>
              </div>

              {/* SECURITY CREATION FIELD */}
              <div>
                <label className={registerStyles.label}>Password</label>
                <div className={registerStyles.inputWrapper}>
                  <LuLock className={registerStyles.inputIcon} />
                  <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className={registerStyles.inputField}
                    style={{ paddingRight: "3.5rem" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className={registerStyles.passwordToggle}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? <LuEyeOff /> : <LuEye />}
                  </button>
                </div>

                <p className="text-[10px] text-slate-500 font-medium mt-1.5 pl-1">
                  Password must be at least 6 characters long.
                </p>
              </div>

              <div>
                <label className={registerStyles.label}>Confirm Password</label>

                <div className={registerStyles.inputWrapper}>
                  <LuLock className={registerStyles.inputIcon} />
                  <input
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    className={registerStyles.inputField}
                    style={{ paddingRight: "3.5rem" }}
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className={registerStyles.passwordToggle}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showConfirmPassword ? <LuEyeOff /> : <LuEye />}
                  </button>
                </div>

                {confirmPassword && (
                  <p
                    className={`text-[10px] mt-1 ${password === confirmPassword
                        ? "text-green-400"
                        : "text-red-400"
                      }`}
                  >
                    {password === confirmPassword
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </p>
                )}
              </div>

              {/* Action Form Submission Button */}
              <div className="pt-2">
                <Button
                  type="submit"
                  disabled={loading}
                  loading={loading}
                  label="Create Account & Access"
                  className="w-full py-3.5 rounded-xl font-bold tracking-wide text-white transition-all bg-purple-600 hover:bg-purple-500 shadow-xl shadow-purple-950/20 active:scale-[0.99]"
                />
              </div>

            </form>

            {/* Alternating Route Footer Toggle */}
            <div className="text-center text-xs pt-1">
              <p className="text-slate-400 font-medium">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-purple-400 hover:text-purple-300 font-bold transition-colors underline underline-offset-4"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

// Internal Side Row Utility for Step Tracking Visual Elements
interface StepRowProps {
  active: boolean;
  text: string;
}

const StepRow = ({ active, text }: StepRowProps) => (
  <div
    className={`flex items-center gap-3.5 p-3 rounded-xl border transition-all ${active
        ? "bg-white text-slate-900 border-white shadow-[0_0_25px_rgba(255,255,255,0.15)] font-bold scale-[1.02]"
        : "bg-white/[0.02] text-slate-400 border-white/[0.04] font-medium"
      }`}
  >
    <div className="flex-shrink-0 text-sm">
      {active ? (
        <LuCheck className="text-purple-600 text-lg" />
      ) : (
        <LuCircle className="text-slate-600 text-base" />
      )}
    </div>
    <span className="text-xs tracking-wide">{text}</span>
  </div>
);

export default Register;
