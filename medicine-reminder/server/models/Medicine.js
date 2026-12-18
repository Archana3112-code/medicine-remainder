// models/Medicine.js
// Describes one medicine reminder. Every medicine belongs to one user.
// date is stored as text "YYYY-MM-DD" and time as text "HH:MM" (24 hour)
// so that it is easy to compare and show on the frontend.

const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: [true, "Medicine name is required"],
      trim: true,
      maxlength: [100, "Medicine name cannot be more than 100 characters"],
    },
    dosage: {
      type: String,
      required: [true, "Dosage is required"],
      trim: true,
      maxlength: [50, "Dosage cannot be more than 50 characters"],
    },
    date: {
      type: String,
      required: [true, "Date is required"],
      match: [/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"],
    },
    time: {
      type: String,
      required: [true, "Time is required"],
      match: [/^([01]\d|2[0-3]):[0-5]\d$/, "Time must be in HH:MM format (24 hour)"],
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [300, "Notes cannot be more than 300 characters"],
      default: "",
    },
    status: {
      type: String,
      enum: {
        values: ["Pending", "Taken"],
        message: "Status must be Pending or Taken",
      },
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medicine", medicineSchema);
