import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm]     = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await registerUser(form);
      login(data.user, data.access_token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full bg-bms-bg border border-bms-border rounded-lg px-4 py-3 text-bms-text placeholder-bms-subtle focus:outline-none focus:border-bms-red transition text-sm";
  const labelCls = "text-bms-muted text-sm block mb-1.5";

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-bms-card border border-bms-border rounded-2xl p-8 w-full max-w-md shadow-xl">

        <div className="text-center mb-8">
          <p className="text-bms-red font-black text-2xl">book<span className="text-bms-text">my</span>show</p>
          <p className="text-bms-text text-xl font-bold mt-2">Create your account</p>
          <p className="text-bms-muted text-sm mt-1">Join millions of movie lovers</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-sm rounded-lg px-4 py-3 mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={labelCls}>Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Rahul Sharma" required className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Minimum 6 characters" required minLength={6} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Phone <span className="text-bms-subtle">(optional)</span></label>
            <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" className={inputCls} />
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-bms-red hover:bg-[#e0304f] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition mt-2">
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="text-center text-bms-muted text-sm mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-bms-red hover:underline font-medium">Login</Link>
        </p>
      </div>
    </div>
  );
}
