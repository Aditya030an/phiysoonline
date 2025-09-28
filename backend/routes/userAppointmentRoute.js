import express from 'express';
import authUser from '../middleware/auth.js';
import { createUserBookingAppointment, getUserBookingAppointment } from '../controllers/userBookingAppointmentController.js';

const userAppointmentRouter = express.Router();
// Route to create a new appointment
userAppointmentRouter.post("/createAppointment" ,authUser, createUserBookingAppointment);
userAppointmentRouter.get("/getUserBookingAppointment" , authUser, getUserBookingAppointment);


export default userAppointmentRouter;