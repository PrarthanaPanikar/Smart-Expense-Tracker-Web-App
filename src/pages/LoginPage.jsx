import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../services/http.js";
import { useAuth } from "../services/auth.jsx";

export function LoginPage() {
  const nav = useNavigate();
  const { setAuth } = useAuth();
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("Password@123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const j = await api("/auth/login", { method: "POST", body: { email, password } });
      setAuth(j.token, j.user);
      nav("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-full bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-md">
        <div className="card p-6">
          <h1 className="text-xl font-extrabold text-slate-900">Login</h1>
          <p className="mt-1 text-sm text-slate-600">Sign in to track your money.</p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <div className="label">Email</div>
              <input className="input mt-1" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <div className="label">Password</div>
              <input
                className="input mt-1"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error ? <div className="text-sm font-semibold text-red-600">{error}</div> : null}
            <button className="btn w-full" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="mt-4 text-sm text-slate-600">
            New here?{" "}
            <Link className="font-semibold text-slate-900 underline" to="/register">
              Create an account
            </Link>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
            Demo credentials are pre-filled. To create demo data run: <b>npm --prefix server run seed</b>
          </div>
        </div>
      </div>
    </div>
  );
}

