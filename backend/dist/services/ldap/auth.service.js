"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const ldap_service_1 = require("./ldap.service");
class AuthService {
    async login(username, password) {
        const ldap = new ldap_service_1.LDAPService();
        try {
            const user = await ldap.findUser(username);
            if (!user) {
                throw new Error("Usuário não encontrado");
            }
            await ldap.authenticate(user.distinguishedName, password);
            return {
                success: true,
                user: {
                    username,
                    name: user.displayName,
                    email: user.mail
                }
            };
        }
        finally {
            await ldap.close();
        }
    }
}
exports.AuthService = AuthService;
