const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authMiddleware");
const Event = require("../models/Event");


// ===============================
// Create Event (Admin Only)
// ===============================
router.post("/", verifyToken, async (req, res) => {
  try {

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin Access Only" });
    }

    const event = await Event.create(req.body);

    res.json(event);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


// ===============================
// Get All Events
// ===============================
router.get("/", async (req, res) => {
  try {

    const events = await Event.find();

    res.json(events);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


// ===============================
// Student Register for Event
// ===============================
router.post("/:id/register", verifyToken, async (req, res) => {
  try {

    // Only students can register
    if (req.user.role !== "student") {
      return res.status(403).json({ message: "Only Students Can Register" });
    }

    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event Not Found" });
    }

    // Prevent duplicate registration
    if (event.registeredStudents.includes(req.user.id)) {
      return res.status(400).json({ message: "Already Registered" });
    }

    // Check max participants
    if (event.registeredStudents.length >= event.maxParticipants) {
      return res.status(400).json({ message: "Event Full" });
    }

    event.registeredStudents.push(req.user.id);
    await event.save();

    res.json({ message: "Successfully Registered for Event" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


// ===============================
// Admin View Registered Students
// ===============================
router.get("/:id/students", verifyToken, async (req, res) => {
  try {

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin Access Only" });
    }

    const event = await Event.findById(req.params.id)
      .populate("registeredStudents", "name email department year");

    if (!event) {
      return res.status(404).json({ message: "Event Not Found" });
    }

    res.json(event.registeredStudents);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


// ===============================
// Update Event (Admin Only)
// ===============================
router.put("/:id", verifyToken, async (req, res) => {
  try {

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin Access Only" });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedEvent);

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


// ===============================
// Delete Event (Admin Only)
// ===============================
router.delete("/:id", verifyToken, async (req, res) => {
  try {

    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin Access Only" });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.json({ message: "Event Deleted Successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


module.exports = router;