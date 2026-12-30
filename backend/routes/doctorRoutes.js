import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import doctorController from "../controllers/doctorController.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", doctorController.createDoctor);

router.post("/login", doctorController.loginDoctor);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("doctor"),
  doctorController.getDoctors
);

router.put("/:id", doctorController.updateDoctor);

router.delete("/:id", doctorController.deleteDoctor);

export default router;