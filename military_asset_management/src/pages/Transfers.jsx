import { useEffect, useState } from "react";

export default function Transfers() {
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);
  const [bases, setBases] = useState([]);
  const [equipments, setEquipments] = useState([]);
  const [form, setForm] = useState({
    fromBaseId: "",
    toBaseId: "",
    equipmentTypeId: "",
    quantity: "",
  });

  // Fetch transfers + role + dropdown data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const payload = JSON.parse(atob(token.split(".")[1]));
        setRole(payload.role);

        // Fetch transfers
        const resTransfers = await fetch("http://localhost:5000/api/transfers", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataTransfers = await resTransfers.json();
        setTransfers(dataTransfers);

        // Fetch bases
        const resBases = await fetch("http://localhost:5000/api/bases", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataBases = await resBases.json();
        setBases(dataBases);

        // Fetch equipment types
        const resEquipments = await fetch("http://localhost:5000/api/equipment-types", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataEquipments = await resEquipments.json();
        setEquipments(dataEquipments);

      } catch (err) {
        console.error(err);
        setTransfers([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/transfers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        const newTransfer = await res.json();
        setTransfers([newTransfer, ...transfers]);
        setForm({ fromBaseId: "", toBaseId: "", equipmentTypeId: "", quantity: "" });
      } else {
        alert("Failed to create transfer");
      }
    } catch (err) {
      console.error(err);
      alert("Error creating transfer");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold text-purple-900 mb-8 text-center">
          Equipment Transfers
        </h1>

        {/* Only Admin + Officer can create transfers */}
        {(role === "ADMIN" || role === "LOGISTICS_OFFICER") && (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-lg mb-8"
          >
            <h2 className="text-xl font-bold text-purple-800 mb-4">
              Create New Transfer
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* From Base */}
              <select
                value={form.fromBaseId}
                onChange={(e) => setForm({ ...form, fromBaseId: e.target.value })}
                className="border rounded-lg p-2"
                required
              >
                <option value="">Select From Base</option>
                {bases.map((base) => (
                  <option key={base._id} value={base._id}>
                    {base.name} ({base.location})
                  </option>
                ))}
              </select>

              {/* To Base */}
              <select
                value={form.toBaseId}
                onChange={(e) => setForm({ ...form, toBaseId: e.target.value })}
                className="border rounded-lg p-2"
                required
              >
                <option value="">Select To Base</option>
                {bases.map((base) => (
                  <option key={base._id} value={base._id}>
                    {base.name} ({base.location})
                  </option>
                ))}
              </select>

              {/* Equipment Type */}
              <select
                value={form.equipmentTypeId}
                onChange={(e) => setForm({ ...form, equipmentTypeId: e.target.value })}
                className="border rounded-lg p-2"
                required
              >
                <option value="">Select Equipment</option>
                {equipments.map((eq) => (
                  <option key={eq._id} value={eq._id}>
                    {eq.name} ({eq.category})
                  </option>
                ))}
              </select>

              {/* Quantity */}
              <input
                type="number"
                placeholder="Quantity"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                className="border rounded-lg p-2"
                required
              />
            </div>
            <button
              type="submit"
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
            >
              Submit Transfer
            </button>
          </form>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-purple-600"></div>
          </div>
        ) : transfers.length === 0 ? (
          <div className="text-center text-gray-500">No transfers found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
  {transfers.map((transfer) => (
    <div
      key={transfer._id}
      className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl shadow-xl p-8 flex flex-col items-center hover:scale-105 transition-transform duration-200 border-2 border-purple-100"
    >
      <div className="bg-purple-600 rounded-full h-14 w-14 flex items-center justify-center mb-4 shadow-lg">
        <svg
          className="h-8 w-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 16l4-4m0 0l-4-4m4 4H7"
          />
        </svg>
      </div>
      <h2 className="text-xl font-bold text-purple-900 mb-2">
        {transfer.equipmentType?.name}
      </h2>
      <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded font-semibold text-xs mb-2">
        {transfer.equipmentType?.category}
      </span>
      <div className="flex flex-col gap-1 mt-2 w-full items-center">
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded font-semibold text-sm">
          From: {transfer.fromBase?.name}
        </span>
        <span className="px-2 py-1 bg-green-100 text-green-800 rounded font-semibold text-sm">
          To: {transfer.toBase?.name}
        </span>
      </div>
      <span className="mt-3 px-3 py-1 bg-purple-200 text-purple-900 rounded-full font-bold text-lg shadow">
        {transfer.quantity}
      </span>
      <p className="text-gray-500 text-xs mt-4">
        {transfer.transferredAt
          ? new Date(transfer.transferredAt).toLocaleString()
          : ""}
      </p>
    </div>
  ))}
</div>
        )}
      </div>
    </div>
  );
}
