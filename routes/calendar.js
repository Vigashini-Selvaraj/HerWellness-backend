const express = require("express");
const router = express.Router();
const Calendar = require("../models/Calendar");

// GET marked dates
router.get("/:email", async (req, res) => {
  try {
    const email = req.params.email;
    let calendar = await Calendar.findOne({ userEmail: email });

    if (!calendar) {
      calendar = new Calendar({ userEmail: email, markedDates: [] });
      await calendar.save();
    }

    res.json({ marked: calendar.markedDates });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST mark a date
router.post("/mark", async (req, res) => {
  try {
    const { email, date } = req.body;
    let calendar = await Calendar.findOne({ userEmail: email });

    if (!calendar) {
      calendar = new Calendar({ userEmail: email, markedDates: [] });
    }

    if (!calendar.markedDates.includes(date)) {
      calendar.markedDates.push(date);
    } else {
      // toggle off if already marked
      calendar.markedDates = calendar.markedDates.filter(d => d !== date);
    }

    await calendar.save();
    res.json({ marked: calendar.markedDates });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
