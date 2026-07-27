import { LDAPService } from "./ldap.service";

export class AuthService {

    async login(
        username: string,
        password: string
    ) {

        const ldap = new LDAPService();

        try {

            const user = await ldap.findUser(username, password);


            if (!user) {

                throw new Error(
                    "Usuário não encontrado"
                );

            }


            await ldap.authenticate(
                user.distinguishedName as string,
                password
            );


            return {

                success: true,

                user: {

                    username,

                    name: user.displayName,

                    email: user.mail

                }

            };


        } finally {

            await ldap.close();

        }

    }

}