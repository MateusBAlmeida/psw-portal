import Card from "../components/Card";
import Input from "../components/Input";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import PasswordStrength from "../components/PasswordStrength";

import { changePasswordSchema } from "./schema";
import type { ChangePasswordForm } from "./schema";

import { useState } from "react";
import { changePassword } from "../services/password.service";

export default function ChangePassword() {

    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState("");

    const [error, setError] = useState("");

    const {

        register,

        handleSubmit,

        watch,

        formState: { errors }

    } = useForm<ChangePasswordForm>({

        resolver: zodResolver(

            changePasswordSchema

        )

    });

    const password = watch("newPassword", "");

    const onSubmit = async (
        data: ChangePasswordForm
    ) => {

        try {

            setLoading(true);

            setError("");

            setSuccess("");

            const response = await changePassword({

                username: data.username,

                oldPassword: data.oldPassword,

                newPassword: data.newPassword

            });

            setSuccess(response.message);

        } catch (err: any) {

            const apiError = err.response?.data;

            switch (apiError.code) {

                case "INVALID_OLD_PASSWORD":
                    setError("❎ A senha atual informada está incorreta.");
                    break;

                case "PASSWORD_POLICY":
                    setError("❎ A nova senha não atende aos requisitos da política de segurança.");
                    break;

                case "USER_NOT_FOUND":
                    setError("❎ Usuário não encontrado.");
                    break;

                case "TOO_MANY_REQUESTS":
                    setError("❎ Muitas tentativas. Aguarde 30 minutos.");
                    break;

                default:
                    setError("❎ Não foi possível alterar a senha.");
            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center">

            <Card>

                <div className="space-y-6 w-[420px]">

                    <div>

                        <img src="./src/assets/logo-para-de-minas.png" alt="" className="p-3 w-28 rounded-lg shadow-md mx-auto mb-4"/>

                        <h1 className="text-3xl font-bold text-center">

                            Portal de Senhas

                        </h1>

                    </div>

                    <form

                        onSubmit={handleSubmit(onSubmit)}

                        className="space-y-5"

                    >

                        <div className="relative flex items-center align-middle space-x-1">

                        <Input

                            label="Usuário"

                            error={errors.username?.message}

                            {...register("username")}
                            

                        />

                        <p className="pt-6 text-slate-500 italic">

                            @parademinas.mg.gov.br

                        </p>

                        </div>

                        
                        <PasswordInput

                            label="Senha atual"

                            error={errors.oldPassword?.message}

                            {...register("oldPassword")}

                        />

                        <PasswordInput

                            label="Nova senha"

                            error={errors.newPassword?.message}

                            {...register("newPassword")}

                        />

                        <PasswordInput

                            label="Confirmar senha"

                            error={errors.confirmPassword?.message}

                            {...register("confirmPassword")}

                        />

                        <PasswordStrength

                            password={password}

                        />

                        {
                            success && (

                                <div className="rounded bg-green-100 p-3 text-green-700">

                                    ✅ {success}

                                </div>

                            )
                        }

                        {
                            error && (

                                <div className="rounded bg-red-300 p-3 text-red-700">

                                    {error}

                                </div>

                            )
                        }

                        <Button
                            loading={loading}
                            type="submit"
                        >

                            Alterar senha

                        </Button>

                    </form>

                </div>

            </Card>

        </div>

    );

}