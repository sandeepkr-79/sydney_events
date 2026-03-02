import React, { useEffect, useState } from "react";
import { fetchEvents } from "../api/api";
import EventCard from "../components/EventCard";

const Home = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const load = async () => {
      const data = await fetchEvents();
      setEvents(data);
    };
    load();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-gray-800">
        Sydney Events
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {events.map((ev) => (
          <EventCard key={ev._id} event={ev} />
        ))}
      </div>
    </div>
  );
};

export default Home;
