const Reservation = require("../Models/Reservation");

exports.addReservation = async (req, res) => {
  const reservation = new Reservation(req.body);
  await reservation.save();
  res.json({ message: "Reservation successful" });
};

exports.getReservations = async (req, res) => {
  const reservations = await Reservation.find();
  res.json(reservations);
};
