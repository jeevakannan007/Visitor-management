import strings from "../../stringFiles/string-signin/changed-password.json";
import toast from "react-hot-toast";

interface PasswordData {
  oldPassword: string;
  newPassword: string;
}

interface ValidationResult {
  errors: {
    oldPassword: string;
    newPassword: string;
  };
  isValid: boolean;
}

export default function validatePasswordChange(
  passwordData: PasswordData
): ValidationResult {
  let errors: ValidationResult["errors"] = {
    oldPassword: "",
    newPassword: "",
  };
  let isValid = true;

  toast.dismiss();

  if (!passwordData.oldPassword.trim() && !passwordData.newPassword.trim()) {
    errors.oldPassword = strings.All_fields_are_required;
    errors.newPassword = strings.All_fields_are_required;
    isValid = false;

    toast.error(strings.All_fields_are_required, {
      style: {
        background: "#EF4444",
        color: "white",
        fontSize: "14px",
        padding: "6px",
      },
    });

    return { errors, isValid };
  }

  if (!passwordData.oldPassword.trim()) {
    errors.oldPassword = strings.old_password_required_label;
    isValid = false;
  } else if (passwordData.oldPassword.length < 4) {
    errors.oldPassword = strings.Old_password_must_be_at_least_4_characters;
    isValid = false;
  }

  if (!passwordData.newPassword.trim()) {
    errors.newPassword = strings.new_password_required_label;
    isValid = false;
  } else if (passwordData.newPassword.length < 4) {
    errors.newPassword = strings.New_password_must_be_at_least_4_characters;
    isValid = false;
  } else if (passwordData.oldPassword === passwordData.newPassword) {
    errors.newPassword =
      strings.New_password_must_be_different_from_old_password;
    isValid = false;
  }

  if (!isValid) {
    const firstError = errors.oldPassword || errors.newPassword;
    toast.error(firstError, {
      style: {
        background: "#EF4444",
        color: "white",
        fontSize: "14px",
        padding: "6px",
      },
    });
  }

  return { errors, isValid };
}
