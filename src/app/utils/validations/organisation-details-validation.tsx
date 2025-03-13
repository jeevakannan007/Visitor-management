import strings from "../../stringFiles/string-utils/validation.json"

interface FormData {
    organizationName: string;
    organizationEmail: string;
    address: string;
  }
  
  interface ValidationResult {
    errors: {
      organizationName?: string;
      organizationEmail?: string;
      address?: string;
    };
    isValid: boolean;
  }
  
  export default function validateForm(formData: FormData): ValidationResult {
    let errors: ValidationResult["errors"] = {};
    let isValid = true;
  
    // Organization Name Validation
    if (!formData.organizationName) {
      isValid = false;
    } else if (!/^[A-Za-z .'-]+$/.test(formData.organizationName)) {
      errors.organizationName = strings.organisationNameMessage;
      isValid = false;
    }
  
    // Organization Email Validation
    if (!formData.organizationEmail) {
      isValid = false;
    } else if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(formData.organizationEmail)) {
      errors.organizationEmail = strings.organisationEmailMessage;
      isValid = false;
    }
  
   
    // Address Validation
    if (!formData.address) {
      isValid = false;
    } else if (!/^[A-Za-z0-9 ,._/-]+$/.test(formData.address)) {
      errors.address = strings.organisationAddressMessage;
      isValid = false;
    }
  
    return { errors, isValid };
  }
  