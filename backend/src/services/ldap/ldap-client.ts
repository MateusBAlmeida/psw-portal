// ldap-client.ts

import fs from "fs";
import path from "path";
import { Client } from "ldapts";

export function createLdapClient() {

    return new Client({
        url: process.env.LDAP_URL!,
        timeout: 10000,
        connectTimeout: 10000,

        tlsOptions: {
            rejectUnauthorized: false
        }
    });
}
        
