"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ldap_routes_1 = __importDefault(require("./ldap.routes"));
const auth_routes_1 = __importDefault(require("./auth.routes"));
const password_routes_1 = __importDefault(require("./password.routes"));
const router = (0, express_1.Router)();
router.use("/password", password_routes_1.default);
router.use("/auth", auth_routes_1.default);
router.use("/ldap", ldap_routes_1.default);
router.get("/health", (_, res) => {
    res.json({
        status: "ok",
    });
});
exports.default = router;
