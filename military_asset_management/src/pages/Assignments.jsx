import { useEffect, useState } from "react";

export default function Assignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);
  const [equipments, setEquipments] = useState([]);
  const [form, setForm] = useState({
    assignedToName: "",
    assignedToType: "SOLDIER", // default
    equipmentTypeId: "",
    quantity: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        const payload = JSON.parse(atob(token.split(".")[1]));
        setRole(payload.role);

        // Fetch assignments
        const resAssignments = await fetch("http://localhost:5000/api/assignments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataAssignments = await resAssignments.json();
        setAssignments(Array.isArray(dataAssignments) ? dataAssignments : []);

        // Fetch equipment types
        const resEquipments = await fetch("http://localhost:5000/api/equipment-types", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const dataEquipments = await resEquipments.json();
        setEquipments(dataEquipments);
      } catch (err) {
        console.error(err);
        setAssignments([]);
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

      // Build request body to match backend schema
      const body = {
        assignedTo: {
          name: form.assignedToName,
          type: form.assignedToType,
        },
        equipmentType: equipments.find((eq) => eq._id === form.equipmentTypeId),
        quantity: Number(form.quantity),
        assignedAt: new Date().toISOString(),
      };

      const res = await fetch("http://localhost:5000/api/assignments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        const newAssignment = await res.json();
        setAssignments([newAssignment, ...assignments]);
        setForm({
          assignedToName: "",
          assignedToType: "SOLDIER",
          equipmentTypeId: "",
          quantity: "",
        });
      } else {
        alert("Failed to create assignment");
      }
    } catch (err) {
      console.error(err);
      alert("Error creating assignment");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-blue-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold text-yellow-900 mb-8 text-center">
          Equipment Assignments
        </h1>

        {/* Only Admin + Officer can create assignments */}
        {(role === "ADMIN" || role === "LOGISTICS_OFFICER") && (
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-lg mb-8"
          >
            <h2 className="text-xl font-bold text-yellow-800 mb-4">
              Create New Assignment
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Assigned To Name */}
              <input
                type="text"
                placeholder="Assigned To (Name)"
                value={form.assignedToName}
                onChange={(e) =>
                  setForm({ ...form, assignedToName: e.target.value })
                }
                className="border rounded-lg p-2"
                required
              />

              {/* Assigned To Type */}
              <select
                value={form.assignedToType}
                onChange={(e) =>
                  setForm({ ...form, assignedToType: e.target.value })
                }
                className="border rounded-lg p-2"
                required
              >
                <option value="SOLDIER">Soldier</option>
                <option value="UNIT">Unit</option>
                <option value="OFFICER">Officer</option>
              </select>

              {/* Equipment */}
              <select
                value={form.equipmentTypeId}
                onChange={(e) =>
                  setForm({ ...form, equipmentTypeId: e.target.value })
                }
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
                onChange={(e) =>
                  setForm({ ...form, quantity: e.target.value })
                }
                className="border rounded-lg p-2"
                required
              />
            </div>
            <button
              type="submit"
              className="mt-4 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700"
            >
              Assign Equipment
            </button>
          </form>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-yellow-600"></div>
          </div>
        ) : assignments.length === 0 ? (
          <div className="text-center text-gray-500">No assignments found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {assignments.map((assignment) => (
              <div
                key={assignment._id}
                className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center"
              >
                <div className="bg-yellow-500 rounded-full h-12 w-12 flex items-center justify-center mb-3">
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
                      d="M12 11c0-1.657-1.343-3-3-3s-3 1.343-3 3c0 1.657 1.343 3 3 3s3-1.343 3-3zm6 8v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-bold text-yellow-800 mb-1">
                  {assignment.assignedTo?.name}
                </h2>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Assigned To Type:</span>{" "}
                  {assignment.assignedTo?.type}
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Equipment:</span>{" "}
                  {assignment.equipmentType?.name} (
                  {assignment.equipmentType?.category})
                </p>
                <p className="text-gray-700 mb-1">
                  <span className="font-semibold">Quantity:</span>{" "}
                  {assignment.quantity}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  {assignment.assignedAt
                    ? new Date(assignment.assignedAt).toLocaleString()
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
