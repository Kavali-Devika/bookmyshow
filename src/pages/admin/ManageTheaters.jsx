import { useState, useEffect } from "react";
import api from "../../api/axiosInstance";
import AdminLayout from "../../components/admin/AdminLayout";

export default function ManageTheaters() {
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    api.get("/theaters")
      .then(({ data }) => setTheaters(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout title="Theaters">
      <p className="text-gray-500 text-sm mb-6">
        Theaters are seeded from the database. Use the backend seed scripts to add more.
      </p>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-8 h-8 border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-left">
                <th className="text-gray-500 font-medium px-5 py-3">ID</th>
                <th className="text-gray-500 font-medium px-5 py-3">Theater</th>
                <th className="text-gray-500 font-medium px-5 py-3">Address</th>
                <th className="text-gray-500 font-medium px-5 py-3">City ID</th>
              </tr>
            </thead>
            <tbody>
              {theaters.map((t) => (
                <tr key={t.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="px-5 py-3 text-gray-500 font-mono">{t.id}</td>
                  <td className="px-5 py-3 text-white font-medium">{t.name}</td>
                  <td className="px-5 py-3 text-gray-400">{t.address || "—"}</td>
                  <td className="px-5 py-3 text-gray-400">{t.city_id}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {theaters.length === 0 && (
            <p className="text-center text-gray-600 py-12">No theaters found.</p>
          )}
        </div>
      )}
    </AdminLayout>
  );
}
