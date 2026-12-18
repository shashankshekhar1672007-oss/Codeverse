import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Rocket } from "lucide-react";
import { ExpeditionAuth } from "../components/ExpeditionAuth.jsx";
import { login } from "../services/authService.js";
import { useAuth } from "../hooks/useAuth.js";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const { setSession, enterDemo } = useAuth();
  const navigate = useNavigate();
  const showDemo = !import.meta.env.PROD || import.meta.env.VITE_ENABLE_DEMO === "true";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleDemo = () => {
    enterDemo();
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const email = formData.email.trim();
    const password = formData.password;

    if (!email || !password) {
      setError("Please enter your explorer email and access key.");
      return;
    }

    setLoading(true);
    try {
      const data = await login({ email, password });
      setSession(data.token, data.user);
      navigate("/");
    } catch (err) {
      setError(err.message || "Authentication failed. Verify your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ExpeditionAuth
      variant="login"
      title="Explorer Sign In"
      introduction="Sign in with your email and password to continue your missions."
      error={error}
      alternate={
        <>
          New to Codeverse?{" "}
          <Link to="/register" className="text-solar-light hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <div className="space-y-4">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="block space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-wider text-mist">Email</span>
            <input
              type="email"
              name="email"
              className="hud-field"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              placeholder="explorer@codeverse.space"
              required
              disabled={loading}
            />
          </label>
          <label className="block space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-wider text-mist">Password</span>
            <input
              type="password"
              name="password"
              className="hud-field"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              placeholder="Your password"
              required
              disabled={loading}
            />
          </label>
          <button className="btn-solar w-full py-2.5" type="submit" disabled={loading}>
            <span>{loading ? "Signing in..." : "Sign In"}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>

        {showDemo && (
          <>
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-mist/70">
              <span className="h-px flex-1 bg-starlight/10" />
              <span>or preview offline</span>
              <span className="h-px flex-1 bg-starlight/10" />
            </div>

            <button
              type="button"
              onClick={handleDemo}
              className="btn-airlock w-full py-2 border-starlight/15 text-mist hover:text-ion hover:border-ion/45 text-xs"
            >
              <Rocket size={14} aria-hidden="true" />
              <span>Preview as AstraVega (Offline Demo)</span>
            </button>
          </>
        )}
      </div>
    </ExpeditionAuth>
  );
}
