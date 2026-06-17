import { useState, useEffect } from "react";
import AdminLayout from "../../components/admin/AdminLayout";
import { getMovies, getGenres } from "../../api/moviesApi";
import { createMovie, deleteMovie } from "../../api/adminApi";

function PosterThumb({ url }) {
  const [failed, setFailed] = useState(false);
  if (!url || failed) {
    return (
      <div className="w-8 h-10 bg-gray-700 rounded flex items-center justify-center text-xs flex-shrink-0">
        🎬
      </div>
    );
  }
  return (
    <img
      src={url}
      alt=""
      className="w-8 h-10 object-cover rounded flex-shrink-0"
      onError={() => setFailed(true)}
    />
  );
}

const EMPTY_FORM = {
  title: "", description: "", duration_minutes: "", language: "Hindi",
  rating: "", poster_url: "", trailer_url: "",
  is_now_showing: true, is_upcoming: false, genre_ids: [],
};

const LANGUAGES = ["Hindi", "English", "Tamil", "Telugu", "Malayalam", "Kannada"];

export default function ManageMovies() {
  const [movies, setMovies]     = useState([]);
  const [genres, setGenres]     = useState([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState(EMPTY_FORM);
  const [saving, setSaving]     = useState(false);
  const [error, setError]       = useState("");

  useEffect(() => {
    Promise.all([getMovies(), getGenres()])
      .then(([moviesRes, genresRes]) => {
        setMovies(moviesRes.data);
        setGenres(genresRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const toggleGenre = (id) => {
    setForm((prev) => ({
      ...prev,
      genre_ids: prev.genre_ids.includes(id)
        ? prev.genre_ids.filter((g) => g !== id)
        : [...prev.genre_ids, id],
    }));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const payload = {
        ...form,
        duration_minutes: parseInt(form.duration_minutes),
        rating: parseFloat(form.rating) || 0,
        release_date: null,
      };
      const { data: newMovie } = await createMovie(payload);
      setMovies((prev) => [newMovie, ...prev]);
      setForm(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create movie.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    try {
      await deleteMovie(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch {
      alert("Could not delete movie.");
    }
  };

  return (
    <AdminLayout title="Manage Movies">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-gray-400 text-sm">{movies.length} movies in database</p>
        <button
          onClick={() => { setShowForm(!showForm); setError(""); }}
          className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
        >
          {showForm ? "Cancel" : "+ Add Movie"}
        </button>
      </div>

      {/* Add Movie Form */}
      {showForm && (
        <form onSubmit={handleAdd} className="bg-gray-900 border border-gray-700 rounded-xl p-6 mb-8 space-y-4">
          <h2 className="text-white font-semibold text-lg">New Movie</h2>

          {error && (
            <div className="bg-red-900/40 border border-red-700 text-red-300 text-sm rounded-lg p-3">{error}</div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-xs mb-1">Title *</label>
              <input name="title" value={form.title} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs mb-1">Language *</label>
              <select name="language" value={form.language} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              >
                {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-xs mb-1">Duration (minutes) *</label>
              <input name="duration_minutes" value={form.duration_minutes} onChange={handleChange}
                type="number" min="1" required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="block text-gray-400 text-xs mb-1">Rating (0–10)</label>
              <input name="rating" value={form.rating} onChange={handleChange}
                type="number" min="0" max="10" step="0.1"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-400 text-xs mb-1">Poster URL</label>
              <input name="poster_url" value={form.poster_url} onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500"
                placeholder="https://image.tmdb.org/t/p/w500/..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-gray-400 text-xs mb-1">Description</label>
              <textarea name="description" value={form.description} onChange={handleChange} rows={2}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-red-500 resize-none"
              />
            </div>
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-gray-300 text-sm cursor-pointer">
              <input type="checkbox" name="is_now_showing" checked={form.is_now_showing} onChange={handleChange} className="accent-red-500" />
              Now Showing
            </label>
            <label className="flex items-center gap-2 text-gray-300 text-sm cursor-pointer">
              <input type="checkbox" name="is_upcoming" checked={form.is_upcoming} onChange={handleChange} className="accent-red-500" />
              Upcoming
            </label>
          </div>

          <div>
            <label className="block text-gray-400 text-xs mb-2">Genres</label>
            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <button key={g.id} type="button" onClick={() => toggleGenre(g.id)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition ${
                    form.genre_ids.includes(g.id)
                      ? "bg-red-600 border-red-600 text-white"
                      : "border-gray-700 text-gray-400 hover:border-gray-500"
                  }`}
                >
                  {g.name}
                </button>
              ))}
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
              {saving ? "Saving..." : "Add Movie"}
            </button>
          </div>
        </form>
      )}

      {/* Movies table */}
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
                <th className="text-gray-500 font-medium px-5 py-3">Language</th>
                <th className="text-gray-500 font-medium px-5 py-3">Duration</th>
                <th className="text-gray-500 font-medium px-5 py-3">Rating</th>
                <th className="text-gray-500 font-medium px-5 py-3">Status</th>
                <th className="text-gray-500 font-medium px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {movies.map((movie) => (
                <tr key={movie.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <PosterThumb url={movie.poster_url} />
                      <span className="text-white font-medium">{movie.title}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-400">{movie.language}</td>
                  <td className="px-5 py-3 text-gray-400">{movie.duration_minutes} min</td>
                  <td className="px-5 py-3 text-yellow-400 font-medium">
                    {movie.rating > 0 ? `★ ${movie.rating}` : "—"}
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex flex-col gap-1">
                      {movie.is_now_showing && (
                        <span className="text-xs bg-green-900/40 text-green-400 border border-green-800 px-2 py-0.5 rounded-full w-fit">Now Showing</span>
                      )}
                      {movie.is_upcoming && (
                        <span className="text-xs bg-blue-900/40 text-blue-400 border border-blue-800 px-2 py-0.5 rounded-full w-fit">Upcoming</span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => handleDelete(movie.id, movie.title)}
                      className="text-red-500 hover:text-red-400 text-xs font-semibold border border-red-900 hover:bg-red-900/20 px-3 py-1.5 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {movies.length === 0 && (
            <p className="text-center text-gray-600 py-12">No movies yet.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
