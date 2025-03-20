import strings from "../../stringFiles/string-utils/validation.json"

interface FormData {
    username_or_email: string;
    password: string;
}

interface ValidationResult {
    errors: {
        username_or_email?: string;
        password?: string;
    };
    isValid: boolean;
}

export default function validateForm(formData: FormData): ValidationResult {
    let errors: ValidationResult["errors"] = {};
    let isValid = true;
   
    if (!formData.username_or_email) {
        isValid = false;
    } else if ((!(/^[A-Za-z0-9]+$/.test(formData.username_or_email))) && (!(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(formData.username_or_email)))) {
        errors.username_or_email = strings["userName/EmailMessage"];
        isValid = false;
    }

    if (!((/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/).test(formData.password))) {
        errors.password = strings.userPasswordMessage;
        isValid = false;
    }
    return { errors, isValid };
}
