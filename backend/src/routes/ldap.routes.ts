import { Router } from "express";
import { LDAPController } from "../controllers/ldap.controller";

const router = Router();
const controller = new LDAPController();

router.get("/user/:username", controller.findUser);

console.log("LDAP Routes carregadas");

export default router;