import React, { createContext, useContext } from 'react';

type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

class Logger {
    public log(level: LogLevel, message: string, data?: any) {
        //const timestamp = new Date().toISOString();
        //const logPayload = { timestamp, level, message, data };

        if (import.meta.env.DEV) {
            const colors = { INFO: '🟢', WARN: '🟡', ERROR: '🔴', DEBUG: '🔵' };
            console.log(`${colors[level]} [${level}] ${message}`, data || '');
        }

        if (import.meta.env.PROD) {
            // Envie para seu servidor aqui.
        }
    }
    public info(message: string, data?: any) { this.log('INFO', message, data) }
    public warn(message: string, data?: any) { this.log('WARN', message, data) }
    public error(message: string, data?: any) { this.log('ERROR', message, data) }
    public debug(message: string, data?: any) { this.log('DEBUG', message, data) }
}

const LoggerContext = createContext<Logger | null>(null);
const LoggerInstance = new Logger();

export default function LoggerProvider({ children }: { children: React.ReactNode }) {
    return React.createElement(
        LoggerContext.Provider,
        { value: LoggerInstance },
        children
    );
};

export function useLogger() {
    const context = useContext(LoggerContext);
    if (!context) {
        throw new Error('useLogger deve ser usado dentro de um LoggerProvider');
    }
    return context;
};