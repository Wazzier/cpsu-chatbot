import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoadingSpinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
    <div className="flex space-x-4">
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="w-5 h-5 bg-[#3eb489] rounded-full animate-bounce"
          style={{ animationDelay: `${i * 200}ms` }}
        />
      ))}
    </div>
  </div>
);

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const registeredUsers = [
    {
      email: "admin@cpsu.edu.ph",
      password: "cpsu2025",
      name: "System Administrator",
      role: "Super Admin",
    },
    {
      email: "president@cpsu.edu.ph",
      password: "admin2026",
      name: "University President",
      role: "Super Admin",
    },
  ];

  useEffect(() => {
    if (localStorage.getItem("adminToken")) {
      navigate("/dashboard", { replace: true });
    }

    const saved = localStorage.getItem("rememberedEmail");
    if (saved) {
      setEmail(saved);
      setRememberMe(true);
    }
  }, [navigate]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    await new Promise((r) => setTimeout(r, 1000));

    const userInput = email.trim().toLowerCase();
    const foundUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === userInput && u.password === password
    );

    if (foundUser) {
      localStorage.setItem("adminToken", "mock-auth-" + Date.now());
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          email: foundUser.email,
          name: foundUser.name,
          role: foundUser.role,
        })
      );

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", foundUser.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      navigate("/dashboard", { replace: true });
    } else {
      setError("Invalid email or password");
    }

    setSubmitting(false);
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);

    if (!/\S+@\S+\.\S+/.test(resetEmail.trim())) {
      setError("Invalid email format");
      setSubmitting(false);
      return;
    }

    await new Promise((r) => setTimeout(r, 1800));
    setMessage("Password reset link sent (simulation). Check your email.");
    setResetEmail("");
    setSubmitting(false);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md border border-gray-100">
        <img
          src="/img/cpsu.png"
          alt="CPSU Logo"
          className="h-20 mx-auto mb-8"
        />

        {mode === "login" ? (
          <>
            <h2 className="text-2xl font-bold text-[#3eb489] text-center mb-8">
              Admin Login
            </h2>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-1.5 text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#3eb489] focus:ring-2 focus:ring-[#3eb489]/30 outline-none transition-all"
                  placeholder="admin@cpsu.edu.ph"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1.5 text-sm font-medium">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#3eb489] focus:ring-2 focus:ring-[#3eb489]/30 outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={() => setRememberMe(!rememberMe)}
                    className="h-4 w-4 text-[#3eb489] focus:ring-[#3eb489]"
                  />
                  <span className="text-gray-600">Remember me</span>
                </label>

                <button
                  type="button"
                  onClick={() => setMode("reset")}
                  className="text-[#3eb489] hover:underline font-medium"
                >
                  Forgot password?
                </button>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`w-full bg-[#3eb489] text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  submitting
                    ? "opacity-70 cursor-not-allowed"
                    : "hover:bg-[#2c936e]"
                }`}
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-[#3eb489] text-center mb-8">
              Reset Password
            </h2>

            <form onSubmit={handleReset} className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-1.5 text-sm font-medium">
                  Email
                </label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:border-[#3eb489] focus:ring-2 focus:ring-[#3eb489]/30 outline-none transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {message && (
                <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg text-sm">
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`w-full bg-[#3eb489] text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                  submitting
                    ? "opacity-70 cursor-not-allowed"
                    : "hover:bg-[#2c936e]"
                }`}
              >
                {submitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>

              <button
                type="button"
                onClick={() => setMode("login")}
                className="w-full text-center text-sm text-[#3eb489] hover:underline mt-4"
              >
                ← Back to Login
              </button>
            </form>
          </>
        )}
      </div>
    </main>
  );
};

export default Login;