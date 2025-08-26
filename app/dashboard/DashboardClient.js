"use client";
import { useState } from "react";
import { FaCar, FaSignOutAlt, FaPlus, FaTrash } from "react-icons/fa";
import { signOut } from "next-auth/react";

export default function DashboardClient({ user }) {
  const [parkedCars, setParkedCars] = useState([
    { id: 1, plate: "MH12AB1234", owner: "Ravi Kumar" },
    { id: 2, plate: "DL05XY5678", owner: "Priya Singh" },
  ]);

  const [plate, setPlate] = useState("");
  const [owner, setOwner] = useState("");

  const addCar = () => {
    if (!plate || !owner) return;
    setParkedCars([
      ...parkedCars,
      { id: Date.now(), plate: plate.toUpperCase(), owner },
    ]);
    setPlate("");
    setOwner("");
  };

  const removeCar = (id) => {
    setParkedCars(parkedCars.filter((car) => car.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Top Nav */}
      <header className="w-full bg-gray-900 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <FaCar /> Parking Manager
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-sm">Hi, {user?.name}</span>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-500 px-4 py-2 rounded"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Add Car */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">Add New Vehicle</h2>
          <input
            type="text"
            placeholder="Car Plate Number"
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            className="w-full p-2 mb-3 border rounded"
          />
          <input
            type="text"
            placeholder="Owner Name"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            className="w-full p-2 mb-3 border rounded"
          />
          <button
            onClick={addCar}
            className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-white py-2 rounded"
          >
            <FaPlus /> Add Vehicle
          </button>
        </div>

        {/* Parked Cars List */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-semibold mb-4">Parked Vehicles</h2>
          {parkedCars.length === 0 ? (
            <p className="text-gray-500">No vehicles parked</p>
          ) : (
            <ul className="space-y-3">
              {parkedCars.map((car) => (
                <li
                  key={car.id}
                  className="flex justify-between items-center p-3 border rounded-lg"
                >
                  <div>
                    <p className="font-medium">{car.plate}</p>
                    <p className="text-sm text-gray-500">{car.owner}</p>
                  </div>
                  <button
                    onClick={() => removeCar(car.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTrash />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
}
