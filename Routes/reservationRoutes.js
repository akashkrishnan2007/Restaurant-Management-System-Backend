const express = require("express");
const Reservation = require("../Models/Reservation");

const router = express.Router();

//  POST reservation 
router.post("/", async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();   // ✅ SAVED TO DB

    res.status(201).json({
      status: "success",
      message: "Reservation stored successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "fail",
      message: "Reservation not stored",
    });
  }
});

module.exports = router;
