import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { loginUser } from "../../services/authService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
// import Button from "../../components/ui/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) return;

    try {
      setLoading(true);

      const data = await loginUser(email, password);

      login(data.token, data.user);

      showSuccessToast(
        "Login Succsessfully"
      );

      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      showErrorToast(
        "Invalid credentials"
      )
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden text-white bg-slate-950">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-slate-950" />

      {/* GLOW */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-purple-700/20 blur-3xl rounded-full" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[450px] h-[450px] bg-blue-700/20 blur-3xl rounded-full" />

      {/* CARD */}
      <div className="relative w-full max-w-md p-8 rounded-2xl 
        bg-slate-900/70 backdrop-blur-xl border border-slate-700 shadow-2xl">

        <h1 className="text-3xl font-bold text-center">
          Welcome Back
        </h1>

        <p className="text-sm text-slate-400 text-center mt-2 mb-6">
          Sign in to continue
        </p>

        <form className="space-y-5" onSubmit={handleLogin}>

          {/* EMAIL */}
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Email address"
            className="w-full p-3 rounded-xl
              bg-slate-800/60 border border-slate-700
              text-white placeholder-slate-400
              outline-none focus:ring-2 focus:ring-purple-500"
          />

          {/* PASSWORD WRAPPER */}
          <div className="relative">
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full p-3 pr-12 rounded-xl
                bg-slate-800/60 border border-slate-700
                text-white placeholder-slate-400
                outline-none focus:ring-2 focus:ring-purple-500"
            />

            {/* SHOW / HIDE BUTTON */}
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2
                text-slate-400 hover:text-white transition"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2
              p-3 rounded-xl font-medium transition
              ${
                loading
                  ? "bg-purple-700/60 cursor-not-allowed"
                  : "bg-purple-600 hover:bg-purple-700"
              }`}
          >
            {loading ? (
              <>
                {/* SPINNER */}
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="text-xs text-slate-500 text-center mt-6">
          Secure login • Encrypted session
        </p>
      </div>
    </div>
  );
};

export default Login;