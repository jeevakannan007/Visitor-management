
import strings from '../../stringFiles/string-signin/forgot-password.json';
import { toast } from 'react-hot-toast';

interface ForgotPasswordData {
  email: string;
}

interface ValidationResult {
  error: string;
  isValid: boolean;
}

export default function validateForgotPassword(data: ForgotPasswordData): ValidationResult {
  let error = '';
  let isValid = true;

  
  toast.dismiss();


  if (!data.email.trim()) {
    error = strings.emailRequiredMessage;
    isValid = false;

    toast.error(error, {
      style: {
        background: "#EF4444",
        color: "white",
        fontSize: "14px",
        padding: "6px",
      },
    });

    return { error, isValid };
  }

  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(data.email)) {
    error = strings.emailInvalidMessage;
    isValid = false;
    
    toast.error(error, {
      style: {
        background: "#EF4444",
        color: "white",
        fontSize: "14px",
        padding: "6px",
      },
    });
    
    return { error, isValid };
  }


  if (data.email.length > 250) {
    error = strings.emailLengthExceeds ;
    isValid = false;
    
    toast.error(error, {
      style: {
        background: "#EF4444",
        color: "white",
        fontSize: "14px",
        padding: "6px",
      },
    });
    
    return { error, isValid };
  }

  return { error, isValid };
}