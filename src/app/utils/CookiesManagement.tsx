import { setCookie, deleteCookie } from 'cookies-next';


export const storeToken = (token: string) => {
    setCookie('auth-token', token, {
        path: '/', // Accessible across the entire site
        secure: process.env.NODE_ENV === 'production', // Secure in production
        sameSite: 'strict', // Prevent CSRF attacks
    });
};


export const removeToken = () => {
    deleteCookie('auth-token');
}

