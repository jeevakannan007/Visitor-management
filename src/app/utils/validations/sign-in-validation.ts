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
    } else if (!/^[A-Za-z0-9]+$/.test(formData.userName)) {
        errors.userName = "Only letters and digits are allowed.";
        isValid = false;
    }

    // password
    if (!((/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/).test(formData.password))) {
        errors.password = "Invalid pasword format.";
       isValid = false;
   }
    return { errors, isValid };
  }
  