import express, { Router } from "express";
import {
    getAllEvents,
    getEvent,
    calculatePopularity,
    // createEvent,
    // updateEvent,
    // deleteEvent
} from "../controllers/eventController";

const router: Router = express.Router();

router.get("/events", getAllEvents);
router.get("/events/:id", getEvent);
router.get("/events/:id/popularity", calculatePopularity);
// router.post("/events", createEvent);
// router.put("/events/:id", updateEvent);
// router.delete("/events/:id", deleteEvent);

export default router;