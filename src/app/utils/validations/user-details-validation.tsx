import strings from "../../stringFiles/string-utils/validation.json"

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    userName: string;
    password: string;
}

interface ValidationResult {
    errors: {
        firstName?: string;
        lastName?: string;
        email?: string;
        userName?: string;
        password?: string;
    };
    isValid: boolean;
}

export default function validateForm(formData: FormData): ValidationResult {
    let errors: ValidationResult["errors"] = {};
    let isValid = true;

    if (!formData.firstName) {
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(formData.firstName)) {
        errors.firstName = strings.userFirstNameMessage;
        isValid = false;
    }
    
    if (!/^[A-Za-z ]*$/.test(formData.lastName)) {
        errors.lastName = strings.userLastNameMessage;
        isValid = false;
    }

    if (!formData.email) {
        isValid = false;
    } else if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(formData.email)) {
        errors.email = strings.userEmailMessage;
        isValid = false;
    }

    if (!formData.userName) {
        isValid = false;
    } else if (!/^[A-Za-z0-9]+$/.test(formData.userName)) {
        errors.userName = strings.userNameMessage;
        isValid = false;
    }

    if (!((/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/).test(formData.password))) {
        errors.password = strings.userPasswordMessage;
        isValid = false;
    }
    return { errors, isValid };
}
