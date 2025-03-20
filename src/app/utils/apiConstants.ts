import { Config } from "./Config";

export const ApiConstants = {
    registration: {
        register: `${Config.baseUrl}registration/web/registration`,
        verifyOtp: `${Config.baseUrl}registration/web/verify/registration/otp`,
        resendOtp: `${Config.baseUrl}registration/web/resend/registration/otp`
    },
    login: {
        signIn: `${Config.baseUrl}login/web/login/with/username`,
    },
};