
const Leave = require("../models/Leave");

// Submit a leave request
exports.createLeave = async (req, res) => {
  try {
    const {
      employeeName,
      employeeEmail,
      leaveType,
      startDate,
      endDate,
      reason
    } = req.body;

    if (!employeeName || !employeeEmail || !leaveType ||
        !startDate || !endDate || !reason) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(employeeEmail)) {
      return res.status(400).json({
        message: "Invalid employee email"
      });
    }

    const start = new Date(`${startDate}T00:00:00.000Z`);
    const end = new Date(`${endDate}T00:00:00.000Z`);

    if (Number.isNaN(start.getTime()) ||
        Number.isNaN(end.getTime())) {
      return res.status(400).json({
        message: "Invalid leave dates"
      });
    }

    if (startDate < new Date().toISOString().slice(0, 10)) {
      return res.status(400).json({
        message: "Leave start date cannot be in the past"
      });
    }

    if (end < start) {
      return res.status(400).json({
        message: "End date cannot be before start date"
      });
    }

    const leave = await Leave.create({
      employeeName,
      employeeEmail,
      leaveType,
      startDate,
      endDate,
      reason
    });

    res.status(201).json({
      message: "Leave request submitted successfully",
      leave
    });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Failed to submit leave request"
    });
  }
};

// Get all leave requests
exports.getLeaves = async (req, res) => {
  try {
    const { status, email } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (email) filter.employeeEmail = email.toLowerCase();

    const leaves = await Leave.find(filter).sort({ createdAt: -1 });

    res.status(200).json(leaves);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update leave status
exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Approved", "Rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Approved or Rejected"
      });
    }

    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({
        message: "Leave request not found"
      });
    }

    if (leave.status !== "Pending") {
      return res.status(400).json({
        message: "Only pending requests can be updated"
      });
    }

    leave.status = status;
    await leave.save();

    res.status(200).json({
      message: `Leave ${status.toLowerCase()} successfully`,
      leave
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel a pending leave request
exports.deleteLeave = async (req, res) => {
  try {
    const leave = await Leave.findById(req.params.id);

    if (!leave) {
      return res.status(404).json({
        message: "Leave request not found"
      });
    }

    if (leave.status !== "Pending") {
      return res.status(400).json({
        message: "Only pending requests can be cancelled"
      });
    }

    await leave.deleteOne();

    res.status(200).json({
      message: "Leave request cancelled successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
