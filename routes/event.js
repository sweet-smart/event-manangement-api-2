import express from "express";
import {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  rsvpEvent,
} from "../controllers/event.js";
import { verifyUser } from "../middleware/auth.js";
import { isOrganizerOrAdmin } from "../middleware/admin.js";

const router = express.Router();

router.post("/", verifyUser, isOrganizerOrAdmin, createEvent);
router.get("/", getEvents);
router.put("/:id", verifyUser, isOrganizerOrAdmin, updateEvent);
router.delete("/:id", verifyUser, isOrganizerOrAdmin, deleteEvent);
router.post("/:id/rsvp", verifyUser, rsvpEvent);

export default router;
