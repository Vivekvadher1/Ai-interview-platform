import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { loginUser } from "../../services/authService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import Button from "../../components/ui/Button";

// Clean design icon imports
import { LuMail, LuLock, LuEye, LuEyeOff, LuSparkles } from "react-icons/lu";

const styles = {
  // Rich midnight slate background layer for high contrast text readability
  container: "min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#0d121f] text-slate-100 p-4 select-none",

  // High-intensity electric atmospheric gradient glows
  glowTop: "absolute top-[-10%] left-[-10%] w-[550px] h-[550px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none",
  glowBottom: "absolute bottom-[-10%] right-[-10%] w-[550px] h-[550px] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none",

  // High-contrast, deeply anchored card container
  card: "relative z-10 w-full max-w-md p-8 rounded-3xl border border-slate-800 bg-[#131926] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden",
  cardInternalGlow: "absolute -top-20 -right-20 w-48 h-48 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none",

  // Typography & Header Badges
  badge: "inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold tracking-wider uppercase mb-4",
  heading: "text-3xl font-black tracking-tight text-white sm:text-4xl",
  subheading: "text-sm text-slate-400 mt-2 mb-8 font-medium",

  // Ultra-visible High-Contrast Inputs
  inputWrapper: "relative flex items-center w-full",
  inputIcon: "absolute left-4 text-slate-400 text-lg transition-colors group-focus-within:text-cyan-400",
  inputField: "w-full pl-11 pr-12 py-4 rounded-xl bg-[#090d16] border border-slate-700 outline-none text-white font-medium placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10 transition-all duration-200 shadow-inner",
  passwordToggle: "absolute right-4 text-slate-400 hover:text-cyan-400 transition-colors text-lg"
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      showErrorToast("Please enter both email and password ⚠️");
      return;
    }

    try {
      setLoading(true);
      const data = await loginUser(email, password);

      // Save data into Auth state
      login(data.token, data.user);

      // SUCCESS TOAST NOTIFICATION
      showSuccessToast("Welcome back! Login Successful 🚀");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      // ERROR TOAST NOTIFICATION
      showErrorToast("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* High Visibility Gradient Underlays */}
      <div className={styles.glowTop} />
      <div className={styles.glowBottom} />

      {/* LOGIN CARD */}
      <main className={styles.card}>
        <div className={styles.cardInternalGlow} />

        {/* HEADER */}
        <div className="flex flex-col items-center text-center relative z-10">
          <div className={styles.badge}>
            <LuSparkles className="text-cyan-400 animate-pulse" />
            <span>AI Interview Suite</span>
          </div>
          <h1 className={styles.heading}>Welcome Back</h1>
          <p className={styles.subheading}>Sign in to enter your workspace</p>
        </div>

        {/* INPUT FORM */}
        <form className="space-y-5 relative z-10" onSubmit={handleLogin}>

          {/* EMAIL */}
          <div className="group space-y-2">
            <div className={styles.inputWrapper}>
              <LuMail className={styles.inputIcon} />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type="email"
                placeholder="Email address"
                className={styles.inputField}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="group space-y-2">
            <div className={styles.inputWrapper}>
              <LuLock className={styles.inputIcon} />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={styles.inputField}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className={styles.passwordToggle}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <LuEyeOff /> : <LuEye />}
              </button>
            </div>
          </div>

          {/* ELECTRIC CYAN-VIOLET INTERACTIVE GRADIENT BUTTON */}
          <div className="pt-3">
            <Button
              type="submit"
              disabled={loading}
              loading={loading}
              label="Sign In to Account"
              className="w-full py-4 rounded-xl font-extrabold tracking-wide text-white transition-all bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:brightness-110 shadow-lg shadow-indigo-500/20 active:scale-[0.99]"
            />
          </div>
        </form>

        {/* FOOTER PRIVACY ACCENTS */}
        <footer className="text-center mt-8 relative z-10">
          <p className="text-[10px] text-slate-500 tracking-widest font-bold uppercase">
            Secure Gateway &bull; Encrypted Session
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Login;