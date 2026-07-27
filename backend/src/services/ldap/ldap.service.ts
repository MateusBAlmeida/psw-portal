import { Client, Change, Attribute } from "ldapts";

import { env } from "../../config/env";
import { createLdapClient } from "./ldap-client";

export class LDAPService {
  private client: Client;

  constructor() {
    this.client = createLdapClient()
  }

  async findUser(username: string, password: string) {
    await this.client.bind(
      username+"@intranet.pref",
      password
    );

    const { searchEntries } = await this.client.search(
      env.ldapBaseDn,
      {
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
      }
    );

    await this.client.unbind();

    return searchEntries[0] ?? null;
  }
  async authenticate(
    userDn: string,
    password: string
  ) {

    const client = createLdapClient()


    try {

      await client.bind(
        userDn,
        password
      );


      return true;


    } finally {

      await client.unbind();

    }

  }

  async updatePassword(
    userDn: string,
    oldPassword: string,
    newPassword: string
  ) {

    const client = createLdapClient()


    try {

      /*
        Autentica como o próprio usuário
      */
      await client.bind(
        userDn,
        oldPassword
      );


      const oldPwd = Buffer.from(
        `"${oldPassword}"`,
        "utf16le"
      );


      const newPwd = Buffer.from(
        `"${newPassword}"`,
        "utf16le"
      );


      /*
        Remove senha antiga
      */
      await client.modify(userDn, [
        new Change({
          operation: "delete",
          modification: new Attribute({
            type: "unicodePwd",
            values: [oldPwd],
          }),
        }),
        new Change({
          operation: "add",
          modification: new Attribute({
            type: "unicodePwd",
            values: [newPwd],
          }),
        }),
      ]);


    } finally {

      await client.unbind();

    }

  }

  async close() {

    await this.client.unbind();

  }
}