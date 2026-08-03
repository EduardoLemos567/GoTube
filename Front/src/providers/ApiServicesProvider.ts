import React, { createContext, useContext } from "react";
import UserService from "../services/UserService";
import VideoService from "../services/VideoService";

class ApiServices {
    public readonly users: UserService;
    public readonly videos: VideoService;
    constructor() {
        this.users = new UserService();
        this.videos = new VideoService(this.users);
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