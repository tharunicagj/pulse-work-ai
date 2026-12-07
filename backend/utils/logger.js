import winston from "winston";
import fs from "fs";

// Create logs folder
if (!fs.existsSync("logs")) {
    fs.mkdirSync("logs");
}

// Create Winston Logger
const logger = winston.createLogger({

    level: "info",

    format: winston.format.combine(
        winston.format.timestamp({
            format: "YYYY-MM-DD HH:mm:ss"
        }),
        winston.format.json()
    ),

    transports: [

        // Error logs
        new winston.transports.File({
            filename: "logs/error.log",
            level: "error"
        }),

        // Activity logs
        new winston.transports.File({
            filename: "logs/activity.log"
        }),

        // Console logs
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        })

    ]

});

export default logger;