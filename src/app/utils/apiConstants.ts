
import { Config } from "./Config";

export const ApiConstants = {
    Countries: "https://restcountries.com/v3.1/all",
    registration: {
        register: `${Config.baseUrl}registration/web/registration`,
        verifyOtp: `${Config.baseUrl}registration/web/verify/registration/otp`,
        resendOtp: `${Config.baseUrl}registration/web/resend/registration/otp`
    },
    login: {
        signIn: `${Config.baseUrl}login/web/login/with/username`,
        forgotPassword: `${Config.baseUrl}login/web/forgot/password`,
        changePassword:`${Config.baseUrl}login/web/change/password`,
    },
    visitors: {
        getHosts: `${Config.baseUrl}visitors/web/hosts`,
        Purpose: `${Config.baseUrl}visitors/web/purposes`,
        Visitors: `${Config.baseUrl}visitors/web/visitor`,
        verifyVisitor: `${Config.baseUrl}visitors/web/visitor/validate`,
        getVisitorDetailsByPhone: `${Config.baseUrl}visitors/web/visitor/details`,
        updateCheckOut: `${Config.baseUrl}visitors/web/visitor/checkout`,
        getPermissionList: `${Config.baseUrl}visitors/web/permission`
    },
    employees: {
        getEmployeees: `${Config.baseUrl}employees/web/get/employees`,
        getRoles: `${Config.baseUrl}employees/web/get/roles`,
        getDesignations: `${Config.baseUrl}employees/web/get/designation`,
        addDesignation: `${Config.baseUrl}employees/web/create/designation`,
        addEmployee: `${Config.baseUrl}employees/web/create/employee`,
        editEmployee: `${Config.baseUrl}employees/web/edit/employee`,
        deleteEmployee: `${Config.baseUrl}employees/web/delete/employee`
    }
};