import { useEffect, useState } from "react";
import { createPlayer, getPlayers } from "../services/playerService";

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchPlayers = async () => {
    try {
      const res = await getPlayers();
      setPlayers(res.data.players);
    } catch {
      setError("Failed to fetch players");
    }
  };

  const handleCreatePlayer = async () => {
    setError("");
    setMessage("");

    if (!name || !number) {
      setError("Name and number are required");
      return;
    }

    try {
      const res = await createPlayer({ name, number });
      setMessage(res.data.message);
      setShowModal(false);
      setName("");
      setNumber("");
      fetchPlayers();
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Players</h1>
            <p className="text-slate-500 text-sm">
              Manage player entries and numbers
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm font-medium"
          >
            + Add Player
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-emerald-700">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {/* Table Container */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr className="text-left text-sm font-semibold text-slate-700">
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Number</th>
                <th className="px-6 py-4">Created At</th>
              </tr>
            </thead>

            <tbody>
              {players.length > 0 ? (
                players.map((p) => (
                  <tr
                    key={p._id}
                    className="border-t hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4 font-medium text-slate-800">
                      {p.name}
                    </td>
                    <td className="px-6 py-4 text-slate-700">
                      {p.number}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(p.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="3"
                    className="px-6 py-10 text-center text-slate-500 italic"
                  >
                    No players found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">
              Create Player
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Player Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              <input
                type="number"
                placeholder="Player Number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

              {error && (
                <p className="text-sm text-red-600">{error}</p>
              )}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePlayer}
                className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium"
              >
                Save Player
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Players;
