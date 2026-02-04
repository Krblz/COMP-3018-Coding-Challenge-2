import express, { Express } from "express";

// import the Event routes from the new routes file
import eventRoutes from "./api/v1/routes/eventRoutes";

const app: Express = express();

app.use(express.json());

// Route handler for events
app.use("/api/v1", eventRoutes);

app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

export default app;