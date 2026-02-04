import { Request, Response } from "express";
import * as eventService from "../services/eventServices"

export const getAllEvents = (req: Request, res: Response) => {
    const events = string[] = eventService.getAllEvents();
    res.status(200).json({ message: "Get all Events", data: events });
};

export const getEvent = (req: Request, res: Response) => {
    const event: number = req.body;
    eventService.getEvent(event);
    res.status(201).send({ message: "Get all Events", data: event });
};

export const calculatePopularity = (req: Request, res: Response) => {
    const event: number = req.body;
    eventService.calculatePopularity(event);
    res.status(201).send({ message: "Get all Events", data: event });
};

export const createEvent = (req: Request, res: Response) => {
    res.status(201).send("Create a new Event");
};

export const updateEvent = (req: Request, res: Response) => {
    // Logic to update an Event
    res.status(200).send("Update an Event");
};

export const deleteEvent = (req: Request, res: Response) => {
    // Logic to delete an Event
    res.status(200).send("Delete an Event");
};