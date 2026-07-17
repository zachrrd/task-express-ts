import { Router } from "express";
import { transferPoint, getProfile } from "../controllers/userController";
import { validate } from "../middlewares/validate";
import { transferSchema } from "../validations/transferSchema";
import { authentication } from "../middlewares/authMiddleware";

const router = Router();


router.get("/", authentication, getProfile); 
router.post("/transfer", authentication, validate(transferSchema), transferPoint);

export default router;