import React, { useEffect, useState } from "react";
import axios from "axios";

const Dashboard = () => {
  const [events, setEvents] = useState([]);
  const [city, setCity] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const loadEvents = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `http://localhost:5000/api/admin/events?page=${page}&city=${city}&keyword=${keyword}`,
        { withCredentials: true },
      );

      setEvents(res.data.events);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fixed useEffect
  useEffect(() => {
    loadEvents();
  }, [page]);

  const importEvent = async (id) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/admin/events/${id}/import`,
        {},
        { withCredentials: true },
      );

      loadEvents(); // refresh list
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>

        <a
          href="http://localhost:5000/auth/logout"
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
        >
          Logout
        </a>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Keyword "
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="border p-2 rounded"
        />

        <button
          onClick={loadEvents}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Filter
        </button>
      </div>

      {/* Table */}
      {loading ? (
        <p className="text-blue-500 font-semibold">Loading events...</p>
      ) : (
        <table className="w-full table-auto border-collapse border border-gray-300">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="border p-2">Title</th>
              <th className="border p-2">Date</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {events.map((ev) => (
              <tr
                key={ev._id}
                onClick={() => setSelectedEvent(ev)}
                className="cursor-pointer hover:bg-gray-100"
              >
                <td className="border p-2">{ev.title}</td>
                <td className="border p-2">
                  {new Date(ev.dateTime).toLocaleString()}
                </td>

                <td className="border p-2">
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      ev.status === "imported"
                        ? "bg-blue-500"
                        : ev.status === "inactive"
                          ? "bg-red-500"
                          : ev.status === "updated"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                    }`}
                  >
                    {ev.status || "new"}
                  </span>
                </td>

                <td className="border p-2">
                  {ev.status !== "imported" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        importEvent(ev._id);
                      }}
                      className="bg-indigo-500 text-white px-3 py-1 rounded"
                    >
                      Import
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="flex gap-3 mt-4">
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Prev
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Next
        </button>
      </div>
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-[500px] p-6 rounded-xl shadow-xl relative">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-2 right-2 text-red-500 font-bold"
            >
              X
            </button>

            <h2 className="text-xl font-bold mb-2">{selectedEvent.title}</h2>

            <p className="text-gray-600 mb-2">
              {new Date(selectedEvent.dateTime).toLocaleString()}
            </p>

            <p className="mb-4">
              {selectedEvent.description || "No description"}
            </p>

            <p>
              <strong>Status:</strong> {selectedEvent.status}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
