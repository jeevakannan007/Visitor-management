import strings from '../../stringFiles/string-utils/validation.json'

type Role = {
    role_id: number;
    role: string;
};

type Designation = {
    designation_id: number;
    designation: string;
};

interface EmployeeFormData {
    employee_first_name: string,
    employee_last_name: string,
    employee_email_id: string,
    designation: Designation;
    role: Role;
    employee_profile_image: File | null | string;
}

interface ValidationResult {
    errors: {
        employee_first_name?: string,
        employee_last_name?: string,
        employee_email_id?: string,
        designation?: string,
        role?: string,
        employee_profile_image?: File | null | string
    };
    isValid: boolean;
}

export default function validateForm(employeeFormData: EmployeeFormData): ValidationResult {
    let errors: ValidationResult["errors"] = {};
    let isValid = true;

    if (!employeeFormData.employee_first_name) {
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(employeeFormData.employee_first_name)) {
        errors.employee_first_name = strings.userFirstNameMessage;
        isValid = false;
    } else if (employeeFormData.employee_first_name.length > 250) {
        errors.employee_first_name = strings.userFirstNamelengthExcceds;
        isValid = false;
    }

    if (employeeFormData.employee_last_name && (!/^[A-Za-z ]+$/.test(employeeFormData.employee_last_name))) {
        errors.employee_last_name = strings.userLastNameMessage;
        isValid = false;
    }
    else if (employeeFormData.employee_last_name && employeeFormData.employee_last_name.length > 250) {
        errors.employee_last_name = strings.userLastNamelengthExcceds;
        isValid = false;
    }

    if (!employeeFormData.employee_email_id) {
        isValid = false;
    } else if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(employeeFormData.employee_email_id)) {
        errors.employee_email_id = strings.userEmailMessage;
        isValid = false;
    } else if (employeeFormData.employee_email_id.length > 250) {
        errors.employee_email_id = strings.userEmailIdlengthExcceds;
        isValid = false;
    }

    if (!employeeFormData.designation) {
        isValid = false;
    } else if (employeeFormData.designation.designation_id < 1) {
        errors.designation = strings.designation_invalid_message;
        isValid = false;
    }

    if (!employeeFormData.role) {
        isValid = false;
    } else if (employeeFormData.role.role_id < 1) {
        errors.role = strings.role_invalid_message;
        isValid = false;
    }

    return { errors, isValid };
}

