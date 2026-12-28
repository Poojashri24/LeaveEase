
const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema(
  {
    employeeName: {
      type: String,
      required: [true, "Employee name is required"],
      trim: true,
      minlength: 2,
      maxlength: 60
    },

    employeeEmail: {
      type: String,
      required: [true, "Employee email is required"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email"]
    },

    leaveType: {
      type: String,
      required: true,
      enum: ["Casual", "Sick", "Earned", "Personal"]
    },

    startDate: {
      type: String,
      required: true
    },

    endDate: {
      type: String,
      required: true
    },

    reason: {
      type: String,
      required: [true, "Reason is required"],
      trim: true,
      minlength: 5,
      maxlength: 500
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Leave", leaveSchema);
