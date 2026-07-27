import { z } from "zod";

export const changePasswordSchema = z
  .object({
    username: z
      .string()
      .min(3, "Informe seu usuário"),

    oldPassword: z
      .string()
      .min(1, "Informe sua senha atual"),

    newPassword: z
      .string()
      .min(6, "A senha deve possuir no mínimo 6 caracteres")
      .regex(/[a-z]/, "Deve possuir uma letra minúscula")
      .regex(/[0-9]/, "Deve possuir um número")
      .regex(/[^A-Za-z0-9]/, "Deve possuir um caractere especial"),

    confirmPassword: z.string()
  })
  .refine(
    (data) => data.newPassword === data.confirmPassword,
    {
      path: ["confirmPassword"],
      message: "As senhas não coincidem"
    }
  );

export type ChangePasswordForm =
  z.infer<typeof changePasswordSchema>;