import { Router } from "express";
import {
  getHello,
  getProfileByName,
  postLogin,
} from "../controllers/userController";

const router = Router();

// Endpoint diletakkan langsung di sini
router.get("/", getHello);
router.get("/:name", getProfileByName);
router.post("/", postLogin);

export default router;
