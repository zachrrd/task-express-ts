import { Router } from "express";
import {
  createUser,
  getAllUsers,
  transferPoint,
} from "../controllers/userController";
import { validate } from "../middlewares/validate";
import { transferSchema } from "../validations/transferSchema";

const router = Router();

// Endpoint POST /users dan GET /users
router.post("/", createUser);
router.get("/", getAllUsers);
router.post("/transfer", validate(transferSchema), transferPoint);

export default router;
