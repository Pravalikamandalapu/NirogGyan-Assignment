import React from "react";
import { useParams, Link } from "react-router-dom";
import { doctors } from "../data/doctors";

const DoctorProfile: React.FC = () => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === Number(id));

  if (!doctor) return <div className="p-6">Doctor not found.</div>;

  return (
    <div className="p-6 max-w-xl mx-auto text-center">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-32 h-32 rounded-full mx-auto mb-4"
      />
      <h2 className="text-2xl font-bold">{doctor.name}</h2>
      <p className="text-gray-600">{doctor.specialization}</p>
      <p className="mt-2 font-semibold">{doctor.availability}</p>

      <h3 className="mt-4 text-lg font-semibold">Available Slots:</h3>
      <ul className="mt-2">
        {doctor.schedule.map((slot, index) => (
          <li key={index} className="text-gray-700">
            {slot}
          </li>
        ))}
      </ul>

      <Link
        to={/book/${doctor.id}}
        className="mt-6 inline-block bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
      >
        Book Appointment
      </Link>
    </div>
  );
};

export default DoctorProfile;