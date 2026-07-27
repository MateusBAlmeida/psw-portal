"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LDAPService = void 0;
const ldapts_1 = require("ldapts");
const env_1 = require("../../config/env");
const ldap_client_1 = require("./ldap-client");
class LDAPService {
    client;
    constructor() {
        this.client = (0, ldap_client_1.createLdapClient)();
    }
    async testConnection() {
        try {
            await this.client.bind(env_1.env.ldapBindDn, env_1.env.ldapBindPassword);
            return true;
        }
        finally {
            await this.client.unbind();
        }
    }
    async findUser(username) {
        await this.client.bind(env_1.env.ldapBindDn, env_1.env.ldapBindPassword);
        const { searchEntries } = await this.client.search(env_1.env.ldapBaseDn, {
            scope: "sub",
            filter: `(sAMAccountName=${username})`,
            attributes: [
                "distinguishedName",
                "cn",
                "displayName",
                "mail",
                "userPrincipalName",
                "memberOf",
            ],
        });
        await this.client.unbind();
        return searchEntries[0] ?? null;
    }
    async authenticate(userDn, password) {
        const client = (0, ldap_client_1.createLdapClient)();
        try {
            await client.bind(userDn, password);
            return true;
        }
        finally {
            await client.unbind();
        }
    }
    async updatePassword(userDn, oldPassword, newPassword) {
        const client = (0, ldap_client_1.createLdapClient)();
        try {
            /*
              Autentica como o próprio usuário
            */
            await client.bind(userDn, oldPassword);
            const oldPwd = Buffer.from(`"${oldPassword}"`, "utf16le");
            const newPwd = Buffer.from(`"${newPassword}"`, "utf16le");
            /*
              Remove senha antiga
            */
            await client.modify(userDn, [
                new ldapts_1.Change({
                    operation: "delete",
                    modification: new ldapts_1.Attribute({
                        type: "unicodePwd",
                        values: [oldPwd],
                    }),
                }),
                new ldapts_1.Change({
                    operation: "add",
                    modification: new ldapts_1.Attribute({
                        type: "unicodePwd",
                        values: [newPwd],
                    }),
                }),
            ]);
        }
        finally {
            await client.unbind();
        }
    }
    async close() {
        await this.client.unbind();
    }
}
exports.LDAPService = LDAPService;
