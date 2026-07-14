import { Router } from "express";
import userRoute from "./userRoute"; // Mengambil dari userRoute
import productRoute from "./productRoute";

const router = Router();

router.use('/profile', userRoute);
router.use('/products', productRoute);

export default router;
