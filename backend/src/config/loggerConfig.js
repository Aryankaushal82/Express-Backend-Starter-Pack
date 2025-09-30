const { createLogger, format, transports } = require('winston');
const { combine, timestamp, label, printf } = format;


const customFormat = printf(({level, message,label, timestamp})=>{
    return `${timestamp}: ${level}: ${label}: ${message}`;
})

const logger = createLogger({
    format:combine(timestamp({format:'YYYY-MM-DD HH:mm:ss'}),label({label: "airline-booking-system"}),customFormat),

    // store logs in log file
    transports:[
        new transports.Console(),
        new transports.File({filename: ' combined.log' }),
    ]
})


module.exports = logger;

