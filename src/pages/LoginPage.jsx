import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm]     = useState({ email: "", password: "" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await loginUser(form);
      login(data.user, data.access_token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-bms-card border border-bms-border rounded-2xl p-8 w-full max-w-md shadow-xl">

        <div className="text-center mb-8">
          <p className="text-bms-red font-black text-2xl">book<span className="text-bms-text">my</span>show</p>
          <p className="text-bms-text text-xl font-bold mt-2">Welcome back</p>
          <p className="text-bms-muted text-sm mt-1">Login to continue booking</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-sm rounded-lg px-4 py-3 mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-bms-muted text-sm block mb-1.5">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange}
              placeholder="you@example.com" required
              className="w-full bg-bms-bg border border-bms-border rounded-lg px-4 py-3 text-bms-text placeholder-bms-subtle focus:outline-none focus:border-bms-red transition text-sm"
            />
          </div>
          <div>
            <label className="text-bms-muted text-sm block mb-1.5">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange}
              placeholder="Your password" required
              className="w-full bg-bms-bg border border-bms-border rounded-lg px-4 py-3 text-bms-text placeholder-bms-subtle focus:outline-none focus:border-bms-red transition text-sm"
            />
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-bms-red hover:bg-[#e0304f] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition mt-2">
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>

        <p className="text-center text-bms-muted text-sm mt-6">
          New to BookMyShow?{" "}
          <Link to="/register" className="text-bms-red hover:underline font-medium">Create account</Link>
        </p>
      </div>
    </div>
  );
}
