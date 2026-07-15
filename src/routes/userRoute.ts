import { Router } from "express";
import { createUser, getAllUsers } from "../controllers/userController";

const router = Router();

// Endpoint POST /users dan GET /users
router.post("/", createUser);
router.get("/", getAllUsers);

export default router;