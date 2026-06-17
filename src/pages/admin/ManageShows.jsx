import { useState, useEffect } from "react";
import api from "../../api/axiosInstance";
import AdminLayout from "../../components/admin/AdminLayout";
import { getMovies } from "../../api/moviesApi";
import { createShow, deleteShow } from "../../api/adminApi";
import { formatDate, formatTime } from "../../utils/formatDate";

const FORMATS   = ["2D", "3D", "IMAX", "4DX"];
const LANGUAGES = ["Hindi", "English", "Tamil", "Telugu", "Malayalam", "Kannada"];

const EMPTY_FORM = {
  movie_id: "", theater_id: "", screen_id: "",
  start_time: "", format: "2D", language: "Hindi",
};

export default function ManageShows() {
  const [shows, setShows]         = useState([]);
  const [movies, setMovies]       = useState([]);
  const [theaters, setTheaters]   = useState([]);
  const [screens, setScreens]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [showForm, setShowForm]   = useState(false);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [saving, setSaving]       = useState(false);
  const [error, setError]         = useState("");

  useEffect(() => {
    Promise.all([
      getMovies(),
      api.get("/theaters"),
      api.get("/shows", { params: { movie_id: 1 } }).catch(() => ({ data: [] })),
    ]).then(([moviesRes, theatersRes]) => {
      setMovies(moviesRes.data);
      setTheaters(theatersRes.data);
    }).finally(() => setLoading(false));

    // Load recent shows — fetch all shows for every movie (lazy approach: fetch for first few movies)
    loadAllShows();
  }, []);

  const loadAllShows = async () => {
    try {
      const moviesRes = await getMovies();
      const allShows = [];
      for (const movie of moviesRes.data.slice(0, 5)) {
        const res = await api.get("/shows", { params: { movie_id: movie.id } });
        allShows.push(...res.data.map((s) => ({ ...s, movie_title: movie.title })));
      }
      setShows(allShows.sort((a, b) => new Date(a.start_time) - new Date(b.start_time)));
    } catch {
      // ignore
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (name === "theater_id" && value) {
      api.get(`/theaters/${value}/screens`).then(({ data }) => setScreens(data));
      setForm((prev) => ({ ...prev, theater_id: value, screen_id: "" }));
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const { data: newShow } = await createShow({
        movie_id: parseInt(form.movie_id),
        screen_id: parseInt(form.screen_id),
        start_time: new Date(form.start_time).toISOString(),
        format: form.format,
        language: form.language,
      });
      setShows((prev) => [...prev, newShow].sort((a, b) => new Date(a.start_time) - new Date(b.start_time)));
      setForm(EMPTY_FORM);
      setScreens([]);
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create show.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this show?")) return;
    try {
      await deleteShow(id);
      setShows((prev) => prev.filter((s) => s.id !== id));
    } catch {
      alert("Could not delete show.");
    }
  };

  return (
    <AdminLayout title="Manage Shows">
      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-400 text-sm">{shows.length} upcoming shows loaded</p>
        <button
          onClick={() => { setShowForm(!showForm); setError(""); }}
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
        >
          {showForm ? "Cancel" : "+ Add Show"}
        </button>
      </div>

      {/* Add Show Form */}
      {showForm && (
        <form onSubmit={handleAdd} className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-8 space-y-4">
          <h2 className="text-white font-semibold text-lg">New Show</h2>

          {error && (
            <div className="bg-red-900/40 border border-red-700 text-red-300 text-sm rounded-lg p-3">{error}</div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-xs mb-1">Movie *</label>
              <select name="movie_id" value={form.movie_id} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              >
                <option value="">— Select movie —</option>
                {movies.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-xs mb-1">Theater *</label>
              <select name="theater_id" value={form.theater_id} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              >
                <option value="">— Select theater —</option>
                {theaters.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-xs mb-1">Screen *</label>
              <select name="screen_id" value={form.screen_id} onChange={handleChange} required
                disabled={!form.theater_id}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500 disabled:opacity-50"
              >
                <option value="">— Select screen —</option>
                {screens.map((s) => <option key={s.id} value={s.id}>{s.name} ({s.total_seats} seats)</option>)}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-xs mb-1">Date & Time *</label>
              <input name="start_time" type="datetime-local" value={form.start_time} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-xs mb-1">Format</label>
              <select name="format" value={form.format} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              >
                {FORMATS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-gray-400 text-xs mb-1">Language</label>
              <select name="language" value={form.language} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              >
                {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-white text-sm px-4 py-2 rounded-lg border border-gray-700 hover:border-gray-500 transition"
            >
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold px-6 py-2 rounded-lg transition"
            >
              {saving ? "Saving..." : "Add Show"}
            </button>
          </div>
        </form>
      )}

      {/* Shows table */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-left">
                <th className="text-gray-500 font-medium px-5 py-3">Movie</th>
                <th className="text-gray-500 font-medium px-5 py-3">Theater / Screen</th>
                <th className="text-gray-500 font-medium px-5 py-3">Date & Time</th>
                <th className="text-gray-500 font-medium px-5 py-3">Format</th>
                <th className="text-gray-500 font-medium px-5 py-3">Avail. Seats</th>
                <th className="text-gray-500 font-medium px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {shows.map((show) => (
                <tr key={show.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-5 py-3 text-white font-medium">{show.movie_title}</td>
                  <td className="px-5 py-3">
                    <p className="text-gray-300">{show.theater_name}</p>
                    <p className="text-gray-500 text-xs">{show.screen_name}</p>
                  </td>
                  <td className="px-5 py-3">
                    <p className="text-gray-300">{formatDate(show.start_time)}</p>
                    <p className="text-gray-500 text-xs">{formatTime(show.start_time)}</p>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs bg-gray-800 border border-gray-700 text-gray-300 px-2 py-1 rounded-lg">
                      {show.format || "2D"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-gray-400">
                    {show.available_seats} / {show.total_seats}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => handleDelete(show.id)}
                      className="text-red-500 hover:text-red-400 text-xs font-semibold border border-red-900 hover:bg-red-900/20 px-3 py-1.5 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {shows.length === 0 && (
            <p className="text-center text-gray-600 py-12">No shows loaded.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
