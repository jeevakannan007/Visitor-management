import { setCookie, deleteCookie, getCookie } from 'cookies-next';

export const storeToken = (token: string) => {
    const isProduction = process.env.NODE_ENV === 'production' ? true : false;
    console.log("isProduction:::",isProduction);
    if (isProduction) {
        setCookie('auth-token', token, {
            path: '/',
            secure: true,
            sameSite: 'none',
            httpOnly: true,
            domain: 'godoorway.web.app', // Place Domain
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        });
    } else {
        setCookie('auth-token', token, {
            path: '/', 
            secure: process.env.NODE_ENV === 'production', 
            sameSite: 'strict',
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        }); 
    }
};

export const getToken = (token_name: string) => {
    const token = getCookie(token_name);
    return token;
}

export const removeToken = (token_name: string) => {
    deleteCookie(token_name);
}

