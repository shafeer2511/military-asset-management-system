import { useEffect, useState } from "react";

export default function EquipmentTypes() {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newType, setNewType] = useState({ name: "", description: "", category: "" });
  const [error, setError] = useState("");
  const [addLoading, setAddLoading] = useState(false);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("http://localhost:5000/api/equipment-types", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setTypes(data);
      } catch (err) {
        setTypes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTypes();
  }, []);

  const handleAddType = async (e) => {
    e.preventDefault();
    setAddLoading(true);
    setError("");
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5000/api/equipment-types", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newType),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.msg || "Failed to add equipment type");
      setTypes([...types, data]);
      setShowAddModal(false);
      setNewType({ name: "", description: "", category: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setAddLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-blue-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-green-900">Equipment Types</h1>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 transition-colors duration-200 flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add Type
          </button>
        </div>
        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-green-600"></div>
          </div>
        ) : types.length === 0 ? (
          <div className="text-center text-gray-500">No equipment types found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {types.map((type) => (
              <div
                key={type._id}
                className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center"
              >
                <div className="bg-green-600 rounded-full h-12 w-12 flex items-center justify-center mb-3">
                  <svg
                    className="h-7 w-7 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m-6 0h6"
                    />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-green-800 mb-1">{type.name}</h2>
                <p className="text-gray-600">{type.description}</p>
                <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-semibold text-sm mt-2">
                  {type.category}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Equipment Type Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Add Equipment Type</h3>
            <form onSubmit={handleAddType} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={newType.name}
                  onChange={(e) => setNewType({ ...newType, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  value={newType.description}
                  onChange={(e) => setNewType({ ...newType, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newType.category}
                  onChange={(e) => setNewType({ ...newType, category: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                >
                  <option value="">Select category</option>
                  <option value="BULK">Bulk</option>
                  <option value="SERIALIZED">Serialized</option>
                </select>
              </div>
              {error && (
                <div className="bg-red-50 text-red-600 p-2 rounded-lg text-sm">{error}</div>
              )}
              <div className="flex gap-3 justify-end mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  disabled={addLoading}
                >
                  {addLoading ? "Adding..." : "Add Type"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}