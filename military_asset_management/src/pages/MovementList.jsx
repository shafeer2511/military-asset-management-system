import React, { useEffect, useState } from "react";
import axios from "axios";

const MovementList = () => {
  const [movements, setMovements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovements = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/movements", {
          headers: { Authorization: `Bearer ${token}` },
        });
        // Ensure we have an array, even if empty
        setMovements(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching movements:", err);
        setError(err.message || "Failed to fetch movements");
        setMovements([]); // Set empty array on error
      } finally {
        setLoading(false);
      }
    };

    fetchMovements();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-lg m-4">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-300 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-blue-900 mb-6">Equipment Movements</h2>
        
        {movements.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
            No movements found.
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-blue-900">Type</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-blue-900">Base</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-blue-900">From → To</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-blue-900">Equipment</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-blue-900">Qty</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-blue-900">By</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-blue-900">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {movements.map((m) => (
                    <tr 
                      key={m._id} 
                      className="hover:bg-blue-50 transition-colors duration-200"
                    >
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium
                          ${m.type === 'PURCHASE' ? 'bg-green-100 text-green-800' :
                            m.type === 'TRANSFER' ? 'bg-blue-100 text-blue-800' :
                            m.type === 'ASSIGN' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'}`
                        }>
                          {m.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{m.base || '-'}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {m.fromBase ? `${m.fromBase} → ${m.toBase}` : '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{m.equipmentType?.name || '-'}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{m.quantity || '-'}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{m.createdBy?.name || '-'}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {m.createdAt ? new Date(m.createdAt).toLocaleDateString() : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovementList;