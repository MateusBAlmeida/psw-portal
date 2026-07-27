"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ldap_controller_1 = require("../controllers/ldap.controller");
const router = (0, express_1.Router)();
const controller = new ldap_controller_1.LDAPController();
router.get("/user/:username", controller.findUser);
console.log("LDAP Routes carregadas");
exports.default = router;
