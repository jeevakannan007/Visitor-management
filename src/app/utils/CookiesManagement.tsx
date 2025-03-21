import { setCookie, deleteCookie } from 'cookies-next';

export const storeToken = (token: string) => {
    setCookie('auth-token', token, {
        path: '/', 
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'strict',
    });
};

export const removeToken = () => {
    deleteCookie('auth-token');
}

