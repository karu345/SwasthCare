import express from "express";
import patientController from "../controllers/patientController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", patientController.createPatient);

router.post("/login", patientController.loginPatient);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("patient"),
  patientController.getPatients
);

router.put("/:id", patientController.updatePatient);

router.delete("/:id", patientController.deletePatient);

export default router;