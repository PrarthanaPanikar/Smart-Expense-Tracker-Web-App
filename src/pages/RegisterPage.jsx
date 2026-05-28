import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { api } from "../services/http.js";
import { useAuth } from "../services/auth.jsx";

export function RegisterPage() {
  const nav = useNavigate();
  const { setAuth } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const j = await api("/auth/register", { method: "POST", body: { name, email, password } });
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
          <h1 className="text-xl font-extrabold text-slate-900">Create account</h1>
          <p className="mt-1 text-sm text-slate-600">Start tracking income, expenses, and budgets.</p>

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div>
              <div className="label">Name (optional)</div>
              <input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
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
                placeholder="min 6 characters"
              />
            </div>
            {error ? <div className="text-sm font-semibold text-red-600">{error}</div> : null}
            <button className="btn w-full" disabled={loading}>
              {loading ? "Creating..." : "Register"}
            </button>
          </form>

          <div className="mt-4 text-sm text-slate-600">
            Already have an account?{" "}
            <Link className="font-semibold text-slate-900 underline" to="/login">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

