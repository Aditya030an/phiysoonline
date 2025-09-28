import express from "express";
import physioconnectModel from "../models/PhysioconnectModels.js";
import { sendPhysioconnectEmail } from "../utils/sendEmail.js";

const createPhysioconnect = async (req, res) => {
  try {
    const { name, email, phoneNumber, degree, specializations, serviceType } =
      req.body;
      console.log("Received data:", req.body);
    const newPhysioconnect = new physioconnectModel({
      name,
      phoneNumber,
      email,
      degree,
      specializations: specializations || [],
      serviceType,
    });
    await newPhysioconnect.save();
    //send email
    await sendPhysioconnectEmail(
      email,
      "Physioconnect Registration",
      `Dear ${name},\n\nThank you for registering with Physioconnect. We have received your details and will get back to you shortly.\n\nBest regards,\nPhysioconnect Team`
    );
    res
      .status(200)
      .json({ success: true, message: "Physioconnect created successfully" });
  } catch (error) {
    console.log(error);
    res.json({ message: error.message });
  }
};

export default createPhysioconnect;
