export interface User {
    userId?: number;
    isEnable?: boolean;
    name: string;
    surname: string;
    email: string;
    phone: string;
    password?: string;
}

export interface LoginResponse {
    userType: string;
    response: 'SUCCESS' | 'FAIL';
    userId?: number;
    name?: string;
    surname?: string;
    email?: string;
}
