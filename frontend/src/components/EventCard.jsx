import React, { useState } from "react";
import TicketModal from "./TicketModel";

const EventCard = ({ event }) => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="border p-4 rounded shadow mb-4">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
  {event.imageUrl && (
    <img src={event.imageUrl} alt={event.title} className="w-full h-48 object-cover"/>
  )}
  <div className="p-4">
    <h2 className="font-bold text-xl mb-1 text-gray-800">{event.title}</h2>
    <p className="text-gray-500 text-sm mb-2">{new Date(event.dateTime).toLocaleString()}</p>
    <p className="text-gray-600 mb-2">{event.venue}</p>
    <p className="text-gray-700 mb-4">{event.description?.slice(0, 100)}...</p>
    <button
      onClick={() => setModalOpen(true)}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
    >
      GET TICKETS
    </button>
  </div>
</div>

      {modalOpen && <TicketModal event={event} onClose={() => setModalOpen(false)} />}
    </div>
  );
};

export default EventCard;