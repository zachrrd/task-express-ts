import { Router } from "express";
import {
  getHello,
  getProfileByName,
  postLogin,
} from "../controllers/userController";

const router = Router();

// Endpoint diletakkan langsung di sini
router.get("/hello", getHello);
router.get("/profile/:name", getProfileByName);
router.post("/login", postLogin);

export default router;
