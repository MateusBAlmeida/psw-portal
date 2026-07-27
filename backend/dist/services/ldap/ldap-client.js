"use strict";
// ldap-client.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLdapClient = createLdapClient;
const ldapts_1 = require("ldapts");
function createLdapClient() {
    return new ldapts_1.Client({
        url: process.env.LDAP_URL,
        timeout: 10000,
        connectTimeout: 10000,
        tlsOptions: {
            rejectUnauthorized: true
        }
    });
}
