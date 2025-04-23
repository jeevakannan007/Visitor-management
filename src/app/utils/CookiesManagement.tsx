import { setCookie, deleteCookie, getCookie } from 'cookies-next';

export const storeToken = (token: string) => {
        setCookie('auth-token', token, {
            path: '/', 
            secure: process.env.NODE_ENV === 'production', 
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : "strict",
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        }); 
};

export const getToken = (token_name: string) => {
    const token = getCookie(token_name);
    return token;
}

export const removeToken = (token_name: string) => {
    deleteCookie(token_name);
}

