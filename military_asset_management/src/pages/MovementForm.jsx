import React, { useState, useEffect } from "react";
import axios from "axios";

const MovementForm = ({ onSuccess }) => {
  const [type, setType] = useState("PURCHASE");
  const [base, setBase] = useState("");
  const [fromBase, setFromBase] = useState("");
  const [toBase, setToBase] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [serialNumber, setSerialNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [equipmentOptions, setEquipmentOptions] = useState([]);
  const [bases, setBases] = useState([]);

  useEffect(() => {
    // Fetch equipment types
    axios.get("/api/equipment-types").then((res) => setEquipmentOptions(res.data));

    // Fetch bases
    axios.get("/api/bases").then((res) => setBases(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/api/movements", {
        type,
        base,
        fromBase,
        toBase,
        equipmentType,
        quantity,
        serialNumber,
        notes,
      });

      alert("Movement created successfully!");
      if (onSuccess) onSuccess();
    } catch (err) {
      alert(err.response?.data?.msg || "Error creating movement");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 space-y-4"
    >
      <h2 className="text-xl font-bold">Create Movement</h2>

      <div>
        <label className="block font-semibold">Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="PURCHASE">Purchase</option>
          <option value="TRANSFER">Transfer</option>
          <option value="ASSIGN">Assign</option>
          <option value="EXPEND">Expend</option>
          <option value="ADJUST">Adjust</option>
        </select>
      </div>

      {type !== "TRANSFER" && (
        <div>
          <label className="block font-semibold">Base</label>
          <select
            value={base}
            onChange={(e) => setBase(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">-- Select Base --</option>
            {bases.map((b) => (
              <option key={b._id} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {type === "TRANSFER" && (
        <>
          <div>
            <label className="block font-semibold">From Base</label>
            <select
              value={fromBase}
              onChange={(e) => setFromBase(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="">-- Select Base --</option>
              {bases.map((b) => (
                <option key={b._id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold">To Base</label>
            <select
              value={toBase}
              onChange={(e) => setToBase(e.target.value)}
              className="border p-2 rounded w-full"
            >
              <option value="">-- Select Base --</option>
              {bases.map((b) => (
                <option key={b._id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div>
        <label className="block font-semibold">Equipment Type</label>
        <select
          value={equipmentType}
          onChange={(e) => setEquipmentType(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">-- Select Equipment --</option>
          {equipmentOptions.map((et) => (
            <option key={et._id} value={et._id}>
              {et.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-semibold">Quantity</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label className="block font-semibold">Serial Number</label>
        <input
          type="text"
          value={serialNumber}
          onChange={(e) => setSerialNumber(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>

      <div>
        <label className="block font-semibold">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="border p-2 rounded w-full"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Create Movement
      </button>
    </form>
  );
};

export default MovementForm;
