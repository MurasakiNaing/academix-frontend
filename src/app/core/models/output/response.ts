export interface AuthResponse {
    token: string;
    username: string;
    role: String;
}

export interface RegisterResponse {
    message: string;
}

export interface ResourceAddedResponse {
    message: string;
}

export interface ResourceRemovedResponse {
    message: string;
}

export interface ResourceStatusChangeResponse {
    message: string;   
}