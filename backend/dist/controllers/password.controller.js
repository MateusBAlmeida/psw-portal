"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordController = void 0;
const password_service_1 = require("../services/ldap/password.service");
const service = new password_service_1.PasswordService();
class PasswordController {
    async change(req, res) {
        try {
            const { username, oldPassword, newPassword } = req.body;
            const result = await service.changePassword(username, oldPassword, newPassword);
            return res.json(result);
        }
        catch (error) {
            if (error.name === "InvalidCredentialsError" ||
                error.message?.includes("52e")) {
                return res.status(401).json({
                    success: false,
                    code: "INVALID_OLD_PASSWORD",
                    message: "A senha atual informada está incorreta."
                });
            }
            return res.status(500).json({
                success: false,
                code: "UNKNOWN_ERROR",
                message: error.message || "Erro desconhecido ao alterar a senha."
            });
        }
    }
}
exports.PasswordController = PasswordController;
