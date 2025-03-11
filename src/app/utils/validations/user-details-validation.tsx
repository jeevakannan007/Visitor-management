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

    // First Name Validation
    if (!formData.firstName) {
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(formData.firstName)) {
        errors.firstName = "For first name only letters and spaces are allowed.";
        isValid = false;
    }

    // last Name Validation     
    if (!/^[A-Za-z ]*$/.test(formData.lastName)) {
        errors.lastName = "for last name only letters and spaces are allowed.";
        isValid = false;
    }

    // Email Validation
    if (!formData.email) {
        isValid = false;
    } else if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(formData.email)) {
        errors.email = "Invalid email format.";
        isValid = false;
    }

    //user Name
    if (!formData.userName) {
        isValid = false;
    } else if (!/^[A-Za-z0-9]+$/.test(formData.userName)) {
        errors.userName = "For user name only letters and digits are allowed.";
        isValid = false;
    }

    // password
    if (!((/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/).test(formData.password))) {
        errors.password = "Invalid pasword.";
       isValid = false;
   }
    return { errors, isValid };
}
