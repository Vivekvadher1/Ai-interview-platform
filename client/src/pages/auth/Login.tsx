import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { loginUser } from "../../services/authService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import Button from "../../components/ui/Button";

import { LuMail, LuLock, LuEye, LuEyeOff, LuSparkles } from "react-icons/lu";
import { loginStyles } from "../../styles/AuthStyles";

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
      login(data.token, data.user);
      showSuccessToast("Welcome back! Login Successful 🚀");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      showErrorToast("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={loginStyles.container}>
      {/* High Visibility Gradient Underlays */}
      <div className={loginStyles.glowTop} />
      <div className={loginStyles.glowBottom} />

      {/* LOGIN CARD */}
      <main className={loginStyles.card}>
        <div className={loginStyles.cardInternalGlow} />

        {/* HEADER */}
        <div className="flex flex-col items-center text-center relative z-10 mb-8">
          <div className={loginStyles.badge}>
            <LuSparkles className="text-cyan-400 animate-pulse" />
            <span>AI Interview Suite</span>
          </div>
          <h1 className={loginStyles.heading}>Welcome Back</h1>
          <p className={loginStyles.subheading}>Sign in to enter your workspace</p>
        </div>

        {/* INPUT FORM */}
        <form className="space-y-5 relative z-10" onSubmit={handleLogin}>
          {/* EMAIL */}
          <div className="group space-y-2">
            <div className={loginStyles.inputWrapper}>
              <LuMail className={loginStyles.inputIcon} />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                type="email"
                placeholder="Email address"
                className={loginStyles.inputField}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="group space-y-2">
            <div className={loginStyles.inputWrapper}>
              <LuLock className={loginStyles.inputIcon} />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={loginStyles.inputField}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className={loginStyles.passwordToggle}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <LuEyeOff /> : <LuEye />}
              </button>
            </div>
          </div>

          {/* ELECTRIC CYAN-VIOLET INTERACTIVE GRADIENT BUTTON */}
          <div className="pt-2">
            <Button
              type="submit"
              disabled={loading}
              loading={loading}
              label="Sign In to Account"
              className="w-full py-4 rounded-xl font-extrabold tracking-wide text-white transition-all bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:brightness-110 shadow-lg shadow-indigo-500/20 active:scale-[0.99]"
            />
          </div>
        </form>

        {/* RE-ALIGNED REGISTRATION LINK ROW */}
        <div className="text-center text-xs mt-6 relative z-10">
          <p className="text-slate-400 font-medium tracking-wide">
            Don't have an account?{" "}
            <Link 
              to="/register" 
              className="text-cyan-400 hover:text-cyan-300 font-bold transition-colors ml-1 hover:underline underline-offset-4"
            >
              Register
            </Link>
          </p>
        </div>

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