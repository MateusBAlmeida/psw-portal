import { Router } from "express";

import ldapRoutes from "./ldap.routes";
import passwordRoutes from "./password.routes";

const router = Router();

router.use(
    "/password",
    passwordRoutes
);

router.use("/ldap", ldapRoutes);

router.get("/health", (_, res) => {
  res.json({
    status: "ok",
  });
});

export default router;