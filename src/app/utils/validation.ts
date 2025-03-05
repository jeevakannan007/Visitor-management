interface FormData {
    organizationName: string;
    organizationEmail: string;
    country: string;
    address: string;
  }
  
  interface ValidationResult {
    errors: {
      organizationName?: string;
      organizationEmail?: string;
      country?: string;
      address?: string;
    };
    isValid: boolean;
  }
  
  export default function validateForm(formData: FormData): ValidationResult {
    let errors: ValidationResult["errors"] = {};
    let isValid = true;
  
    // Organization Name Validation
    if (!formData.organizationName.trim()) {
      errors.organizationName = "Organization name is required.";
      isValid = false;
    } else if (!/^[A-Za-z .'-]+$/.test(formData.organizationName)) {
      errors.organizationName = "Only letters, dots, hyphens, and apostrophes are allowed.";
      isValid = false;
    }
  
    // Organization Email Validation
    if (!formData.organizationEmail.trim()) {
      errors.organizationEmail = "Email is required.";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.organizationEmail)) {
      errors.organizationEmail = "Invalid email format.";
      isValid = false;
    }
  
    // Country Validation
    if (!formData.country) {
      errors.country = "Please select a country.";
      isValid = false;
    }
  
    // Address Validation
    if (!formData.address.trim()) {
      errors.address = "Address is required.";
      isValid = false;
    } else if (!/^[A-Za-z0-9 ,._/-]+$/.test(formData.address)) {
      errors.address = "Only letters, numbers, and ,./- are allowed.";
      isValid = false;
    }
  
    return { errors, isValid };
  }
  