import Appointment from "../models/Appointment.js";
import asyncHandler from "../middleware/asyncHandler.js";

const getAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find();

  res.status(200).json({
    success: true,
    message: "Appointments fetched successfully",
    data: appointments,
  });
});

const createAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.create(req.body);

  res.status(201).json({
    success: true,
    message: "Appointment created successfully",
    data: appointment,
  });
});

const updateAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true },
  );

  if (!appointment) {
    return res.status(404).json({
      success: false,
      message: "Appointment not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Appointment updated successfully",
    data: appointment,
  });
});

const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findByIdAndDelete(req.params.id);

  if (!appointment) {
    return res.status(404).json({
      success: false,
      message: "Appointment not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Appointment deleted successfully",
    data: appointment,
  });
});

export default {
  getAppointments,
  createAppointment,
  updateAppointment,
  deleteAppointment,
};