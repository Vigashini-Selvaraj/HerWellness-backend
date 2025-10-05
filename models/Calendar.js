const mongoose = require("mongoose");

const calendarSchema = new mongoose.Schema({
  userEmail: { type: String, unique: true },
  markedDates: [String]
});

module.exports = mongoose.model("Calendar", calendarSchema);
