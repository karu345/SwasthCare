import Doctor from "../models/Doctor.js";
import asyncHandler from "../middleware/asyncHandler.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const getDoctors = asyncHandler(async (req, res) => {
  const doctors = await Doctor.find().select("-password");

  res.status(200).json({
    success: true,
    message: "Doctors fetched successfully",
    data: doctors,
  });
});

const createDoctor = asyncHandler(async (req, res) => {
  const { password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const doctor = await Doctor.create({
    ...req.body,
    password: hashedPassword,
  });

  res.status(201).json({
    success: true,
    message: "Doctor created successfully",
    data: doctor,
  });
});

const loginDoctor = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const doctor = await Doctor.findOne({ email });

  if (!doctor) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const isPasswordCorrect = await bcrypt.compare(password, doctor.password);

  if (!isPasswordCorrect) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }
  const token = jwt.sign(
    {
      id: doctor._id,
      role: doctor.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.status(200).json({
    success: true,
    message: "Login successful",
    token,
    data: doctor,
  });
});

const updateDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!doctor) {
    return res.status(404).json({
      success: false,
      message: "Doctor not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Doctor updated successfully",
    data: doctor,
  });
});

const deleteDoctor = asyncHandler(async (req, res) => {
  const doctor = await Doctor.findByIdAndDelete(req.params.id);

  if (!doctor) {
    return res.status(404).json({
      success: false,
      message: "Doctor not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Doctor deleted successfully",
    data: doctor,
  });
});

export default {
  getDoctors,
  createDoctor,
  loginDoctor,
  updateDoctor,
  deleteDoctor,
};
