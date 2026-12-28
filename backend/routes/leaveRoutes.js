
const express = require("express");
const router = express.Router();

const {
  createLeave,
  getLeaves,
  updateLeaveStatus,
  deleteLeave
} = require("../controllers/leaveController");

router.post("/", createLeave);
router.get("/", getLeaves);
router.patch("/:id/status", updateLeaveStatus);
router.delete("/:id", deleteLeave);

module.exports = router;
