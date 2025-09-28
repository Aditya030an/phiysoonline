import express from "express";

import createPhysioconnect from "../controllers/physioconnectController.js";

const physioconnectRouter = express.Router();
// Route to create a new appointment
physioconnectRouter.post("/createPhysioconnect", createPhysioconnect);

export default physioconnectRouter;
