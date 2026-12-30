import Patient from "../models/Patient.js";
import asyncHandler from "../middleware/asyncHandler.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const getPatients = asyncHandler(async (req, res) => {
  const patients = await Patient.find().select("-password");

  res.status(200).json({
    success: true,
    message: "Patients fetched successfully",
    data: patients,
  });
});

const createPatient = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password,
    phone,
    dateOfBirth,
    gender,
    bloodGroup,
    address,
    profileImage,
  } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const patient = await Patient.create({
    name,
    email,
    password: hashedPassword,
    phone,
    dateOfBirth,
    gender,
    bloodGroup,
    address,
    profileImage,
  });

  res.status(201).json({
    success: true,
    message: "Patient created successfully",
    data: patient,
  });
});

const loginPatient = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const patient = await Patient.findOne({ email });
  if (!patient) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }
  const token = jwt.sign(
    {
      id: patient._id,
      role: patient.role,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  const isPasswordCorrect = await bcrypt.compare(password, patient.password);
  if (!isPasswordCorrect) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }
  res.status(200).json({
    success: true,
    message: "Login successful",
    token: token,
    data: patient,
  });
});

const updatePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!patient) {
    return res.status(404).json({
      success: false,
      message: "Patient not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Patient updated successfully",
    data: patient,
  });
});

const deletePatient = asyncHandler(async (req, res) => {
  const patient = await Patient.findByIdAndDelete(req.params.id);

  if (!patient) {
    return res.status(404).json({
      success: false,
      message: "Patient not found",
    });
  }

  res.status(200).json({
    success: true,
    message: "Patient deleted successfully",
    data: patient,
  });
});

export default {
  getPatients,
  createPatient,
  loginPatient,
  updatePatient,
  deletePatient,
};
