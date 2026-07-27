import dotenv from "dotenv";

dotenv.config();

export const env = {
    port: Number(process.env.PORT),

    jwtSecret: process.env.JWT_SECRET!,

    ldapUrl: process.env.LDAP_URL!,

    ldapBaseDn: process.env.LDAP_BASE_DN!,

    ldapBindDn: process.env.LDAP_BIND_DN!,

    ldapBindPassword: process.env.LDAP_BIND_PASSWORD!,
};