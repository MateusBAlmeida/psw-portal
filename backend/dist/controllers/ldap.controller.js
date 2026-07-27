"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LDAPController = void 0;
const ldap_service_1 = require("../services/ldap/ldap.service");
const ldapService = new ldap_service_1.LDAPService();
class LDAPController {
    async findUser(req, res) {
        try {
            const { username } = req.params;
            const user = await ldapService.findUser(username);
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "Usuário não encontrado.",
                });
            }
            return res.json(user);
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "Erro ao consultar o Active Directory.",
            });
        }
    }
}
exports.LDAPController = LDAPController;
