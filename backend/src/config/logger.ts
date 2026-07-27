import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

const logFormat = winston.format.combine(
    winston.format.timestamp({
        format: "YYYY-MM-DD HH:mm:ss"
    }),
    winston.format.printf(({ timestamp, level, message }) => {
        return `${timestamp} [${level.toUpperCase()}] ${message}`;
    })
);

export const logger = winston.createLogger({
    level: "http",

    transports: [

        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                logFormat
            )
        }),

        new DailyRotateFile({
            dirname: "logs/app",
            filename: "%DATE%.log",
            datePattern: "YYYY-MM-DD",
            maxFiles: "30d",
            format: logFormat
        })
    ]
});

export const auditLogger = winston.createLogger({

    format: winston.format.combine(

        winston.format.timestamp(),

        winston.format.json()

    ),

    transports: [

        new DailyRotateFile({

            dirname: "logs/audit",

            filename: "%DATE%.log",

            datePattern: "YYYY-MM-DD"

        })

    ]

});