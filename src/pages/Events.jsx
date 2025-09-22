import React, { useState } from "react";

const initialEvents = [
  { id: 1, name: "New Year Celebration", date: "2025-01-01", special: "Welcoming the new year with joy!" },
  { id: 2, name: "Republic Day", date: "2025-01-26", special: "Honoring the Indian Constitution!" },
  { id: 3, name: "Women's Day", date: "2025-03-08", special: "Celebrating women's achievements!" },
  { id: 4, name: "Financial Planning Seminar", date: "2025-03-10", special: "Live expert talks on chit fund strategies!" },
  { id: 5, name: "Independence Day", date: "2025-08-15", special: "Celebrating India's freedom!" },
  { id: 6, name: "Diwali Celebration", date: "2025-11-04", special: "Festival of Lights!" },
];

function Events() {
  const [events, setEvents] = useState(initialEvents);
  const [showPastEvents, setShowPastEvents] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({ name: "", date: "", special: "" });
  
  const today = new Date().toISOString().split("T")[0];
  const getEventStatus = (date) => (date < today ? "past" : date === today ? "ongoing" : "upcoming");

  const handleAddEvent = (e) => {
    e.preventDefault();
    if (!newEvent.name || !newEvent.date || !newEvent.special) return;
    const newId = events.length ? Math.max(...events.map(ev => ev.id)) + 1 : 1;
    setEvents([...events, { id: newId, ...newEvent }]);
    setNewEvent({ name: "", date: "", special: "" });
    setShowAddEvent(false);
  };

  const eventsToDisplay = events.filter(ev => showPastEvents || getEventStatus(ev.date) !== "past");

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-300 to-yellow-200 text-black p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-green-800 mb-6">Events</h1>

        <div className="flex justify-center gap-4 mb-6">
          <button onClick={() => setShowAddEvent(!showAddEvent)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            {showAddEvent ? "Hide Add Event" : "Show Add Event"}
          </button>
          <button onClick={() => setShowPastEvents(!showPastEvents)} className="bg-yellow-500 text-black px-4 py-2 rounded hover:bg-yellow-600">
            {showPastEvents ? "Hide Past Events" : "Show Past Events"}
          </button>
        </div>

        {showAddEvent && (
          <div className="bg-white text-black p-4 rounded shadow-md mb-6">
            <h2 className="text-lg font-bold mb-2">Add New Event</h2>
            <form onSubmit={handleAddEvent}>
              <input type="text" placeholder="Event Name" className="w-full p-2 border mb-2 rounded" value={newEvent.name} onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })} />
              <input type="date" className="w-full p-2 border mb-2 rounded" value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} />
              <textarea placeholder="Special Note" className="w-full p-2 border mb-2 rounded" value={newEvent.special} onChange={(e) => setNewEvent({ ...newEvent, special: e.target.value })}></textarea>
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full hover:bg-green-700">Add Event</button>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {eventsToDisplay.map((ev) => (
            <div key={ev.id} className="bg-white text-black p-4 rounded shadow-md border-l-4 border-green-500">
              <h2 className="text-xl font-semibold text-green-700">{ev.name}</h2>
              <p className="text-gray-700">Date: {ev.date}</p>
              <p className="italic text-gray-600">Status: {getEventStatus(ev.date).toUpperCase()}</p>
              {getEventStatus(ev.date) === "ongoing" && (
                <div className="bg-green-600 text-white text-center p-2 rounded mt-2">Special Event Today!</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Events;
