"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PasswordService = void 0;
const ldap_service_1 = require("./ldap.service");
class PasswordService {
    async changePassword(username, oldPassword, newPassword) {
        const ldap = new ldap_service_1.LDAPService();
        try {
            const user = await ldap.findUser(username);
            if (!user) {
                throw new Error("Usuário não encontrado");
            }
            /*
              Primeiro validamos a senha atual
            */
            await ldap.authenticate(user.distinguishedName, oldPassword);
            /*
              Agora alteramos a senha
            */
            await ldap.updatePassword(user.distinguishedName, oldPassword, newPassword);
            return {
                success: true,
                message: "Senha alterada com sucesso"
            };
        }
        finally {
            await ldap.close();
        }
    }
}
exports.PasswordService = PasswordService;
