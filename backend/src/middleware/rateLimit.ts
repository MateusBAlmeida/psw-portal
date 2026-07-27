import rateLimit from "express-rate-limit";

export const limiter = rateLimit({

    windowMs: 30 * 60 * 1000, // 30 minutos de bloqueio

    max: 3, // Limite de 3 tentativas por IP

    skipSuccessfulRequests: true, // Ignorar requisições bem-sucedidas

    standardHeaders: true,

    legacyHeaders: false,

    message: {

        success: false,

        code: "TOO_MANY_REQUESTS",

        message:
            "Muitas tentativas. Aguarde 30 minutos."

    }

});