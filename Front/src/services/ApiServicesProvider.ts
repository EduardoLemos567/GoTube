import React, { createContext, useContext } from "react";
import UserService from "./UserService";

class ApiServices {
    public readonly users: UserService;
    constructor() {
        this.users = new UserService();
    }
}

const ApiContext = createContext<ApiServices | null>(null);
const ApiServicesInstance = new ApiServices();

export default function ApiServicesProvider({ children }: { children: React.ReactNode }) {
    return React.createElement(
        ApiContext.Provider,
        { value: ApiServicesInstance },
        children
    );
}

export function useApiServices(): ApiServices {
    const context = useContext(ApiContext);
    if (!context) {
        throw new Error('useApi deve ser usado obrigatoriamente dentro de um ApiServicesProvider');
    }
    return context;
};