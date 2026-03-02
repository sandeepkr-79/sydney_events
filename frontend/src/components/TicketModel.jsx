import React, { useState } from "react";
import { saveLead } from "../api/api";

const TicketModal = ({ event, onClose }) => {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  const handleSubmit = async () => {
    if (!email || !consent) return alert("Fill email and consent");

    await saveLead({ email, consent, eventId: event._id });
    window.open(event.originalUrl, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-80 md:w-96 shadow-2xl">
        <h2 className="text-xl font-bold mb-4 text-gray-800">{event.title}</h2>
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 mb-2 w-full rounded"
        />
        <div className="mb-4">
          <label className="text-gray-700 text-sm">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mr-2"
            />
            I agree to receive emails
          </label>
        </div>
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            Submit & Go
          </button>
          <button
            onClick={onClose}
            className="ml-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default TicketModal;
