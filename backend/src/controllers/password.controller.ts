import { Request, Response } from "express";
import { PasswordService } from "../services/ldap/password.service";


const service =
    new PasswordService();



export class PasswordController {


    async change(
        req: Request,
        res: Response
    ) {

        try {


            const {
                username,
                oldPassword,
                newPassword

            } = req.body;



            const result =
                await service.changePassword(
                    username,
                    oldPassword,
                    newPassword
                );



            return res.json(result);



        } catch (error: any) {


            if (
                error.name === "InvalidCredentialsError" ||
                error.message?.includes("52e")
            ) {
                return res.status(401).json({
                    success: false,
                    code: "INVALID_OLD_PASSWORD",
                    message: "A senha atual informada está incorreta."
                });
            } else if (
                error.status === 429 ||
                error.message?.includes("Too Many Requests")
            ) {
                return res.status(429).json({
                    success: false,
                    code: "TOO_MANY_REQUESTS",
                    message: "Muitas tentativas. Aguarde 30 minutos."
                });
            } else {
                return res.status(500).json({
                    success: false,
                    code: "UNKNOWN_ERROR",
                    message: "Erro ao alterar a senha."
                });
            }


        }


    }


}