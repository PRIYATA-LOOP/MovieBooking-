export const formatDate = (date) =>
  new Date(date).toLocaleDateString();

export const formatSeats = (seats) =>
  seats.join(", ");
