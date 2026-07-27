import { Request, Response } from "express";
import { LDAPService } from "../services/ldap/ldap.service";

const ldapService = new LDAPService();

interface UserParams {
  username: string;
  password: string;
}

export class LDAPController {

    
  async findUser(req: Request<UserParams>, res: Response) {
    try {
      const { username, password } = req.params;

      const user = await ldapService.findUser(username, password);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Usuário não encontrado.",
        });
      }

      return res.json(user);
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        success: false,
        message: "Erro ao consultar o Active Directory.",
      });
    }
  }
}