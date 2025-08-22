import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/purchases";

export default function Purchase() {
  const [purchases, setPurchases] = useState([]);
  const [bases, setBases] = useState([]);
  const [equipmentTypes, setEquipmentTypes] = useState([]);

  const [form, setForm] = useState({
    baseId: "",
    equipmentTypeId: "",
    quantity: "",
    serialNumber: "",
    notes: "",
  });

  const [filters, setFilters] = useState({
    baseId: "",
    equipmentTypeId: "",
    startDate: "",
    endDate: "",
  });

  // 🔹 Fetch bases and equipment types
  useEffect(() => {
    fetch("http://localhost:5000/api/bases", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then(setBases);

    fetch("http://localhost:5000/api/equipment-types", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then(setEquipmentTypes);

    fetchPurchases();
  }, []);

  // 🔹 Fetch purchases with filters
  const fetchPurchases = () => {
    const params = new URLSearchParams(filters).toString();
    fetch(`${API_URL}?${params}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then(setPurchases)
      .catch((err) => console.error("Error fetching purchases:", err));
  };

  // 🔹 Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to record purchase");

      setForm({ baseId: "", equipmentTypeId: "", quantity: "", serialNumber: "", notes: "" });
      fetchPurchases();
      alert("✅ Purchase recorded successfully!");
    } catch (err) {
      alert("❌ " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📦 Purchases</h1>

      {/* 🔹 Purchase Form */}
      <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">➕ Record New Purchase</h2>

        <div className="grid grid-cols-2 gap-4">
          {/* Base */}
          <select
            className="border rounded px-3 py-2"
            value={form.baseId}
            onChange={(e) => setForm({ ...form, baseId: e.target.value })}
            required
          >
            <option value="">Select Base</option>
            {bases.map((b) => (
              <option key={b._id} value={b._id}>{b.name}</option>
            ))}
          </select>

          {/* Equipment Type */}
          <select
            className="border rounded px-3 py-2"
            value={form.equipmentTypeId}
            onChange={(e) => setForm({ ...form, equipmentTypeId: e.target.value })}
            required
          >
            <option value="">Select Equipment</option>
            {equipmentTypes.map((et) => (
              <option key={et._id} value={et._id}>{et.name}</option>
            ))}
          </select>

          {/* Quantity */}
          <input
            type="number"
            placeholder="Quantity"
            className="border rounded px-3 py-2"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />

          {/* Serial Number */}
          <input
            type="text"
            placeholder="Serial Number"
            className="border rounded px-3 py-2"
            value={form.serialNumber}
            onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
          />

          {/* Notes */}
          <textarea
            placeholder="Notes"
            className="border rounded px-3 py-2 col-span-2"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save Purchase
        </button>
      </form>

      {/* 🔹 Purchase History */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">📜 Purchase History</h2>

        {/* Filters */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          <select
            className="border rounded px-3 py-2"
            value={filters.baseId}
            onChange={(e) => setFilters({ ...filters, baseId: e.target.value })}
          >
            <option value="">Filter by Base</option>
            {bases.map((b) => (
              <option key={b._id} value={b._id}>{b.name}</option>
            ))}
          </select>

          <select
            className="border rounded px-3 py-2"
            value={filters.equipmentTypeId}
            onChange={(e) => setFilters({ ...filters, equipmentTypeId: e.target.value })}
          >
            <option value="">Filter by Equipment</option>
            {equipmentTypes.map((et) => (
              <option key={et._id} value={et._id}>{et.name}</option>
            ))}
          </select>

          <input
            type="date"
            className="border rounded px-3 py-2"
            value={filters.startDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          />

          <input
            type="date"
            className="border rounded px-3 py-2"
            value={filters.endDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          />
        </div>

        <button
          onClick={fetchPurchases}
          className="mb-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Apply Filters
        </button>

        {/* Purchases Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Base</th>
              <th className="p-2 border">Equipment</th>
              <th className="p-2 border">Qty/Serial</th>
              <th className="p-2 border">Added By</th>
              <th className="p-2 border">Notes</th>
            </tr>
          </thead>
          <tbody>
            {purchases.map((p) => (
              <tr key={p._id} className="border-b">
                <td className="p-2">{new Date(p.createdAt).toLocaleDateString()}</td>
                <td className="p-2">{p.base?.name}</td>
                <td className="p-2">{p.equipmentType?.name}</td>
                <td className="p-2">
                  {p.quantity || p.serialNumber || "-"}
                </td>
                <td className="p-2">{p.createdBy?.name || "System"}</td>
                <td className="p-2">{p.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
