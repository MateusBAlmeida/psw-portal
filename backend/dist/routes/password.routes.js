"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const password_controller_1 = require("../controllers/password.controller");
const router = (0, express_1.Router)();
const controller = new password_controller_1.PasswordController();
router.post("/change", controller.change);
exports.default = router;
