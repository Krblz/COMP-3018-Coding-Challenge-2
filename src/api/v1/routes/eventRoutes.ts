import express, { Express } from "express";
import {
    getAllEvents,
    getEvent,
    calculatePopularity,
    createEvent,
    updateEvent,
    deleteEvent
} from "../controllers";

const app: Express = express();

app.get("/api/v1/events", (req, res) => {
    res.send("Events with Count");
});

app.get("/api/v1/events/:id", (req, res) => {
    res.send("Single Event ID");
});

app.get("/api/v1/events/:id/popularity", (req, res) => {
    res.send("Event Popularity Score and Tier");
});

app.post("/api/v1/events", (req, res) => {
    res.send("Create a new event");
});

app.put("/api/v1/events/:id", (req, res) => {
    res.send("Updates an event");
});

app.delete("/api/v1/events/:id", (req, res) => {
    res.send("Delete Event");
});

