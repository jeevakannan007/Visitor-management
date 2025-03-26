import strings from '../../stringFiles/string-utils/validation.json'

interface VisitorData {
    mobileNumber: string,
    name: string,
    purpose: string,
    host: string,
    noOfVisitors: string,
    aadharNumber: string,
    email: string,
    visitorImage: string
}

interface ValidationResult {
    errors: {
        mobileNumber?: string,
        name?: string,
        purpose?: string,
        host?: string,
        noOfVisitors?: string,
        aadharNumber?: string,
        email?: string,
        visitorImage?: string
    };
    isValid: boolean;
  }

export default function validateForm(visitorFormData :VisitorData): ValidationResult {
    let errors: ValidationResult["errors"] = {};
    let isValid = true;
    
    if (!visitorFormData.mobileNumber) {
        isValid = false;
    } else if (!/^(\+91[-\s]?)?[6-9]\d{9}$/.test(visitorFormData.mobileNumber)) {
        errors.mobileNumber = strings.mobileNumberErrorMessage;
        isValid = false;
    }

    if (!visitorFormData.name) {
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(visitorFormData.name)) {
        errors.name = strings.visitorNameErrorMessage;
        isValid = false;
    }

    if (!visitorFormData.purpose) {
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(visitorFormData.purpose)) {
        errors.purpose = strings.visitor_purpose_error_message;
        isValid = false;
    }

    if (!visitorFormData.host) {
        isValid = false;
    } else if (!/^[A-Za-z ]+$/.test(visitorFormData.host)) {
        errors.host = strings.host_error_message;
        isValid = false;
    }

    if (!visitorFormData.noOfVisitors) {
        isValid = false;
    } else if (!/^[0-9]+$/.test(visitorFormData.noOfVisitors)) {
        errors.noOfVisitors = strings.no_of_visitor_error_message;
        isValid = false;
    }

    if (visitorFormData.aadharNumber && !/^[2-9]\d{3}[\s]?\d{4}[\s]?\d{4}$/.test(visitorFormData.aadharNumber)) {
        errors.aadharNumber = strings.aadhar_number_error_message;
        isValid = false;
    }

    if (visitorFormData.email && !/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(visitorFormData.email)) {
        errors.email = strings.email_error_message;
        isValid = false;
    }

    if (visitorFormData.visitorImage && !/(\.jpg|\.jpeg|\.png|\.gif|\.bmp|\.webp|\.svg)$/i.test(visitorFormData.email)) {
        errors.visitorImage = strings.visitor_image_error_message;
        isValid = false;
    }

    return { errors, isValid };
  }
  
