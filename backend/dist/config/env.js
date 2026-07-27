"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.env = {
    port: Number(process.env.PORT),
    jwtSecret: process.env.JWT_SECRET,
    ldapUrl: process.env.LDAP_URL,
    ldapBaseDn: process.env.LDAP_BASE_DN,
    ldapBindDn: process.env.LDAP_BIND_DN,
    ldapBindPassword: process.env.LDAP_BIND_PASSWORD,
};
