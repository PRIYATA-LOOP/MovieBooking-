import { useBooking } from "../context/BookingContext";

export default function SeatMap() {
  const { selectedSeats, setSelectedSeats } = useBooking();
  const seats = Array.from({ length: 30 }, (_, i) => i + 1);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  return (
    <div className="grid grid-cols-6 gap-2 mt-6">
      {seats.map((seat) => (
        <button
          key={seat}
          onClick={() => toggleSeat(seat)}
          className={`p-2 rounded ${
            selectedSeats.includes(seat) ? "bg-green-500" : "bg-gray-400"
          }`}
        >
          {seat}
        </button>
      ))}
    </div>
  );
}
 