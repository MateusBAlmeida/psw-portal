import cors from "cors";

const allowedOrigins = [
    "http://localhost:5173",
];

export const corsMiddleware = cors({

    origin(origin, callback) {

        console.log("Origin:", origin);

        if (!origin)
            return callback(null, true);

        if (allowedOrigins.includes(origin))
            return callback(null, true);

        return callback(
            new Error("Origem não permitida.")
        );

    },

    methods: [
        "POST",
        "GET",
    ],

    credentials: true

});