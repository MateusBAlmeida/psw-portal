import { LDAPService } from "./ldap.service";

export class PasswordService {


    async changePassword(
        username: string,
        oldPassword: string,
        newPassword: string
    ) {

        const ldap = new LDAPService();


        try {


            const user =
                await ldap.findUser(username, oldPassword);



            if (!user) {

                throw new Error(
                    "Usuário não encontrado"
                );

            }



            /*
              Primeiro validamos a senha atual
            */

            await ldap.authenticate(
                user.distinguishedName as string,
                oldPassword
            );



            /*
              Agora alteramos a senha
            */

            await ldap.updatePassword(
                user.distinguishedName as string,
                oldPassword,
                newPassword
            );



            return {

                success: true,

                message:
                    "Senha alterada com sucesso"

            };


        } finally {

            await ldap.close();

        }

    }

}