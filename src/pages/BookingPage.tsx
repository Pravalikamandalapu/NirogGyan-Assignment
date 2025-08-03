import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doctors } from "../data/doctors";

const BookingPage: React.FC = () => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === Number(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  if (!doctor) return <div className="p-6">Doctor not found.</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && dateTime) {
      setConfirmed(true);
    } else {
      alert("Please fill in all fields.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Book Appointment with {doctor.name}</h2>
      {confirmed ? (
        <div className="text-center">
          <p className="text-green-600 font-semibold mb-4">
            Appointment Confirmed for {name} on {dateTime}!
          </p>
          <Link to="/" className="text-blue-500 underline">Go back to Home</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full"
          />
          <input
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            className="border rounded-lg px-4 py-2 w-full"
          />
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded-lg w-full hover:bg-green-600"
          >
            Confirm Booking
          </button>
        </form>
      )}
    </div>
  );
};

export default BookingPage;