import Event from "../models/event.js";
import User from "../models/user.js";

// Create Event
export const createEvent = async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, organizerId: req.user.id });
    res.json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all Events
export const getEvents = async (req, res) => {
  const events = await Event.findAll({
    include: {
      model: User,
      as: "organizer",
      attributes: ["username", "email"],
    },
  });
  res.json(events);
};

// Update Event
export const updateEvent = async (req, res) => {
  const event = await Event.findByPk(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  if (event.organizerId !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ message: "Not authorized" });

  await event.update(req.body);
  res.json(event);
};

// Delete Event
export const deleteEvent = async (req, res) => {
  const event = await Event.findByPk(req.params.id);
  if (!event) return res.status(404).json({ message: "Event not found" });

  if (event.organizerId !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ message: "Not authorized" });

  await event.destroy();
  res.json({ message: "Event deleted" });
};

// RSVP
export const rsvpEvent = async (req, res) => {
  res.json({ message: "RSVP functionality can be extended with a join table" });
};
