import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import Button from "../../components/ui/Button";

import { registerUser } from "../../services/authService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";

const Register = () => {
  // FORM STATE

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  // HOOKS

  const navigate = useNavigate();

  const { login } = useAuth();

  // REGISTER HANDLER

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      // API request
      const data = await registerUser(name, email, password);

      // Save auth
      login(data.token, data.user);

      showSuccessToast("Register Successfully");

      // Redirect dashboard
      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      showErrorToast("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl border border-slate-800">
        <h1 className="text-3xl font-bold mb-6">Register</h1>

        <form className="space-y-4" onSubmit={handleRegister}>
          {/* NAME */}

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
          />

          {/* EMAIL */}

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
          />

          {/* PASSWORD */}

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
          />

          {/* BUTTON */}

          <Button type="submit" label="Register" />
        </form>
      </div>
    </div>
  );
};

export default Register;
