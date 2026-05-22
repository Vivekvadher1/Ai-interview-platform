import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { loginUser } from "../../services/authService";
import Button from "../../components/ui/Button";


const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    console.log("Login button clicked");
    try {
      const data =
        await loginUser(
          email,
          password
        );

      if (!email.trim() || !password.trim()) {
        return;
      }

      console.log(data);

      login(
        data.token,
        data.user
      );

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
    }
  };

  return (


    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl border border-slate-800">
        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <form className="space-y-4"
          onSubmit={handleLogin}>
          <input
            value={email}

            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
          />

          <input
            value={password}

            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
          />

          <Button
            type="submit"
            label="Login"

          />
        </form>
      </div>
    </div>
  );
};

export default Login;