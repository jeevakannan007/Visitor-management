import strings from "../../stringFiles/string-utils/validation.json"

interface FormData {
   
    userName: string;
    password: string;
}

interface ValidationResult {
    errors: {

        userName?: string;
        password?: string;
    };
    isValid: boolean;
}


export default function validateForm(formData: FormData): ValidationResult {
    let errors: ValidationResult["errors"] = {};
    let isValid = true;
  
    // user Name Validation
    if (!formData.userName) {
        isValid = false;
    } else if ((!/^[A-Za-z0-9]+$/.test(formData.userName)) && (!/^[A-Za-z0-9]+$/.test(formData.userName))) {
        errors.userName = strings["userName/EmailMessage"];
        isValid = false;
    }

    // password
    if (!((/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/).test(formData.password))) {
        errors.password = strings.userPasswordMessage;
       isValid = false;
   }
    return { errors, isValid };
  }
  