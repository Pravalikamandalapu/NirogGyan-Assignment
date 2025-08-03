import React from "react";
import { Link } from "react-router-dom";
import { Doctor } from "../types";

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  return (
    <div className="border rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-lg transition">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-24 h-24 rounded-full mb-4"
      />
      <h2 className="text-lg font-semibold">{doctor.name}</h2>
      <p className="text-gray-600">{doctor.specialization}</p>
      <span
        className={`mt-2 px-3 py-1 rounded-full text-sm ${
          doctor.availability === "Available Today"
            ? "bg-green-100 text-green-800"
            : doctor.availability === "Fully Booked"
            ? "bg-red-100 text-red-800"
            : "bg-yellow-100 text-yellow-800"
        }`}
      >
        {doctor.availability}
      </span>
      <Link
        to={/doctor/${doctor.id}}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        View Profile
      </Link>
    </div>
  );
};

export default DoctorCard;