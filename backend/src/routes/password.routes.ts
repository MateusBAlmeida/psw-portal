import { Router } from "express";
import { PasswordController } from "../controllers/password.controller";


const router = Router();

const controller =
    new PasswordController();



router.post(
    "/change",
    controller.change,
);



export default router;