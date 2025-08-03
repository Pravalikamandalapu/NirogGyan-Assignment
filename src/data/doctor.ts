import { Doctor } from "../types";

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Dr. John Doe",
    specialization: "Cardiologist",
    image: "https://via.placeholder.com/150",
    availability: "Available Today",
    schedule: ["2025-08-03 09:00", "2025-08-03 10:00", "2025-08-03 14:00"]
  },
  {
    id: 2,
    name: "Dr. Jane Smith",
    specialization: "Dermatologist",
    image: "https://via.placeholder.com/150",
    availability: "Fully Booked",
    schedule: ["2025-08-05 11:00", "2025-08-05 13:00"]
  },
  {
    id: 3,
    name: "Dr. Emily Johnson",
    specialization: "Pediatrician",
    image: "https://via.placeholder.com/150",
    availability: "Available Today",
    schedule: ["2025-08-03 10:00", "2025-08-03 15:00"]
  }
];